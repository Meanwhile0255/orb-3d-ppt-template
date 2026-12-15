import * as THREE from 'three';
import { createLuxuryStudioEnv } from './MaterialTextures.js';
import { QOrbCharacter, MATERIAL_PRESETS, STAGE_MODES } from './QOrbCharacter.js';
import { CAST_ROSTER, FINALE_8_FORMATIONS } from './Choreography.js';
import { SceneEnvironments, ENV_META } from './SceneEnvironments.js';

function createRoundedRectShape(w, h, r) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function createRoundedRingGeometry(size, thickness, depth) {
  const outer = createRoundedRectShape(size, size, size * 0.28);
  const innerSize = size - thickness * 2;
  const hole = new THREE.Path();
  const x = -innerSize / 2;
  const y = -innerSize / 2;
  const r = innerSize * 0.24;
  hole.moveTo(x + r, y);
  hole.lineTo(x + innerSize - r, y);
  hole.quadraticCurveTo(x + innerSize, y, x + innerSize, y + r);
  hole.lineTo(x + innerSize, y + innerSize - r);
  hole.quadraticCurveTo(x + innerSize, y + innerSize, x + innerSize - r, y + innerSize);
  hole.lineTo(x + r, y + innerSize);
  hole.quadraticCurveTo(x, y + innerSize, x, y + innerSize - r);
  hole.lineTo(x, y + r);
  hole.quadraticCurveTo(x, y, x + r, y);
  outer.holes.push(hole);

  return new THREE.ExtrudeGeometry(outer, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 4,
    curveSegments: 16,
  });
}

export class SpatialWorld {
  constructor(canvas) {
    this.canvas = canvas;
    this.clock = new THREE.Clock();
    this.elapsed = 0;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2('#EAF1FA', 0.030);
    this.scene.environment = createLuxuryStudioEnv(this.renderer);

    this.camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
    this.camera.position.set(0, 0.18, 6.2);

    this.camState = {
      pos: new THREE.Vector3(0, 0.18, 6.2),
      target: new THREE.Vector3(0, 0.12, 0),
      fov: 48,
      roll: 0,
    };
    this.camTarget = {
      pos: new THREE.Vector3(0, 0.18, 6.2),
      target: new THREE.Vector3(0, 0.12, 0),
      fov: 48,
      roll: 0,
    };
    this.camTransit = {
      active: false,
      progress: 0,
      duration: 0.82,
      style: 'whipZoom',
      direction: 1,
      startPos: new THREE.Vector3(),
      startTarget: new THREE.Vector3(),
      startFov: 48,
    };

    this.pointer = { x: 0, y: 0 };
    this.raycaster = new THREE.Raycaster();
    this.mouseNDC = new THREE.Vector2();

    this.props = [];
    this.warpEnergy = 0;
    this.shakeEnergy = 0;

    // Unified 8-Orb Cast (7 Real Members + 8th Group-6 Nebula Mascot!)
    this.cast = {};
    this.castList = [];
    this.stageModeIdx = 0;
    this.stageMode = 'story';
    this.clashTimer = 0;
    this.activeClashPoint = null;

    // Slide 19 Auto-Cycling 8-Orb Grand Finale Show (every 3.8s!)
    this.finaleShowActive = false;
    this.finaleFormationIdx = 0;
    this.finaleTimer = 3.8;
    this.finaleFerrisActive = false;
    this.finaleFerrisAngle = 0;
    this.onFinaleFormationChange = null;
    this.onEnvironmentChange = null;
    this.leadActorId = null;

    this._setupLights();
    this._setupFloor();
    this._setupEnvironments();
    this._setupFloatingSpatialUI();
    this._setup7Cast();
    this._setupPooledFX();
    this._bindEvents();
  }

  _setupLights() {
    const hemi = new THREE.HemisphereLight('#FFFFFF', '#C6DBFA', 1.2);
    hemi.position.set(0, 12, 0);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight('#FFFBF2', 1.7);
    key.position.set(4.5, 8.5, 6.5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 26;
    const d = 8.5;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.bias = -0.0008;
    this.scene.add(key);

    const rim = new THREE.DirectionalLight('#5AC8FF', 1.15);
    rim.position.set(-5.5, 4.2, -5.0);
    this.scene.add(rim);
    this.rimLight = rim;

    this.accentLight = new THREE.PointLight('#FFE082', 1.0, 18);
    this.accentLight.position.set(0, 0.8, 4.5);
    this.scene.add(this.accentLight);
  }

  _setupEnvironments() {
    this.environments = new SceneEnvironments(this.scene, this.scene.fog, this.accentLight, this.rimLight);
  }

  _setupFloor() {
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(46, 46),
      new THREE.ShadowMaterial({ opacity: 0.12, color: '#1C3F70' })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.62;
    shadowPlane.receiveShadow = true;
    this.scene.add(shadowPlane);

    const grid = new THREE.GridHelper(40, 40, '#B6CFF0', '#DAE7F8');
    grid.position.y = -1.63;
    grid.material.transparent = true;
    grid.material.opacity = 0.44;
    this.scene.add(grid);
  }

  _setupFloatingSpatialUI() {
    this.propsGroup = new THREE.Group();
    this.scene.add(this.propsGroup);

    const cobaltMat = new THREE.MeshPhysicalMaterial({ color: '#3B7BFF', roughness: 0.18, metalness: 0.12, clearcoat: 0.92 });
    const tealMat = new THREE.MeshPhysicalMaterial({ color: '#2A8C9B', roughness: 0.20, metalness: 0.1, clearcoat: 0.88 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: '#FFFFFF', roughness: 0.10, transmission: 0.58, transparent: true, opacity: 0.72, clearcoat: 1.0 });
    const darkTileMat = new THREE.MeshPhysicalMaterial({ color: '#182438', roughness: 0.2, metalness: 0.28, clearcoat: 0.88 });
    const coralMat = new THREE.MeshPhysicalMaterial({ color: '#F27D3B', roughness: 0.22, clearcoat: 0.85 });

    const ringGeo = createRoundedRingGeometry(0.95, 0.13, 0.12);
    ringGeo.center();
    const smallRingGeo = createRoundedRingGeometry(0.62, 0.1, 0.1);
    smallRingGeo.center();
    const cardGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(1.3, 0.78, 0.16), {
      depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3,
    });
    cardGeo.center();
    const pillGeo = new THREE.CapsuleGeometry(0.18, 0.48, 8, 14);
    const orbGeo = new THREE.SphereGeometry(0.16, 14, 12);

    const specs = [
      { geo: ringGeo, mat: cobaltMat, pos: [-5.6, 2.5, -3.2], scale: 1.15 },
      { geo: ringGeo, mat: cobaltMat, pos: [5.7, 2.7, -3.8], scale: 1.3 },
      { geo: smallRingGeo, mat: tealMat, pos: [-6.2, -0.5, -1.8], scale: 1.0 },
      { geo: ringGeo, mat: cobaltMat, pos: [5.4, -1.2, -2.4], scale: 0.95 },
      { geo: smallRingGeo, mat: cobaltMat, pos: [-3.2, 3.8, -5.8], scale: 1.2 },
      { geo: ringGeo, mat: tealMat, pos: [3.2, 3.7, -6.2], scale: 1.35 },
      { geo: smallRingGeo, mat: cobaltMat, pos: [-7.2, 1.5, -6.8], scale: 1.5 },
      { geo: ringGeo, mat: cobaltMat, pos: [7.2, 0.2, -7.2], scale: 1.4 },
      { geo: cardGeo, mat: glassMat, pos: [-5.0, 1.1, -4.4], scale: 1.1 },
      { geo: cardGeo, mat: darkTileMat, pos: [-6.2, 2.6, -1.6], scale: 0.7 },
      { geo: cardGeo, mat: glassMat, pos: [5.6, 1.4, -4.8], scale: 1.25 },
      { geo: cardGeo, mat: darkTileMat, pos: [6.4, -0.9, -3.6], scale: 0.78 },
      { geo: cardGeo, mat: glassMat, pos: [0.5, 4.2, -7.2], scale: 1.35 },
      { geo: cardGeo, mat: glassMat, pos: [-4.4, -1.1, -6.4], scale: 1.2 },
      { geo: pillGeo, mat: cobaltMat, pos: [-4.6, -1.4, 0.4], scale: 0.85, rotZ: Math.PI / 2 },
      { geo: pillGeo, mat: tealMat, pos: [5.0, 2.4, -0.6], scale: 0.75, rotZ: Math.PI / 2 },
      { geo: pillGeo, mat: coralMat, pos: [-5.8, 0.4, -4.9], scale: 0.9, rotZ: 0.4 },
      { geo: pillGeo, mat: cobaltMat, pos: [4.5, -1.4, -5.6], scale: 1.0, rotZ: -0.5 },
      { geo: orbGeo, mat: coralMat, pos: [-4.0, 2.8, -2.7], scale: 0.85 },
      { geo: orbGeo, mat: cobaltMat, pos: [4.2, 3.0, -3.2], scale: 0.85 },
    ];

    for (let i = 0; i < 14; i++) {
      const angle = (i / 14) * Math.PI * 2;
      const radius = 5.8 + (i % 3) * 1.9;
      const z = -8.0 - (i % 5) * 2.2;
      const geo = i % 3 === 0 ? ringGeo : i % 3 === 1 ? cardGeo : pillGeo;
      const mat = i % 4 === 0 ? cobaltMat : i % 4 === 1 ? glassMat : i % 4 === 2 ? tealMat : coralMat;
      specs.push({
        geo,
        mat,
        pos: [Math.cos(angle) * radius, Math.sin(angle) * (radius * 0.55) + 0.6, z],
        scale: 0.85 + (i % 3) * 0.35,
      });
    }

    specs.forEach((s, idx) => {
      const mesh = new THREE.Mesh(s.geo, s.mat);
      mesh.position.set(...s.pos);
      mesh.scale.setScalar(s.scale);
      mesh.rotation.set(
        (idx % 5) * 0.25 - 0.5,
        (idx % 7) * 0.3 - 0.8,
        s.rotZ || ((idx % 4) * 0.2 - 0.3)
      );
      this.propsGroup.add(mesh);
      this.props.push({
        mesh,
        basePos: new THREE.Vector3(...s.pos),
        baseRot: mesh.rotation.clone(),
        speed: 0.5 + (idx % 5) * 0.18,
        phase: idx * 0.73,
        warpZ: 0,
      });
    });
  }

  _setup7Cast() {
    CAST_ROSTER.forEach((info, idx) => {
      const orb = new QOrbCharacter(info.material, idx);
      orb.castKey = info.key;
      orb.memberName = info.name;
      orb.onRoutinePoseChange = (poseKey, who) => {
        // When the slide's lead Orb shifts into its next live speaking action, cross-fade the 3D world seamlessly!
        if (this.stageMode === 'story' && !this.finaleShowActive && who.castKey === this.leadActorId) {
          this.syncEnvironmentForPose(poseKey, false);
        }
      };
      orb.hideOffStage(true);
      this.scene.add(orb.root);
      this.cast[info.key] = orb;
      this.castList.push(orb);
    });
  }

  _setupPooledFX() {
    this.burstPool = [];
    const shardGeo = new THREE.OctahedronGeometry(0.09, 0);
    for (let i = 0; i < 56; i++) {
      const m = new THREE.Mesh(
        shardGeo,
        new THREE.MeshBasicMaterial({ color: '#FFD43B', transparent: true, opacity: 1 })
      );
      m.visible = false;
      this.scene.add(m);
      this.burstPool.push({ mesh: m, vel: new THREE.Vector3(), life: 0 });
    }
    this.burstCursor = 0;

    this.shockPool = [];
    const ringGeo = new THREE.TorusGeometry(0.68, 0.052, 12, 36);
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(
        ringGeo,
        new THREE.MeshBasicMaterial({ color: '#00E5FF', transparent: true, opacity: 0.95 })
      );
      m.visible = false;
      this.scene.add(m);
      this.shockPool.push({ mesh: m, life: 0, maxScale: 3.0 });
    }
    this.shockCursor = 0;
  }

  _tintAtmosphere(mood) {
    const moodMap = {
      sunny: { light: '#FFE082', fog: '#EAF1FA' },
      jelly: { light: '#64FFDA', fog: '#E5F7F6' },
      neon: { light: '#00E5FF', fog: '#DCE8FC' },
      angrySpark: { light: '#FF6D24', fog: '#F8EBE9' },
      chrome: { light: '#90CAF9', fog: '#E6EEF8' },
      clay: { light: '#FFCC80', fog: '#F3EFE9' },
      oceanGlass: { light: '#38BDF8', fog: '#E1F1FC' },
      nebula: { light: '#E879F9', fog: '#F1E9FC' },
    };
    const m = moodMap[mood] || moodMap.sunny;
    this.accentLight.color.set(m.light);
    this.scene.fog.color.set(m.fog);
    document.body.dataset.mood = mood;
  }

  syncEnvironmentForPose(poseOrFormId, instant = false) {
    if (!this.environments) return;
    const meta = this.environments.setEnvironmentForPose(poseOrFormId, instant);
    if (this.onEnvironmentChange && meta) {
      this.onEnvironmentChange(meta);
    }
  }

  setEnvironment(envId, instant = false) {
    if (!this.environments) return;
    const meta = this.environments.setEnvironment(envId, instant);
    if (this.onEnvironmentChange && meta) {
      this.onEnvironmentChange(meta);
    }
  }

  /**
   * Advances Slide 19's 8-Orb Grand Finale to the next exclusive formation + matching 3D environment!
   */
  applyFinaleFormation(idx, instant = false) {
    const total = FINALE_8_FORMATIONS.length;
    this.finaleFormationIdx = ((idx % total) + total) % total;
    const form = FINALE_8_FORMATIONS[this.finaleFormationIdx];
    this.finaleFerrisActive = !!form.orbitFerris;
    this.finaleTimer = 3.8;

    // Cross-fade 3D background world to match this 8-Orb formation (Heart->Meadow, Sentai->Wormhole, Goofy->Carnival...)!
    this.syncEnvironmentForPose(form.id, instant);

    form.actors.forEach((actor, i) => {
      const orb = this.cast[actor.id];
      if (!orb) return;
      orb.assignStageSlot(
        {
          ...actor,
          routine: [{ pose: actor.pose, face: actor.face }],
        },
        { instant, useMaterialEntrance: false }
      );
      if (!instant) {
        orb.triggerWobble(1.6 + (i % 3) * 0.25);
      }
    });

    if (!instant) {
      const center = new THREE.Vector3(2.65, 0.35, 0.65);
      const colors = ['#FF7AD9', '#FFD43B', '#00F0FF', '#2EE6D6', '#FF5722'];
      const col = colors[this.finaleFormationIdx % colors.length];
      this.spawnShockwaveRing(center, col, 3.8);
      this.spawnCelebrationBurst(center, col, 28);
    }

    if (this.onFinaleFormationChange) {
      this.onFinaleFormationChange(form, this.finaleFormationIdx, total);
    }
    return form;
  }

  nextFinaleFormation() {
    if (!this.finaleShowActive) return null;
    return this.applyFinaleFormation(this.finaleFormationIdx + 1, false);
  }

  /**
   * Cycles ALL visible Orbs simultaneously through 5 expressive Stage Choreographies (`T` key)!
   */
  cycleStageMode() {
    this.stageModeIdx = (this.stageModeIdx + 1) % STAGE_MODES.length;
    const modeObj = STAGE_MODES[this.stageModeIdx];
    this.setStageMode(modeObj.id);
    return modeObj;
  }

  setStageMode(modeId) {
    const idx = STAGE_MODES.findIndex((m) => m.id === modeId);
    if (idx >= 0) this.stageModeIdx = idx;
    this.stageMode = modeId;

    if (modeId === 'overdrive') this.setEnvironment('wormhole', false);
    else if (modeId === 'waveDance') this.setEnvironment('carnival', false);
    else if (modeId === 'heroFreeze') this.setEnvironment('spotlight', false);
    else if (modeId === 'showcaseSpin') this.setEnvironment('coast', false);

    this.castList.forEach((orb) => {
      orb.setStageMode(modeId);
      if (orb.activeOnStage) {
        const c = MATERIAL_PRESETS[orb.materialMode]?.auraColor || '#FFD43B';
        this.spawnShockwaveRing(orb.root.position.clone().add(new THREE.Vector3(0, 0.1, 0.3)), c, 2.0);
        this.spawnCelebrationBurst(orb.root.position.clone(), c, 8);
      }
    });
  }

  /**
   * Live Material Preview: morphs all currently active Orbs to showcase any of the 7 materials!
   */
  previewMaterialOnActive(matKey) {
    this._tintAtmosphere(matKey);
    const c = MATERIAL_PRESETS[matKey]?.auraColor || '#FFD43B';
    this.castList.forEach((orb) => {
      if (orb.activeOnStage) {
        orb.setMaterial(matKey, false);
        this.spawnShockwaveRing(orb.root.position.clone(), c, 2.2);
        this.spawnCelebrationBurst(orb.root.position.clone(), c, 12);
      }
    });
  }

  /**
   * Restores every Cast Orb to its signature team-member material!
   */
  restoreCastMaterials() {
    CAST_ROSTER.forEach((info) => {
      const orb = this.cast[info.key];
      if (orb && orb.materialMode !== info.material) {
        orb.setMaterial(info.material, true);
      }
    });
  }

  transitionTo(cue, direction = 1, instant = false) {
    this.restoreCastMaterials();
    this._tintAtmosphere(cue.mood || 'sunny');

    this.stageModeIdx = 0;
    this.stageMode = 'story';
    this.activeClashPoint = cue.clashPoint ? new THREE.Vector3(...cue.clashPoint) : null;
    this.clashTimer = 0.55;

    // Handle Slide 19 Auto-Cycling 8-Orb Grand Finale Show!
    this.finaleShowActive = !!cue.isFinale8Show;
    this.finaleFerrisActive = false;

    const prevActiveOrbs = this.castList.filter((o) => o.activeOnStage);
    const incomingActors = cue.isFinale8Show ? FINALE_8_FORMATIONS[0].actors : (cue.actors || []);
    const incomingIds = new Set(incomingActors.map((a) => a.id));
    this.leadActorId = incomingActors[0]?.id || null;

    // Synchronize the 3D storytelling background environment to the incoming primary action pose!
    if (!cue.isFinale8Show && incomingActors[0]?.pose) {
      this.syncEnvironmentForPose(incomingActors[0].pose, instant);
    }

    // Detect speaker-group handoff! (e.g. Part 1 Duo -> Part 2 Duo = 4-Orb Baton-Pass Relay!)
    const outgoingOrbs = prevActiveOrbs.filter((o) => !incomingIds.has(o.castKey));
    const newlyEnteringActors = incomingActors.filter((a) => !this.cast[a.id]?.activeOnStage);
    const isBatonRelay = !instant && outgoingOrbs.length > 0 && outgoingOrbs.length <= 2 && newlyEnteringActors.length > 0 && incomingActors.length <= 2;

    if (isBatonRelay) {
      // 4-ORB / 2x2 TAG-TEAM BATON-PASS RELAY IN CENTER STAGE!!
      outgoingOrbs.forEach((orb, idx) => {
        const meet = [-0.65 - idx * 0.45, 0.35 + idx * 0.5, 1.35];
        const exit = [-6.8 * direction, 3.2 + idx * 1.1, -3.5];
        orb.startRelayExit(meet, exit);
      });

      incomingActors.forEach((actor, idx) => {
        const orb = this.cast[actor.id];
        if (!orb) return;
        orb.stageMode = 'story';
        const spawn = [6.8 * direction, 2.2 - idx * 1.2, -2.5];
        const meet = [0.65 + idx * 0.45, 0.35 + idx * 0.5, 1.35];
        orb.startRelayEnter(spawn, meet, actor);
      });

      // Mid-air Bond Energy Clash Burst right when all 4 Orbs high-five in center stage!
      setTimeout(() => {
        const clash = new THREE.Vector3(0, 0.55, 1.45);
        this.spawnShockwaveRing(clash, '#FFD43B', 3.8);
        this.spawnShockwaveRing(clash, '#00F0FF', 2.6);
        this.spawnCelebrationBurst(clash, '#FFD43B', 32);
      }, 430);
    } else {
      // Standard transition: hide inactive cast, then trigger EACH Orb's UNIQUE Material Entrance!
      this.castList.forEach((orb) => {
        orb.stageMode = 'story';
        if (!incomingIds.has(orb.castKey)) {
          orb.hideOffStage(instant);
        }
      });

      if (cue.isFinale8Show) {
        this.applyFinaleFormation(0, instant);
        if (!instant) {
          incomingActors.forEach((a, i) => {
            setTimeout(() => this.cast[a.id]?.triggerMaterialEntrance(), i * 55);
          });
        }
      } else {
        incomingActors.forEach((actor, idx) => {
          const orb = this.cast[actor.id];
          if (!orb) return;
          const wasActive = prevActiveOrbs.includes(orb);
          orb.assignStageSlot(actor, { instant, useMaterialEntrance: false });
          if (!instant) {
            if (!wasActive || incomingActors.length >= 7) {
              // Play this material's OWN signature entrance animation (Jelly Boing / Neon Glitch / Chrome Liquid / etc.!)
              setTimeout(() => orb.triggerMaterialEntrance(), idx * 65);
            } else {
              // Same Duo continuing -> quick joyful mid-air flourish!
              setTimeout(() => orb.triggerAcrobatics(idx % 2 === 0 ? 'flip' : 'spin'), idx * 55);
            }
          }
        });
      }
    }

    // Camera transition
    this.camTarget.pos.set(...cue.camPos);
    this.camTarget.target.set(...cue.camLook);
    this.camTarget.fov = cue.fov || 46;
    this.camTarget.roll = cue.roll || 0;

    if (instant) {
      this.camTransit.active = false;
      this.camState.pos.copy(this.camTarget.pos);
      this.camState.target.copy(this.camTarget.target);
      this.camState.fov = this.camTarget.fov;
      this.camState.roll = this.camTarget.roll;
      this.warpEnergy = 0;
      return;
    }

    this.camTransit.active = true;
    this.camTransit.progress = 0;
    this.camTransit.duration = cue.duration || 0.82;
    this.camTransit.style = cue.camStyle || 'whipZoom';
    this.camTransit.direction = direction;
    this.camTransit.startPos.copy(this.camState.pos);
    this.camTransit.startTarget.copy(this.camState.target);
    this.camTransit.startFov = this.camState.fov;

    this.warpEnergy = cue.warpStrength ?? 1.6;

    if (cue.shockwave) {
      setTimeout(() => {
        const firstActor = cue.actors?.[0];
        const origin = cue.clashPoint
          ? new THREE.Vector3(...cue.clashPoint)
          : new THREE.Vector3(...(firstActor?.pos || [0, 0, 0]));
        this.spawnShockwaveRing(origin, cue.shockwave, 3.4);
        this.spawnCelebrationBurst(origin, cue.shockwave, 24);
      }, 220);
    }

    if (cue.camStyle === 'fistSlam' || cue.camStyle === 'skyDrop') {
      setTimeout(() => {
        this.shakeEnergy = 0.85;
      }, 270);
    }
  }

  spawnShockwaveRing(originVec3, colorHex = '#00E5FF', maxScale = 3.0) {
    const sw = this.shockPool[this.shockCursor];
    this.shockCursor = (this.shockCursor + 1) % this.shockPool.length;
    sw.mesh.position.copy(originVec3);
    sw.mesh.lookAt(this.camera.position);
    sw.mesh.material.color.set(colorHex);
    sw.mesh.material.opacity = 0.95;
    sw.mesh.scale.setScalar(0.15);
    sw.mesh.visible = true;
    sw.life = 1.0;
    sw.maxScale = maxScale;
  }

  spawnCelebrationBurst(originVec3, primaryColor = null, count = 20) {
    const palette = primaryColor
      ? [primaryColor, '#FFD43B', '#FFFFFF', '#00E5FF']
      : ['#FFD43B', '#3B7BFF', '#1FD1C8', '#FF4B5C', '#F27D3B'];
    for (let i = 0; i < count; i++) {
      const slot = this.burstPool[this.burstCursor];
      this.burstCursor = (this.burstCursor + 1) % this.burstPool.length;
      slot.mesh.position.copy(originVec3);
      slot.mesh.material.color.set(palette[i % palette.length]);
      slot.mesh.material.opacity = 1;
      slot.mesh.scale.setScalar(1);
      slot.mesh.visible = true;
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.35;
      const spd = 3.2 + Math.random() * 3.4;
      slot.vel.set(Math.cos(angle) * spd, 2.6 + Math.random() * 3.0, Math.sin(angle) * spd);
      slot.life = 0.85;
    }
  }

  _bindEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('pointermove', (e) => {
      this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    // Click ANY visible Q-Orb to make it bounce & burst with its own elemental aura color!
    window.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, a, .interactive-card, .overview-modal, #control-dock, #ip-lab-dock')) return;
      this.mouseNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouseNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
      this.raycaster.setFromCamera(this.mouseNDC, this.camera);

      const roots = this.castList.filter((o) => o.activeOnStage).map((o) => o.root);
      const hits = this.raycaster.intersectObjects(roots, true);
      if (hits.length > 0) {
        let obj = hits[0].object;
        while (obj.parent && obj.parent !== this.scene) obj = obj.parent;
        const clickedOrb = this.castList.find((o) => o.root === obj);
        if (clickedOrb) {
          const c = MATERIAL_PRESETS[clickedOrb.materialMode]?.auraColor || '#FFD43B';
          clickedOrb.triggerWobble(2.6);
          clickedOrb.triggerAcrobatics('spin');
          this.spawnCelebrationBurst(hits[0].point, c, 20);
          this.spawnShockwaveRing(hits[0].point, c, 2.1);
        }
      }
    });
  }

  start() {
    const tick = () => {
      requestAnimationFrame(tick);
      const dt = Math.min(0.05, this.clock.getDelta());
      this.elapsed += dt;

      this._updateCamera(dt);
      this._updateFloatingProps(dt);
      this._updatePooledFX(dt);
      this.environments?.update(dt, this.elapsed);

      // Periodic celebratory energy clash spark between fist-bumping / high-fiving Duo Orbs!
      if (this.activeClashPoint && this.stageMode === 'story') {
        this.clashTimer -= dt;
        if (this.clashTimer <= 0) {
          this.clashTimer = 2.6;
          this.spawnShockwaveRing(this.activeClashPoint, '#FFD43B', 1.65);
          this.spawnCelebrationBurst(this.activeClashPoint, '#FFD43B', 10);
        }
      }

      // Slide 19 Auto-Cycling 8-Orb Grand Finale Show (cycles formation every 3.8s!)
      if (this.finaleShowActive && this.stageMode === 'story') {
        this.finaleTimer -= dt;
        if (this.finaleTimer <= 0) {
          this.nextFinaleFormation();
        }
        // Continuous 3D Ferris-wheel ring orbit during 'ferris' formation!
        if (this.finaleFerrisActive) {
          this.finaleFerrisAngle += dt * 0.95;
          const cx = 2.65;
          const cy = 0.22;
          const rad = 1.56;
          const form = FINALE_8_FORMATIONS[this.finaleFormationIdx];
          form.actors.forEach((a, idx) => {
            const orb = this.cast[a.id];
            if (!orb) return;
            const ang = this.finaleFerrisAngle + (idx / 8) * Math.PI * 2;
            orb.targetState.pos[0] = cx + Math.cos(ang) * rad;
            orb.targetState.pos[1] = cy + Math.sin(ang) * rad;
            orb.targetState.pos[2] = 0.28 + Math.sin(ang * 2) * 0.35;
          });
        }
      }

      for (let i = 0; i < this.castList.length; i++) {
        this.castList[i].update(dt, this.elapsed, this.pointer);
      }

      this.renderer.render(this.scene, this.camera);
    };
    tick();
  }

  _updateCamera(dt) {
    if (this.camTransit.active) {
      this.camTransit.progress += dt / this.camTransit.duration;
      const t = Math.min(1, this.camTransit.progress);
      const ease = 1 - Math.pow(1 - t, 4.2);
      const arc = Math.sin(t * Math.PI);

      this.camState.pos.lerpVectors(this.camTransit.startPos, this.camTarget.pos, ease);
      this.camState.target.lerpVectors(this.camTransit.startTarget, this.camTarget.target, ease);

      const style = this.camTransit.style;
      const dir = this.camTransit.direction || 1;
      let fovBoost = 0;
      let rollPulse = 0;

      if (style === 'skyDive') {
        this.camState.pos.z += arc * 5.8;
        this.camState.pos.y += arc * 2.0;
        fovBoost = arc * 36;
        rollPulse = arc * 0.20 * dir;
      } else if (style === 'barrelWhip') {
        this.camState.pos.z += arc * 4.8;
        this.camState.pos.x += arc * 3.0 * dir;
        fovBoost = arc * 32;
        rollPulse = arc * 0.30 * dir;
      } else if (style === 'fistSlam') {
        this.camState.pos.z += arc * 5.2;
        this.camState.pos.y -= arc * 0.9;
        fovBoost = arc * 38;
        rollPulse = -arc * 0.18 * dir;
      } else if (style === 'skyDrop') {
        this.camState.pos.y += arc * 2.9;
        this.camState.pos.z += arc * 3.8;
        fovBoost = arc * 26;
        rollPulse = arc * 0.14 * dir;
      } else if (style === 'orbital') {
        this.camState.pos.x += arc * 4.0 * dir;
        this.camState.pos.z += arc * 2.4;
        fovBoost = arc * 20;
        rollPulse = arc * 0.11 * dir;
      } else {
        this.camState.pos.z += arc * 3.5;
        fovBoost = arc * 24;
        rollPulse = arc * 0.11 * dir;
      }

      this.camState.fov = THREE.MathUtils.lerp(this.camTransit.startFov, this.camTarget.fov, ease) + fovBoost;
      this.camState.roll = THREE.MathUtils.lerp(this.camState.roll, this.camTarget.roll, ease) + rollPulse;

      if (t >= 1) this.camTransit.active = false;
    } else {
      const r = Math.min(1, dt * 5.5);
      this.camState.pos.lerp(this.camTarget.pos, r);
      this.camState.target.lerp(this.camTarget.target, r);
      this.camState.fov += (this.camTarget.fov - this.camState.fov) * r;
      this.camState.roll += (this.camTarget.roll - this.camState.roll) * r;
    }

    let shakeX = 0;
    let shakeY = 0;
    if (this.shakeEnergy > 0.005) {
      this.shakeEnergy *= Math.exp(-dt * 8.8);
      shakeX = (Math.random() - 0.5) * this.shakeEnergy * 0.52;
      shakeY = (Math.random() - 0.5) * this.shakeEnergy * 0.52;
    }

    const px = this.pointer.x * 0.24;
    const py = this.pointer.y * 0.15;

    this.camera.position.set(
      this.camState.pos.x + px + shakeX,
      this.camState.pos.y + py + shakeY,
      this.camState.pos.z
    );
    this.camera.lookAt(this.camState.target);
    this.camera.rotation.z += this.camState.roll;

    if (Math.abs(this.camera.fov - this.camState.fov) > 0.05) {
      this.camera.fov = this.camState.fov;
      this.camera.updateProjectionMatrix();
    }
  }

  _updateFloatingProps(dt) {
    if (this.warpEnergy > 0.005) {
      this.warpEnergy *= Math.exp(-dt * 3.4);
    }
    const t = this.elapsed;
    for (let i = 0; i < this.props.length; i++) {
      const p = this.props[i];
      p.warpZ += this.warpEnergy * dt * (10.5 + p.speed * 7.5);
      if (p.warpZ > 15) p.warpZ -= 23;
      if (this.warpEnergy < 0.08) p.warpZ *= Math.exp(-dt * 3.2);

      p.mesh.position.x = p.basePos.x + Math.sin(t * p.speed + p.phase) * 0.24;
      p.mesh.position.y = p.basePos.y + Math.cos(t * p.speed * 0.85 + p.phase) * 0.26;
      p.mesh.position.z = p.basePos.z + p.warpZ;
      p.mesh.rotation.x = p.baseRot.x + Math.sin(t * 0.5 + p.phase) * 0.2 + this.warpEnergy * 0.7;
      p.mesh.rotation.y = p.baseRot.y + t * 0.16 * p.speed + this.warpEnergy * 1.2;
    }
  }

  _updatePooledFX(dt) {
    for (let i = 0; i < this.burstPool.length; i++) {
      const p = this.burstPool[i];
      if (p.life > 0) {
        p.life -= dt * 1.5;
        if (p.life <= 0) {
          p.mesh.visible = false;
        } else {
          p.vel.y -= dt * 8.2;
          p.mesh.position.addScaledVector(p.vel, dt);
          p.mesh.rotation.x += dt * 7;
          p.mesh.rotation.y += dt * 6;
          const frac = p.life / 0.85;
          p.mesh.scale.setScalar(frac);
          p.mesh.material.opacity = frac;
        }
      }
    }

    for (let i = 0; i < this.shockPool.length; i++) {
      const sw = this.shockPool[i];
      if (sw.life > 0) {
        sw.life -= dt * 2.1;
        if (sw.life <= 0) {
          sw.mesh.visible = false;
        } else {
          const prog = 1 - sw.life;
          const ease = 1 - Math.pow(1 - prog, 2.5);
          sw.mesh.scale.setScalar(0.15 + ease * sw.maxScale);
          sw.mesh.material.opacity = sw.life * 0.92;
        }
      }
    }
  }
}

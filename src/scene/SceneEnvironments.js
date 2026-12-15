import * as THREE from 'three';

/**
 * SceneEnvironments — 6 Seamless Cross-Fading 3D Storytelling Worlds
 * Automatically synchronizes with every Orb action pose & live routine beat!
 * - Zero hard cuts: smooth 0->1 / 1->0 weight cross-fade + continuous fog & light color lerp
 * - Zero runtime GC: all 6 environments pre-allocated at startup -> locked 60fps!
 */

export const ENV_META = {
  meadow: {
    id: 'meadow',
    label: '🌸 芳草花海 · 阳光微风',
    fog: '#E4F7EA',
    light: '#FFF1A8',
    rim: '#6EE7B7',
  },
  wormhole: {
    id: 'wormhole',
    label: '🌀 幻彩虫洞 · 超能激战',
    fog: '#E0E3FE',
    light: '#FF7AD9',
    rim: '#00F0FF',
  },
  coast: {
    id: 'coast',
    label: '🌊 蔚蓝海岸 · 碧波逐浪',
    fog: '#DCEFFA',
    light: '#7DD3FC',
    rim: '#38BDF8',
  },
  blueprint: {
    id: 'blueprint',
    label: '🏛️ 蓝图空间 · 精准构筑',
    fog: '#E6EFFA',
    light: '#BAE6FD',
    rim: '#3B7BFF',
  },
  spotlight: {
    id: 'spotlight',
    label: '✨ 荣耀舞台 · 高光时刻',
    fog: '#FAF0DC',
    light: '#FFD54F',
    rim: '#FF9800',
  },
  carnival: {
    id: 'carnival',
    label: '🎪 奇幻泡泡 · 搞怪派对',
    fog: '#F5E8FD',
    light: '#F9A8D4',
    rim: '#A855F7',
  },
};

/**
 * Automatic Action Pose -> Storytelling Environment Mapping
 * Explains *where* the Orbs are when performing each action!
 */
export const POSE_TO_ENV = {
  // 🌸 Meadow (friendly waves, hugs, cheering, heart!)
  wave: 'meadow',
  waveLeft: 'meadow',
  cheerBoth: 'meadow',
  fisheyeHug: 'meadow',
  heart: 'meadow',

  // 🌀 Colorful Wormhole Battle (punches, angry sparks, dab, sprint, sentai!)
  megaPunchRight: 'wormhole',
  megaPunchLeft: 'wormhole',
  angryVent: 'wormhole',
  rocketSprint: 'wormhole',
  dabHero: 'wormhole',
  sentai: 'wormhole',
  overdrive: 'wormhole',

  // 🌊 Azure Coast (surfer glide, pointing out coastal views, ferris ring!)
  surferGlide: 'coast',
  pointRight: 'coast',
  pointLeft: 'coast',
  ferris: 'coast',

  // 🏛️ Architectural Blueprint Studio (salutes, thinking, cool agents, pyramid!)
  salute: 'blueprint',
  saluteMirror: 'blueprint',
  thinkNod: 'blueprint',
  coolCross: 'blueprint',
  pyramid: 'blueprint',

  // ✨ Golden Spotlight Arena (victory flex, fist bumps, high fives!)
  victoryFlex: 'spotlight',
  fistBumpRight: 'spotlight',
  fistBumpLeft: 'spotlight',
  highFiveRight: 'spotlight',
  highFiveLeft: 'spotlight',

  // 🎪 Playful Bubble Carnival (silly, surprised, goofy upside-down, wave dance!)
  sillyPeek: 'carnival',
  surprisedFloat: 'carnival',
  goofy: 'carnival',
  waveDance: 'carnival',
};

export class SceneEnvironments {
  constructor(scene, fog, accentLight, rimLight) {
    this.scene = scene;
    this.fog = fog;
    this.accentLight = accentLight;
    this.rimLight = rimLight;

    this.root = new THREE.Group();
    this.scene.add(this.root);

    this.activeEnv = 'spotlight';
    this.envs = {};
    this.targetFogColor = new THREE.Color(ENV_META.spotlight.fog);
    this.targetLightColor = new THREE.Color(ENV_META.spotlight.light);
    this.targetRimColor = new THREE.Color(ENV_META.spotlight.rim);

    this._buildMeadow();
    this._buildWormhole();
    this._buildCoast();
    this._buildBlueprint();
    this._buildSpotlight();
    this._buildCarnival();

    // Initialize default spotlight smoothly
    this.setEnvironment('spotlight', true);
  }

  _registerEnv(id, group, mats, updateFn) {
    group.visible = false;
    this.root.add(group);
    // Remember each material's target max opacity
    const matRecords = mats.map((m) => {
      m.transparent = true;
      return { mat: m, maxOpacity: m.opacity ?? 1.0 };
    });
    this.envs[id] = { id, group, mats: matRecords, weight: 0, updateFn };
  }

  // ==================== 1. 🌸 MEADOW (花香绿草芳草地) ====================
  _buildMeadow() {
    const g = new THREE.Group();
    const mats = [];

    // Gentle rolling translucent spring-green hills in far background
    const hillMat1 = new THREE.MeshStandardMaterial({ color: '#86EFAC', roughness: 0.78, opacity: 0.58 });
    const hillMat2 = new THREE.MeshStandardMaterial({ color: '#4ADE80', roughness: 0.82, opacity: 0.45 });
    mats.push(hillMat1, hillMat2);

    const hillGeo = new THREE.SphereGeometry(5.5, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const h1 = new THREE.Mesh(hillGeo, hillMat1);
    h1.scale.set(2.2, 0.42, 0.9);
    h1.position.set(-5.2, -2.55, -8.5);
    g.add(h1);

    const h2 = new THREE.Mesh(hillGeo, hillMat2);
    h2.scale.set(2.4, 0.48, 0.9);
    h2.position.set(5.4, -2.6, -9.8);
    g.add(h2);

    // Stylized swaying grass tufts along the lower perimeter
    const grassMat = new THREE.MeshStandardMaterial({ color: '#34D399', roughness: 0.65, opacity: 0.85 });
    mats.push(grassMat);
    const bladeGeo = new THREE.ConeGeometry(0.11, 0.82, 4);
    bladeGeo.translate(0, 0.41, 0);
    const blades = [];
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(bladeGeo, grassMat);
      const x = (i - 11.5) * 1.05 + (i % 3) * 0.2;
      const z = -4.2 - (i % 4) * 1.4;
      m.position.set(x, -1.68, z);
      m.scale.setScalar(0.75 + (i % 3) * 0.35);
      g.add(m);
      blades.push({ mesh: m, phase: i * 0.55 });
    }

    // Floating 3D stylized flowers & drifting cherry-pink / butter-gold petals!
    const petalPink = new THREE.MeshBasicMaterial({ color: '#FF85B3', opacity: 0.88, side: THREE.DoubleSide });
    const petalGold = new THREE.MeshBasicMaterial({ color: '#FDE047', opacity: 0.90, side: THREE.DoubleSide });
    const petalWhite = new THREE.MeshBasicMaterial({ color: '#FFFFFF', opacity: 0.92, side: THREE.DoubleSide });
    mats.push(petalPink, petalGold, petalWhite);

    const petalGeo = new THREE.CircleGeometry(0.15, 5);
    const petals = [];
    for (let i = 0; i < 26; i++) {
      const mat = i % 3 === 0 ? petalPink : i % 3 === 1 ? petalGold : petalWhite;
      const p = new THREE.Mesh(petalGeo, mat);
      const bx = (Math.random() - 0.5) * 14;
      const by = (Math.random() - 0.3) * 6;
      const bz = -2.2 - Math.random() * 6.5;
      p.position.set(bx, by, bz);
      g.add(p);
      petals.push({ mesh: p, bx, by, bz, spd: 0.6 + (i % 4) * 0.25, ph: i * 0.8 });
    }

    this._registerEnv('meadow', g, mats, (t) => {
      blades.forEach((b) => {
        b.mesh.rotation.z = Math.sin(t * 2.2 + b.phase) * 0.22;
      });
      petals.forEach((p) => {
        const drift = (t * p.spd + p.ph) % 7.5;
        p.mesh.position.x = p.bx + Math.sin(t * 1.4 + p.ph) * 0.85;
        p.mesh.position.y = 3.6 - drift * 0.72;
        p.mesh.rotation.x = t * 1.6 + p.ph;
        p.mesh.rotation.y = t * 1.1 + p.ph;
      });
    });
  }

  // ==================== 2. 🌀 WORMHOLE (五彩斑斓的虫洞战场) ====================
  _buildWormhole() {
    const g = new THREE.Group();
    const mats = [];

    const rainbow = ['#00F0FF', '#7C3AED', '#FF2A85', '#FDE047', '#38BDF8', '#EC4899'];
    const ringGeo = new THREE.TorusGeometry(4.8, 0.10, 10, 48);
    const rings = [];

    for (let i = 0; i < 12; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: rainbow[i % rainbow.length],
        opacity: 0.55,
      });
      mats.push(mat);
      const m = new THREE.Mesh(ringGeo, mat);
      const z = -1.5 - i * 1.75;
      m.position.set(0, 0.25, z);
      g.add(m);
      rings.push({ mesh: m, idx: i, baseZ: z });
    }

    // Hyperspace energy streaks zooming through the wormhole!
    const streakMat = new THREE.MeshBasicMaterial({ color: '#00F5FF', opacity: 0.72 });
    const streakMat2 = new THREE.MeshBasicMaterial({ color: '#FF4FD8', opacity: 0.72 });
    mats.push(streakMat, streakMat2);
    const streakGeo = new THREE.BoxGeometry(0.06, 0.06, 2.2);
    const streaks = [];
    for (let i = 0; i < 20; i++) {
      const m = new THREE.Mesh(streakGeo, i % 2 === 0 ? streakMat : streakMat2);
      const ang = (i / 20) * Math.PI * 2;
      const rad = 3.2 + (i % 4) * 1.1;
      m.position.set(Math.cos(ang) * rad, Math.sin(ang) * rad * 0.7 + 0.3, -2 - (i % 7) * 2.5);
      g.add(m);
      streaks.push({ mesh: m, ang, rad, offset: i * 1.3 });
    }

    this._registerEnv('wormhole', g, mats, (t) => {
      rings.forEach((r) => {
        // Endless rushing hyperspace tunnel!
        const loopZ = (((t * 5.2 + r.idx * 1.75) % 21) - 19.5);
        r.mesh.position.z = loopZ;
        r.mesh.rotation.z = t * 0.8 + r.idx * 0.35;
        const pulse = 1.0 + Math.sin(t * 3 + r.idx) * 0.07;
        r.mesh.scale.set(pulse * 1.18, pulse * 0.85, 1);
      });
      streaks.forEach((s) => {
        const z = (((t * 14 + s.offset * 2.4) % 22) - 20);
        s.mesh.position.set(Math.cos(s.ang + t * 0.3) * s.rad, Math.sin(s.ang + t * 0.3) * s.rad * 0.7 + 0.25, z);
      });
    });
  }

  // ==================== 3. 🌊 COAST (蔚蓝滨海浪潮) ====================
  _buildCoast() {
    const g = new THREE.Group();
    const mats = [];

    // Warm coastal horizon sun disc
    const sunMat = new THREE.MeshBasicMaterial({ color: '#FFE082', opacity: 0.72 });
    mats.push(sunMat);
    const sun = new THREE.Mesh(new THREE.CircleGeometry(2.6, 36), sunMat);
    sun.position.set(0.4, 2.2, -13.5);
    g.add(sun);

    // 4 layered undulating translucent ocean wave ribbons!
    const waveColors = ['#38BDF8', '#0EA5E9', '#2DD4BF', '#0284C7'];
    const waves = [];
    for (let i = 0; i < 4; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: waveColors[i], opacity: 0.32 + i * 0.07, side: THREE.DoubleSide });
      mats.push(mat);
      const geo = new THREE.PlaneGeometry(24, 1.4, 28, 1);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(0, -1.35 + i * 0.14, -4.5 - i * 1.6);
      g.add(mesh);
      waves.push({ mesh, geo, idx: i });
    }

    // Rising sparkling sea-foam bubbles!
    const foamMat = new THREE.MeshBasicMaterial({ color: '#E0F7FF', opacity: 0.82 });
    mats.push(foamMat);
    const bubGeo = new THREE.SphereGeometry(0.11, 10, 8);
    const bubbles = [];
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(bubGeo, foamMat);
      const bx = (i - 8.5) * 0.95;
      const bz = -3.0 - (i % 4) * 1.5;
      m.scale.setScalar(0.5 + (i % 4) * 0.35);
      g.add(m);
      bubbles.push({ mesh: m, bx, bz, ph: i * 0.9 });
    }

    this._registerEnv('coast', g, mats, (t) => {
      waves.forEach((w) => {
        const pos = w.geo.attributes.position;
        for (let k = 0; k < pos.count; k++) {
          const x = pos.getX(k);
          const isTop = k < 29;
          if (isTop) {
            pos.setY(k, 0.7 + Math.sin(x * 0.55 + t * (1.8 + w.idx * 0.35) + w.idx) * 0.38);
          }
        }
        pos.needsUpdate = true;
      });
      bubbles.forEach((b) => {
        const rise = (t * 1.1 + b.ph) % 5.5;
        b.mesh.position.set(b.bx + Math.sin(t * 2 + b.ph) * 0.35, -1.6 + rise, b.bz);
      });
    });
  }

  // ==================== 4. 🏛️ BLUEPRINT (三维架构蓝图空间) ====================
  _buildBlueprint() {
    const g = new THREE.Group();
    const mats = [];

    const lineBlue = new THREE.LineBasicMaterial({ color: '#2A7E8A', opacity: 0.52 });
    const lineOrange = new THREE.LineBasicMaterial({ color: '#E06B26', opacity: 0.55 });
    const arcMat = new THREE.MeshBasicMaterial({ color: '#3B7BFF', opacity: 0.32 });
    mats.push(lineBlue, lineOrange, arcMat);

    // Rotating golden-ratio architectural compass arcs behind stage
    const compass1 = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.035, 8, 60), arcMat);
    compass1.position.set(0, 0.4, -7.8);
    g.add(compass1);

    const compass2 = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.03, 8, 48, Math.PI * 1.35), arcMat);
    compass2.position.set(0, 0.4, -7.2);
    g.add(compass2);

    // Floating architectural wireframe cubes & isometric frames
    const cubeEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.1, 1.1, 1.1));
    const cubes = [];
    for (let i = 0; i < 10; i++) {
      const m = new THREE.LineSegments(cubeEdges, i % 3 === 0 ? lineOrange : lineBlue);
      const ang = (i / 10) * Math.PI * 2;
      const rad = 4.6 + (i % 3) * 1.4;
      const bx = Math.cos(ang) * rad;
      const by = Math.sin(ang) * rad * 0.55 + 0.5;
      const bz = -4.5 - (i % 4) * 1.5;
      m.position.set(bx, by, bz);
      m.scale.setScalar(0.65 + (i % 3) * 0.35);
      g.add(m);
      cubes.push({ mesh: m, bx, by, bz, ph: i * 0.7 });
    }

    this._registerEnv('blueprint', g, mats, (t) => {
      compass1.rotation.z = t * 0.25;
      compass2.rotation.z = -t * 0.42;
      cubes.forEach((c) => {
        c.mesh.rotation.x = t * 0.45 + c.ph;
        c.mesh.rotation.y = t * 0.6 + c.ph;
        c.mesh.position.y = c.by + Math.sin(t * 1.5 + c.ph) * 0.28;
      });
    });
  }

  // ==================== 5. ✨ SPOTLIGHT (聚光灯荣耀舞台) ====================
  _buildSpotlight() {
    const g = new THREE.Group();
    const mats = [];

    // 3 sweeping translucent golden stage spotlight cones!
    const beamMat1 = new THREE.MeshBasicMaterial({ color: '#FFE082', opacity: 0.18, side: THREE.DoubleSide, depthWrite: false });
    const beamMat2 = new THREE.MeshBasicMaterial({ color: '#7DD3FC', opacity: 0.14, side: THREE.DoubleSide, depthWrite: false });
    mats.push(beamMat1, beamMat2);

    const beamGeo = new THREE.ConeGeometry(2.6, 11.5, 20, 1, true);
    beamGeo.translate(0, -5.75, 0);
    const beams = [];
    [
      { x: -4.8, z: -7.5, mat: beamMat1, baseRot: -0.35 },
      { x: 0.0,  z: -8.5, mat: beamMat2, baseRot: 0.0 },
      { x: 4.8,  z: -7.5, mat: beamMat1, baseRot: 0.35 },
    ].forEach((b, idx) => {
      const m = new THREE.Mesh(beamGeo, b.mat);
      m.position.set(b.x, 5.2, b.z);
      g.add(m);
      beams.push({ mesh: m, baseRot: b.baseRot, ph: idx * 1.8 });
    });

    // Floating celebration golden stars
    const starMat = new THREE.MeshBasicMaterial({ color: '#FFCA28', opacity: 0.85 });
    const coralStarMat = new THREE.MeshBasicMaterial({ color: '#FF7A2F', opacity: 0.82 });
    mats.push(starMat, coralStarMat);
    const starGeo = new THREE.OctahedronGeometry(0.14, 0);
    const stars = [];
    for (let i = 0; i < 20; i++) {
      const m = new THREE.Mesh(starGeo, i % 3 === 0 ? coralStarMat : starMat);
      const bx = (Math.random() - 0.5) * 14;
      const by = (Math.random() - 0.3) * 5.5;
      const bz = -3.2 - Math.random() * 5.5;
      m.position.set(bx, by, bz);
      g.add(m);
      stars.push({ mesh: m, bx, by, bz, ph: i * 0.9 });
    }

    this._registerEnv('spotlight', g, mats, (t) => {
      beams.forEach((b) => {
        b.mesh.rotation.z = b.baseRot + Math.sin(t * 1.15 + b.ph) * 0.24;
      });
      stars.forEach((s) => {
        s.mesh.position.y = s.by + Math.sin(t * 2.1 + s.ph) * 0.35;
        s.mesh.rotation.y = t * 2.2 + s.ph;
        s.mesh.scale.setScalar(0.7 + Math.abs(Math.sin(t * 2.8 + s.ph)) * 0.55);
      });
    });
  }

  // ==================== 6. 🎪 CARNIVAL (奇幻泡泡搞怪乐园) ====================
  _buildCarnival() {
    const g = new THREE.Group();
    const mats = [];

    const pastelColors = ['#FF7AD9', '#A855F7', '#38BDF8', '#FDE047', '#34D399'];
    const bubGeo = new THREE.SphereGeometry(0.42, 18, 14);
    const bubbles = [];

    for (let i = 0; i < 16; i++) {
      const mat = new THREE.MeshPhysicalMaterial({
        color: pastelColors[i % pastelColors.length],
        roughness: 0.06,
        metalness: 0.05,
        clearcoat: 1.0,
        iridescence: 1.0,
        opacity: 0.52,
      });
      mats.push(mat);
      const m = new THREE.Mesh(bubGeo, mat);
      const bx = (i - 7.5) * 0.95;
      const bz = -3.2 - (i % 4) * 1.6;
      const sc = 0.65 + (i % 4) * 0.32;
      m.scale.setScalar(sc);
      g.add(m);
      bubbles.push({ mesh: m, bx, bz, sc, ph: i * 0.78 });
    }

    this._registerEnv('carnival', g, mats, (t) => {
      bubbles.forEach((b) => {
        const y = (((t * 0.95 + b.ph) % 7.0) - 2.6);
        b.mesh.position.set(b.bx + Math.sin(t * 1.8 + b.ph) * 0.55, y, b.bz);
        const w = 1 + Math.sin(t * 4 + b.ph) * 0.08;
        b.mesh.scale.set(b.sc * w, b.sc / w, b.sc * w);
      });
    });
  }

  /**
   * Smoothly cross-fades to a new 3D Storytelling Environment!
   */
  setEnvironment(envId, instant = false) {
    const targetId = this.envs[envId] ? envId : 'spotlight';
    if (!instant && targetId === this.activeEnv) return ENV_META[targetId];

    this.activeEnv = targetId;
    const meta = ENV_META[targetId];
    this.targetFogColor.set(meta.fog);
    this.targetLightColor.set(meta.light);
    this.targetRimColor.set(meta.rim);
    document.body.dataset.env = targetId;

    if (instant) {
      Object.values(this.envs).forEach((e) => {
        e.weight = e.id === targetId ? 1 : 0;
        e.group.visible = e.weight > 0.01;
        e.mats.forEach((r) => (r.mat.opacity = r.maxOpacity * e.weight));
      });
      this.fog.color.copy(this.targetFogColor);
      this.accentLight.color.copy(this.targetLightColor);
      this.rimLight.color.copy(this.targetRimColor);
    }

    return meta;
  }

  setEnvironmentForPose(poseOrFormationId, instant = false) {
    const envId = POSE_TO_ENV[poseOrFormationId] || 'blueprint';
    return this.setEnvironment(envId, instant);
  }

  update(dt, elapsed) {
    // 1. Silky continuous color lerp for Fog & Studio Lights (zero hard flash!)
    const colorRate = Math.min(1, dt * 3.2);
    this.fog.color.lerp(this.targetFogColor, colorRate);
    this.accentLight.color.lerp(this.targetLightColor, colorRate);
    this.rimLight.color.lerp(this.targetRimColor, colorRate);

    // 2. Smoothly cross-fade every environment's weight (0 <-> 1) + scale settle!
    const fadeSpeed = dt * 1.45;
    Object.values(this.envs).forEach((e) => {
      const targetW = e.id === this.activeEnv ? 1 : 0;
      if (Math.abs(e.weight - targetW) > 0.002) {
        e.weight += Math.sign(targetW - e.weight) * Math.min(Math.abs(targetW - e.weight), fadeSpeed);
      } else {
        e.weight = targetW;
      }

      if (e.weight <= 0.005) {
        e.group.visible = false;
      } else {
        e.group.visible = true;
        // Smooth ease-out scale bloom as new world arrives!
        const s = 0.86 + e.weight * 0.14;
        e.group.scale.setScalar(s);
        for (let i = 0; i < e.mats.length; i++) {
          e.mats[i].mat.opacity = e.mats[i].maxOpacity * e.weight;
        }
        e.updateFn(elapsed);
      }
    });
  }
}

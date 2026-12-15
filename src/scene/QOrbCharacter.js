import * as THREE from 'three';
import { getSharedTextures } from './MaterialTextures.js';

/**
 * Q-Orb v4 — 8-Orb Original Geometric IP Cast
 * - 8 Luxury PBR Materials (7 team members + 8th Rainbow Nebula Mascot!)
 * - 9 Rich Expressive Facial States (happy, wide, laughArc, wink, star, angry, cool, surprised, silly)
 * - 8 Bespoke Material-Matched Entrance Animations (Jelly Triple-Boing, Neon Glitch-Beam,
 *   Spark Meteor-Slam, Chrome Liquid-Rise, Clay Blueprint-Assemble, Sunny Somersault, Ocean Spiral, Nebula Warp)
 * - Automatic Live Multi-Beat Idle Performance Routines (Orbs stay alive with multiple dynamic modules while speaking!)
 * - Zero-GC 60fps Elemental Aura Pools!
 */

export const MATERIAL_PRESETS = {
  sunny: {
    label: '元气奶油',
    icon: '☀️',
    owner: '成员 D',
    entrance: 'sunnyFlip',
    handColor: '#FF8A3D',
    footColor: '#2A7E8A',
    haloColor: '#FFD43B',
    auraColor: '#FFB74D',
    wobbleStiffness: 175,
    wobbleDamp: 10.5,
  },
  jelly: {
    label: 'Q弹果冻',
    icon: '🍮',
    owner: '成员 B',
    entrance: 'jellyBoing',
    handColor: '#2EE6D6',
    footColor: '#1AA69E',
    haloColor: '#7CF7FF',
    auraColor: '#2EE6D6',
    wobbleStiffness: 95,
    wobbleDamp: 5.2,
  },
  neon: {
    label: '霓虹电子',
    icon: '⚡',
    owner: '成员 E',
    entrance: 'neonGlitch',
    handColor: '#00E5FF',
    footColor: '#FF2A85',
    haloColor: '#00F0FF',
    auraColor: '#00F0FF',
    wobbleStiffness: 245,
    wobbleDamp: 14,
  },
  angrySpark: {
    label: '暴走火花',
    icon: '🔥',
    owner: '成员 A',
    entrance: 'sparkMeteor',
    handColor: '#FF9100',
    footColor: '#C62828',
    haloColor: '#FFD600',
    auraColor: '#FF5722',
    wobbleStiffness: 265,
    wobbleDamp: 9.0,
  },
  chrome: {
    label: '液态银铬',
    icon: '🪞',
    owner: '成员 F',
    entrance: 'chromeLiquid',
    handColor: '#FFD43B',
    footColor: '#3B7BFF',
    haloColor: '#90CAF9',
    auraColor: '#E2ECFA',
    wobbleStiffness: 215,
    wobbleDamp: 12,
  },
  clay: {
    label: '建筑白瓷',
    icon: '🏛️',
    owner: '成员 C',
    entrance: 'clayAssemble',
    handColor: '#2A7E8A',
    footColor: '#133453',
    haloColor: '#E06B26',
    auraColor: '#2A7E8A',
    wobbleStiffness: 225,
    wobbleDamp: 13,
  },
  oceanGlass: {
    label: '极光海晶',
    icon: '💎',
    owner: '成员 G',
    entrance: 'oceanSpiral',
    handColor: '#38BDF8',
    footColor: '#1E3A8A',
    haloColor: '#7CF7FF',
    auraColor: '#38BDF8',
    wobbleStiffness: 150,
    wobbleDamp: 8.5,
  },
  nebula: {
    label: '幻彩星云',
    icon: '🌈',
    owner: '团队吉祥物',
    entrance: 'nebulaWarp',
    handColor: '#FF7AD9',
    footColor: '#7C3AED',
    haloColor: '#FDE047',
    auraColor: '#C084FC',
    wobbleStiffness: 140,
    wobbleDamp: 7.5,
  },
};

export const STAGE_MODES = [
  { id: 'story', label: '剧情多段动态', icon: '🎬' },
  { id: 'heroFreeze', label: '全员帅气硬核 Pose', icon: '⚡' },
  { id: 'waveDance', label: '全员欢呼波浪舞', icon: '🌊' },
  { id: 'showcaseSpin', label: '全员 360° 炫技转体', icon: '🌀' },
  { id: 'overdrive', label: '全员元素超载爆发', icon: '🔥' },
];

let SHARED_CORE_MATS = null;
function getSharedCoreMaterials() {
  if (SHARED_CORE_MATS) return SHARED_CORE_MATS;
  const tex = getSharedTextures();

  SHARED_CORE_MATS = {
    sunny: new THREE.MeshPhysicalMaterial({
      map: tex.sunrise,
      roughness: 0.30,
      metalness: 0.04,
      clearcoat: 0.38,
      clearcoatRoughness: 0.22,
      sheen: 0.9,
      sheenColor: new THREE.Color('#FFF6CC'),
      sheenRoughness: 0.5,
    }),
    jelly: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#C4FFF7'),
      attenuationColor: new THREE.Color('#14C9BE'),
      attenuationDistance: 1.5,
      roughness: 0.035,
      metalness: 0.0,
      transmission: 0.86,
      thickness: 2.3,
      ior: 1.43,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      iridescence: 0.72,
      iridescenceIOR: 1.38,
      normalMap: tex.liquidNormal,
      normalScale: new THREE.Vector2(0.09, 0.09),
    }),
    neon: new THREE.MeshPhysicalMaterial({
      map: tex.circuit,
      emissiveMap: tex.circuit,
      emissive: new THREE.Color('#4DF5FF'),
      emissiveIntensity: 1.25,
      roughness: 0.10,
      metalness: 0.58,
      clearcoat: 1.0,
      iridescence: 0.8,
    }),
    angrySpark: new THREE.MeshPhysicalMaterial({
      map: tex.magma,
      emissiveMap: tex.magma,
      emissive: new THREE.Color('#FF5722'),
      emissiveIntensity: 0.68,
      roughness: 0.20,
      metalness: 0.1,
      clearcoat: 0.78,
      sheen: 0.45,
      sheenColor: new THREE.Color('#FFE57F'),
    }),
    chrome: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F8FBFF'),
      roughness: 0.03,
      metalness: 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      iridescence: 1.0,
      iridescenceIOR: 1.48,
      iridescenceThicknessRange: [150, 580],
      normalMap: tex.liquidNormal,
      normalScale: new THREE.Vector2(0.15, 0.15),
    }),
    clay: new THREE.MeshPhysicalMaterial({
      map: tex.clayGrid,
      roughness: 0.76,
      metalness: 0.0,
      clearcoat: 0.08,
      sheen: 0.28,
      sheenColor: new THREE.Color('#FFFFFF'),
    }),
    oceanGlass: new THREE.MeshPhysicalMaterial({
      map: tex.oceanAurora,
      emissive: new THREE.Color('#0EA5E9'),
      emissiveIntensity: 0.28,
      roughness: 0.07,
      metalness: 0.38,
      clearcoat: 1.0,
      iridescence: 0.95,
      iridescenceIOR: 1.42,
      normalMap: tex.liquidNormal,
      normalScale: new THREE.Vector2(0.13, 0.13),
    }),
    nebula: new THREE.MeshPhysicalMaterial({
      map: tex.nebulaPrism,
      emissiveMap: tex.nebulaPrism,
      emissive: new THREE.Color('#C084FC'),
      emissiveIntensity: 0.42,
      roughness: 0.08,
      metalness: 0.32,
      clearcoat: 1.0,
      iridescence: 1.0,
      iridescenceIOR: 1.5,
      iridescenceThicknessRange: [180, 620],
    }),
  };
  return SHARED_CORE_MATS;
}

let SHARED_AURA_GEOS = null;
function getAuraGeos() {
  if (SHARED_AURA_GEOS) return SHARED_AURA_GEOS;
  SHARED_AURA_GEOS = {
    star: new THREE.OctahedronGeometry(0.105, 0),
    cone: new THREE.ConeGeometry(0.062, 0.25, 5),
    sphere: new THREE.SphereGeometry(0.085, 10, 8),
    cube: new THREE.BoxGeometry(0.14, 0.14, 0.14),
    wireCube: new THREE.EdgesGeometry(new THREE.BoxGeometry(0.22, 0.22, 0.22)),
    prism: new THREE.TetrahedronGeometry(0.12, 0),
    ringSmall: new THREE.TorusGeometry(0.13, 0.025, 8, 18),
  };
  return SHARED_AURA_GEOS;
}

/**
 * Rich Library of 22 Clearance-Audited Expressive Action Poses (all |hand| >= 1.38!)
 * Includes playful banter, wink, thinking/pointing, cheering, goofy upside-down, dab/hero poses!
 */
export const LIMB_TEMPLATES = {
  wave: {
    lHand: [-1.42, -0.18, 0.38], lHandRot: [0, 0, -0.35],
    rHand: [1.46, 0.84, 0.48], rHandRot: [0, 0, 0.34],
    lFoot: [-0.44, -1.32, 0.10], rFoot: [0.44, -1.32, -0.05],
    fistL: 0, fistR: 0, face: 'laughArc', waveR: true, hoverAmp: 0.14,
  },
  waveLeft: {
    lHand: [-1.46, 0.84, 0.48], lHandRot: [0, 0, -0.34],
    rHand: [1.42, -0.18, 0.38], rHandRot: [0, 0, 0.35],
    lFoot: [-0.44, -1.32, -0.05], rFoot: [0.44, -1.32, 0.10],
    fistL: 0, fistR: 0, face: 'wink', waveL: true, hoverAmp: 0.14,
  },
  fistBumpRight: {
    lHand: [-1.42, 0.35, -0.25], lHandRot: [0, 0.3, -0.45],
    rHand: [1.58, 0.24, 0.85], rHandRot: [0.1, -0.35, 0.25],
    lFoot: [-0.48, -1.30, -0.18], rFoot: [0.48, -1.26, 0.26],
    fistL: 0.9, fistR: 1.0, face: 'star', hoverAmp: 0.12,
  },
  fistBumpLeft: {
    lHand: [-1.58, 0.24, 0.85], lHandRot: [0.1, 0.35, -0.25],
    rHand: [1.42, 0.35, -0.25], rHandRot: [0, -0.3, 0.45],
    lFoot: [-0.48, -1.26, 0.26], rFoot: [0.48, -1.30, -0.18],
    fistL: 1.0, fistR: 0.9, face: 'star', hoverAmp: 0.12,
  },
  highFiveRight: {
    lHand: [-1.38, -0.22, 0.25], lHandRot: [0, 0, -0.3],
    rHand: [1.54, 1.08, 0.42], rHandRot: [0, -0.2, 0.45],
    lFoot: [-0.46, -1.24, 0.22], rFoot: [0.46, -1.34, -0.18],
    fistL: 0, fistR: 0, face: 'laughArc', hoverAmp: 0.20,
  },
  highFiveLeft: {
    lHand: [-1.54, 1.08, 0.42], lHandRot: [0, 0.2, -0.45],
    rHand: [1.38, -0.22, 0.25], rHandRot: [0, 0, 0.3],
    lFoot: [-0.46, -1.34, -0.18], rFoot: [0.46, -1.24, 0.22],
    fistL: 0, fistR: 0, face: 'laughArc', hoverAmp: 0.20,
  },
  salute: {
    lHand: [-1.08, 0.80, 0.92], lHandRot: [0.12, 0.42, 0.56],
    rHand: [1.36, -0.26, 0.22], rHandRot: [0, 0, 0.24],
    lFoot: [-0.42, -1.32, 0.05], rFoot: [0.42, -1.32, 0.05],
    fistL: 0, fistR: 0.18, face: 'star', hoverAmp: 0.10,
  },
  saluteMirror: {
    lHand: [-1.36, -0.26, 0.22], lHandRot: [0, 0, -0.24],
    rHand: [1.08, 0.80, 0.92], rHandRot: [0.12, -0.42, -0.56],
    lFoot: [-0.42, -1.32, 0.05], rFoot: [0.42, -1.32, 0.05],
    fistL: 0.18, fistR: 0, face: 'wink', hoverAmp: 0.10,
  },
  fisheyeHug: {
    lHand: [-1.38, 0.14, 1.62], lHandRot: [-0.15, 0.42, -0.32],
    rHand: [1.38, 0.14, 1.66], rHandRot: [-0.15, -0.42, 0.32],
    lFoot: [-0.46, -1.24, -0.38], rFoot: [0.46, -1.16, -0.46],
    fistL: 0, fistR: 0, face: 'wide', hoverAmp: 0.18,
  },
  megaPunchRight: {
    lHand: [-1.46, 0.42, -0.42], lHandRot: [0, 0.4, -0.58],
    rHand: [0.96, 0.14, 2.04], rHandRot: [0.14, -0.22, 0.10],
    lFoot: [-0.52, -1.32, -0.32], rFoot: [0.48, -1.26, 0.38],
    fistL: 1.0, fistR: 1.0, face: 'cool', hoverAmp: 0.09,
  },
  megaPunchLeft: {
    lHand: [-0.96, 0.14, 2.04], lHandRot: [0.14, 0.22, -0.10],
    rHand: [1.46, 0.42, -0.42], rHandRot: [0, -0.4, 0.58],
    lFoot: [-0.48, -1.26, 0.38], rFoot: [0.52, -1.32, -0.32],
    fistL: 1.0, fistR: 1.0, face: 'cool', hoverAmp: 0.09,
  },
  angryVent: {
    lHand: [-1.38, 0.56, 0.78], lHandRot: [0.25, 0.2, -0.45],
    rHand: [1.38, 0.64, 0.82], rHandRot: [0.25, -0.2, 0.45],
    lFoot: [-0.48, -1.30, 0.18], rFoot: [0.48, -1.30, -0.12],
    fistL: 1.0, fistR: 1.0, face: 'angry', shiver: true, hoverAmp: 0.09,
  },
  coolCross: {
    lHand: [-1.42, 0.12, 0.62], lHandRot: [0.2, 0.4, -0.2],
    rHand: [1.42, -0.15, 0.56], rHandRot: [0.15, -0.4, 0.2],
    lFoot: [-0.46, -1.32, 0.16], rFoot: [0.46, -1.32, -0.16],
    fistL: 0.85, fistR: 0.85, face: 'cool', hoverAmp: 0.11,
  },
  victoryFlex: {
    lHand: [-1.40, 0.76, 0.55], lHandRot: [0, 0.25, -0.48],
    rHand: [1.40, 0.76, 0.55], rHandRot: [0, -0.25, 0.48],
    lFoot: [-0.46, -1.30, 0.12], rFoot: [0.46, -1.30, -0.12],
    fistL: 1.0, fistR: 1.0, face: 'star', hoverAmp: 0.16,
  },
  surferGlide: {
    lHand: [-1.48, 0.26, -0.22], lHandRot: [0, 0.3, -0.58],
    rHand: [1.48, 0.38, 0.68], rHandRot: [0, -0.3, 0.52],
    lFoot: [-0.48, -1.26, 0.34], rFoot: [0.52, -1.30, -0.34],
    fistL: 0, fistR: 0, face: 'laughArc', hoverAmp: 0.22,
  },
  rocketSprint: {
    lHand: [-1.42, -0.28, -0.56], lHandRot: [0.4, 0, -0.5],
    rHand: [1.38, 0.34, 0.92], rHandRot: [-0.28, -0.2, 0.3],
    lFoot: [-0.42, -1.16, -0.66], rFoot: [0.42, -1.22, 0.44],
    fistL: 1.0, fistR: 0.2, face: 'cool', hoverAmp: 0.16,
  },
  cheerBoth: {
    lHand: [-1.40, 0.86, 0.44], lHandRot: [0, 0, -0.45],
    rHand: [1.40, 0.86, 0.44], rHandRot: [0, 0, 0.45],
    lFoot: [-0.44, -1.30, 0.10], rFoot: [0.44, -1.30, -0.10],
    fistL: 0, fistR: 0, face: 'laughArc', waveL: true, waveR: true, hoverAmp: 0.18,
  },
  pointRight: {
    lHand: [-1.36, -0.22, 0.22], lHandRot: [0, 0, -0.3],
    rHand: [1.54, 0.32, 0.68], rHandRot: [0, -0.38, 0.15],
    lFoot: [-0.42, -1.32, 0.08], rFoot: [0.44, -1.22, 0.22],
    fistL: 0.15, fistR: 0, face: 'wink', hoverAmp: 0.13,
  },
  pointLeft: {
    lHand: [-1.54, 0.32, 0.68], lHandRot: [0, 0.38, -0.15],
    rHand: [1.36, -0.22, 0.22], rHandRot: [0, 0, 0.3],
    lFoot: [-0.44, -1.22, 0.22], rFoot: [0.42, -1.32, 0.08],
    fistL: 0, fistR: 0.15, face: 'wink', hoverAmp: 0.13,
  },
  // Extra expressive live-performance & goofy finale poses!
  thinkNod: {
    lHand: [-1.38, -0.25, 0.30], lHandRot: [0, 0, -0.25],
    rHand: [1.26, -0.05, 0.92], rHandRot: [0.25, -0.45, 0.35],
    lFoot: [-0.42, -1.32, 0.05], rFoot: [0.42, -1.32, 0.05],
    fistL: 0.2, fistR: 0.4, face: 'happy', tiltNod: true, hoverAmp: 0.10,
  },
  dabHero: {
    lHand: [-1.55, 0.85, 0.35], lHandRot: [0, 0.2, -0.75],
    rHand: [1.12, 0.42, 1.05], rHandRot: [0.2, -0.65, -0.45],
    lFoot: [-0.52, -1.28, 0.22], rFoot: [0.52, -1.28, -0.22],
    fistL: 0, fistR: 0.9, face: 'cool', hoverAmp: 0.14,
  },
  sillyPeek: {
    lHand: [-1.45, 0.68, 0.72], lHandRot: [0.1, 0.3, -0.5],
    rHand: [1.45, -0.35, 0.72], rHandRot: [0.1, -0.3, 0.5],
    lFoot: [-0.52, -1.16, 0.32], rFoot: [0.52, -1.24, -0.32],
    fistL: 0, fistR: 0, face: 'silly', waveL: true, hoverAmp: 0.22,
  },
  surprisedFloat: {
    lHand: [-1.48, 0.58, 0.65], lHandRot: [0, 0.2, -0.6],
    rHand: [1.48, 0.58, 0.65], rHandRot: [0, -0.2, 0.6],
    lFoot: [-0.48, -1.15, 0.35], rFoot: [0.48, -1.15, 0.35],
    fistL: 0, fistR: 0, face: 'surprised', hoverAmp: 0.26,
  },
};

const HERO_FREEZE_BY_MATERIAL = {
  angrySpark: 'angryVent',
  jelly: 'fisheyeHug',
  clay: 'salute',
  sunny: 'victoryFlex',
  neon: 'megaPunchRight',
  chrome: 'dabHero',
  oceanGlass: 'surferGlide',
  nebula: 'cheerBoth',
};

export class QOrbCharacter {
  constructor(materialKey = 'sunny', castIndex = 0) {
    this.root = new THREE.Group();
    this.bodyGroup = new THREE.Group();
    this.root.add(this.bodyGroup);

    this.castIndex = castIndex;
    this.materialMode = materialKey;
    this.activeOnStage = false;
    this.stageMode = 'story';

    // Spring jelly wobble physics
    this.wobblePos = 0;
    this.wobbleVel = 0;
    this.wobbleStiffness = 180;
    this.wobbleDamp = 11;

    // Aura & zero-GC emitter pool
    this.auraRigs = {};
    this.orbitItems = [];
    this.emitterPool = [];
    this.emitterAcc = 0;

    this._buildCoreBody();
    this._buildAll8ElementalAuras();
    this._buildRichExpressiveFace();
    this._buildFloatingLimbs();

    // State & live performance routine engine
    this.currentState = {
      pos: [0, -8.5, 0],
      rot: [0, 0, 0],
      scale: 0.85,
      ...JSON.parse(JSON.stringify(LIMB_TEMPLATES.wave)),
    };
    this.storyState = JSON.parse(JSON.stringify(this.currentState));
    this.targetState = JSON.parse(JSON.stringify(this.currentState));

    // Multi-beat live speaking routine (cycles smoothly every ~3.6s so Orb NEVER freezes!)
    this.routine = null;
    this.routineIdx = 0;
    this.routineTimer = 0;

    // Material-specific entrance animation state
    this.entranceAnim = { active: false, progress: 0, type: 'sunnyFlip' };

    // 4-Orb Tag-Team Baton-Pass Relay override
    this.relayAnim = null;

    this.blinkTimer = 1.8 + Math.random() * 2.6;
    this.blinkProg = 0;
    this.spinAngle = 0;
    this.targetSpinAngle = 0;
    this.acrobatics = { active: false, progress: 0, mode: 'none' };
    this.onRoutinePoseChange = null;

    this.setMaterial(materialKey, true);
  }

  _buildCoreBody() {
    const geo = new THREE.SphereGeometry(0.96, 48, 36);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      const bottomPlump = y < 0 ? 1.0 + (-y / 0.96) * 0.08 : 1.0 - (y / 0.96) * 0.04;
      x *= bottomPlump;
      z *= bottomPlump;
      y *= 1.04;
      pos.setXYZ(i, x, y, z);
    }
    geo.computeVertexNormals();

    this.sharedMats = getSharedCoreMaterials();
    this.coreMesh = new THREE.Mesh(geo, this.sharedMats.sunny);
    this.coreMesh.castShadow = true;
    this.coreMesh.receiveShadow = true;
    this.bodyGroup.add(this.coreMesh);

    this.haloGroup = new THREE.Group();
    this.haloGroup.position.set(0, 1.32, 0);
    this.bodyGroup.add(this.haloGroup);

    this.haloMat = new THREE.MeshPhysicalMaterial({
      color: '#3B7BFF',
      emissive: '#3B7BFF',
      emissiveIntensity: 0.45,
      roughness: 0.16,
      metalness: 0.35,
      clearcoat: 1.0,
    });
    this.haloRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.052, 12, 32), this.haloMat);
    this.haloRing.rotation.x = Math.PI / 2 - 0.18;
    this.haloGroup.add(this.haloRing);

    this.haloGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), this.haloMat);
    this.haloGem.position.set(0, 0.16, 0);
    this.haloGroup.add(this.haloGem);
  }

  _buildAll8ElementalAuras() {
    const geos = getAuraGeos();

    // 1. SUNNY
    const sunnyRig = new THREE.Group();
    const sunGold = new THREE.MeshBasicMaterial({ color: '#FFD54F' });
    const sunPeach = new THREE.MeshBasicMaterial({ color: '#FF8A65' });
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(i % 2 === 0 ? geos.star : geos.ringSmall, i % 3 === 0 ? sunPeach : sunGold);
      sunnyRig.add(m);
      this.orbitItems.push({ rig: 'sunny', mesh: m, angle: (i / 8) * Math.PI * 2, rad: 1.38 + (i % 2) * 0.22, yBase: (i % 4 - 1.5) * 0.42, spd: 1.15 + (i % 3) * 0.25, bob: 0.18 });
    }
    sunnyRig.visible = false;
    this.bodyGroup.add(sunnyRig);
    this.auraRigs.sunny = sunnyRig;

    // 2. JELLY
    const jellyRig = new THREE.Group();
    const innerCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.38, 20, 16),
      new THREE.MeshPhysicalMaterial({ color: '#FFE066', emissive: '#FF9100', emissiveIntensity: 0.55, roughness: 0.12, transparent: true, opacity: 0.92 })
    );
    innerCore.position.y = -0.05;
    jellyRig.add(innerCore);
    this.jellyInnerCore = innerCore;

    const bubInMat = new THREE.MeshBasicMaterial({ color: '#E0FFFC', transparent: true, opacity: 0.82 });
    const bubOutMat = new THREE.MeshPhysicalMaterial({ color: '#8CF8F0', emissive: '#2EE6D6', emissiveIntensity: 0.35, roughness: 0.05, transparent: true, opacity: 0.72, clearcoat: 1.0 });
    for (let i = 0; i < 12; i++) {
      const inside = i < 6;
      const m = new THREE.Mesh(geos.sphere, inside ? bubInMat : bubOutMat);
      m.scale.setScalar(inside ? 0.65 + (i % 3) * 0.25 : 0.9 + (i % 3) * 0.45);
      jellyRig.add(m);
      this.orbitItems.push({
        rig: 'jelly', mesh: m, angle: (i / 6) * Math.PI * 2,
        rad: inside ? 0.48 + (i % 2) * 0.12 : 1.36 + (i % 3) * 0.18,
        yBase: (i % 4 - 1.5) * 0.36, spd: inside ? 0.9 : 1.25, bob: inside ? 0.14 : 0.28,
      });
    }
    jellyRig.visible = false;
    this.bodyGroup.add(jellyRig);
    this.auraRigs.jelly = jellyRig;

    // 3. NEON
    const neonRig = new THREE.Group();
    this.neonCage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.13, 1),
      new THREE.MeshBasicMaterial({ color: '#00F0FF', wireframe: true, transparent: true, opacity: 0.52 })
    );
    neonRig.add(this.neonCage);

    const ringCyan = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.028, 10, 38), new THREE.MeshBasicMaterial({ color: '#00F0FF', transparent: true, opacity: 0.9 }));
    ringCyan.rotation.set(1.1, 0.3, 0);
    neonRig.add(ringCyan);

    const ringMag = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.026, 10, 38), new THREE.MeshBasicMaterial({ color: '#FF2A85', transparent: true, opacity: 0.9 }));
    ringMag.rotation.set(-0.9, -0.5, 0.4);
    neonRig.add(ringMag);
    this.neonRings = [ringCyan, ringMag];

    const cMat = new THREE.MeshBasicMaterial({ color: '#00F0FF' });
    const mMat = new THREE.MeshBasicMaterial({ color: '#FF2A85' });
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(geos.cube, i % 2 === 0 ? cMat : mMat);
      m.scale.setScalar(0.7 + (i % 3) * 0.25);
      neonRig.add(m);
      this.orbitItems.push({ rig: 'neon', mesh: m, angle: (i / 8) * Math.PI * 2, rad: 1.44 + (i % 2) * 0.2, yBase: (i % 4 - 1.5) * 0.42, spd: 2.3 + (i % 3) * 0.3, bob: 0.16 });
    }
    neonRig.visible = false;
    this.bodyGroup.add(neonRig);
    this.auraRigs.neon = neonRig;

    // 4. ANGRY SPARK
    const angryRig = new THREE.Group();
    const angerMark = new THREE.Group();
    angerMark.position.set(0.86, 0.86, 0.54);
    const markMat = new THREE.MeshBasicMaterial({ color: '#FF1744' });
    const barGeo = new THREE.CapsuleGeometry(0.032, 0.16, 6, 8);
    [[0.09, 0.09, -0.75], [-0.09, 0.09, 0.75], [0.09, -0.09, 0.75], [-0.09, -0.09, -0.75]].forEach(([x, y, rz]) => {
      const b = new THREE.Mesh(barGeo, markMat);
      b.position.set(x, y, 0);
      b.rotation.z = rz;
      angerMark.add(b);
    });
    this.angerMark = angerMark;
    angryRig.add(angerMark);

    const spGold = new THREE.MeshBasicMaterial({ color: '#FFD600' });
    const spOrg = new THREE.MeshBasicMaterial({ color: '#FF6D00' });
    this.crownSparks = [];
    [
      [-0.74, 1.04, 0.36, 0.55, 1.15],
      [-0.26, 1.26, 0.30, 0.18, 1.0],
      [0.28, 1.28, 0.26, -0.22, 1.1],
      [-0.98, 0.64, 0.40, 0.92, 0.95],
      [0.68, 1.14, 0.20, -0.65, 1.0],
      [0.02, 1.40, 0.14, 0.0, 0.9],
    ].forEach(([x, y, z, rz, s], idx) => {
      const m = new THREE.Mesh(idx % 2 === 0 ? geos.star : geos.cone, idx % 2 === 0 ? spGold : spOrg);
      m.position.set(x, y, z);
      m.rotation.z = rz;
      m.scale.setScalar(s);
      angryRig.add(m);
      this.crownSparks.push({ mesh: m, base: new THREE.Vector3(x, y, z), phase: idx * 1.15, baseScale: s });
    });
    angryRig.visible = false;
    this.bodyGroup.add(angryRig);
    this.auraRigs.angrySpark = angryRig;

    // 5. CHROME
    const chromeRig = new THREE.Group();
    const mercMat = new THREE.MeshPhysicalMaterial({ color: '#FFFFFF', metalness: 1.0, roughness: 0.04, iridescence: 1.0, clearcoat: 1.0 });
    const glintMat = new THREE.MeshBasicMaterial({ color: '#FFD54F' });
    for (let i = 0; i < 8; i++) {
      const isMerc = i % 2 === 0;
      const m = new THREE.Mesh(isMerc ? geos.sphere : geos.star, isMerc ? mercMat : glintMat);
      m.scale.setScalar(isMerc ? 1.05 + (i % 3) * 0.35 : 0.85);
      chromeRig.add(m);
      this.orbitItems.push({ rig: 'chrome', mesh: m, angle: (i / 8) * Math.PI * 2, rad: 1.40 + (i % 2) * 0.22, yBase: (i % 4 - 1.5) * 0.42, spd: 1.55, bob: 0.20 });
    }
    chromeRig.visible = false;
    this.bodyGroup.add(chromeRig);
    this.auraRigs.chrome = chromeRig;

    // 6. CLAY
    const clayRig = new THREE.Group();
    const draftMat = new THREE.MeshBasicMaterial({ color: '#2A7E8A', transparent: true, opacity: 0.55 });
    const orangeLine = new THREE.LineBasicMaterial({ color: '#E06B26' });
    const tealLine = new THREE.LineBasicMaterial({ color: '#2A7E8A' });
    const eq = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.015, 8, 44), draftMat);
    eq.rotation.x = Math.PI / 2;
    clayRig.add(eq);
    const mer = new THREE.Mesh(new THREE.TorusGeometry(1.10, 0.015, 8, 44), draftMat);
    mer.rotation.y = 0.45;
    clayRig.add(mer);
    for (let i = 0; i < 6; i++) {
      const m = i % 2 === 0
        ? new THREE.LineSegments(geos.wireCube, i % 4 === 0 ? orangeLine : tealLine)
        : new THREE.Mesh(geos.prism, new THREE.MeshStandardMaterial({ color: i % 3 === 0 ? '#E06B26' : '#2A7E8A', roughness: 0.5 }));
      clayRig.add(m);
      this.orbitItems.push({ rig: 'clay', mesh: m, angle: (i / 6) * Math.PI * 2, rad: 1.42 + (i % 2) * 0.18, yBase: (i % 3 - 1) * 0.46, spd: 1.05, bob: 0.16 });
    }
    clayRig.visible = false;
    this.bodyGroup.add(clayRig);
    this.auraRigs.clay = clayRig;

    // 7. OCEAN GLASS
    const oceanRig = new THREE.Group();
    const waveRing = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.025, 10, 40), new THREE.MeshBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.72 }));
    waveRing.rotation.set(Math.PI / 2 - 0.35, 0.25, 0);
    oceanRig.add(waveRing);
    this.oceanWaveRing = waveRing;

    const crystalMat = new THREE.MeshBasicMaterial({ color: '#7CF7FF', transparent: true, opacity: 0.88 });
    const pearlMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.9 });
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(i % 2 === 0 ? geos.prism : geos.sphere, i % 2 === 0 ? crystalMat : pearlMat);
      m.scale.setScalar(i % 2 === 0 ? 0.95 : 0.75);
      oceanRig.add(m);
      this.orbitItems.push({ rig: 'oceanGlass', mesh: m, angle: (i / 8) * Math.PI * 2, rad: 1.38 + (i % 2) * 0.22, yBase: (i % 4 - 1.5) * 0.40, spd: 1.75, bob: 0.26 });
    }
    oceanRig.visible = false;
    this.bodyGroup.add(oceanRig);
    this.auraRigs.oceanGlass = oceanRig;

    // 8. NEBULA (🌈 第8只吉祥物: 幻彩星云双环 + 彩虹星尘!)
    const nebulaRig = new THREE.Group();
    const nebRing = new THREE.Mesh(new THREE.TorusGeometry(1.30, 0.03, 10, 44), new THREE.MeshBasicMaterial({ color: '#FDE047', transparent: true, opacity: 0.85 }));
    nebRing.rotation.set(1.2, 0.4, 0);
    nebulaRig.add(nebRing);
    this.nebulaRing = nebRing;

    const nebColors = ['#FF7AD9', '#A855F7', '#38BDF8', '#34D399', '#FDE047'];
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(i % 2 === 0 ? geos.star : geos.prism, new THREE.MeshBasicMaterial({ color: nebColors[i % nebColors.length] }));
      m.scale.setScalar(0.85 + (i % 3) * 0.25);
      nebulaRig.add(m);
      this.orbitItems.push({ rig: 'nebula', mesh: m, angle: (i / 10) * Math.PI * 2, rad: 1.40 + (i % 2) * 0.24, yBase: (i % 4 - 1.5) * 0.44, spd: 1.9, bob: 0.24 });
    }
    nebulaRig.visible = false;
    this.bodyGroup.add(nebulaRig);
    this.auraRigs.nebula = nebulaRig;

    // Shared ZERO-GC 14-particle elemental fountain pool
    this.emitterContainer = new THREE.Group();
    this.bodyGroup.add(this.emitterContainer);
    this.emitterMatA = new THREE.MeshBasicMaterial({ color: '#FFD600' });
    this.emitterMatB = new THREE.MeshBasicMaterial({ color: '#FF6D00' });
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(i % 2 === 0 ? geos.star : geos.sphere, i % 2 === 0 ? this.emitterMatA : this.emitterMatB);
      m.visible = false;
      this.emitterContainer.add(m);
      this.emitterPool.push({ mesh: m, vel: new THREE.Vector3(), life: 0, maxLife: 0.7 });
    }
  }

  /**
   * 9 Rich Expressive Facial States inside the Glossy Visor!
   * happy | wide | laughArc (^▽^) | wink (◉◡<) | star (★▽★) | angry (>﹏<) | cool (visor bar) | surprised (OoO) | silly (>▽<)
   */
  _buildRichExpressiveFace() {
    this.faceGroup = new THREE.Group();
    this.faceGroup.position.set(0, 0.14, 0.90);
    this.bodyGroup.add(this.faceGroup);

    this.visorMat = new THREE.MeshPhysicalMaterial({ color: '#101B2D', roughness: 0.06, metalness: 0.15, clearcoat: 1.0 });
    const visorPill = new THREE.Mesh(new THREE.CapsuleGeometry(0.29, 0.44, 12, 20), this.visorMat);
    visorPill.rotation.z = Math.PI / 2;
    visorPill.scale.set(1.0, 1.0, 0.30);
    visorPill.position.set(0, 0.04, -0.02);
    this.faceGroup.add(visorPill);

    this.eyeMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });
    this.eyeGlintMat = new THREE.MeshBasicMaterial({ color: '#99FAFF' });
    this.starEyeMat = new THREE.MeshBasicMaterial({ color: '#FFD93D' });
    this.arcEyeMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });

    this.normalEyes = [];
    this.arcEyes = [];
    this.starEyes = [];
    this.chevronEyes = [];
    this.brows = [];

    const arcCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.09, -0.02, 0),
      new THREE.Vector3(0, 0.055, 0.01),
      new THREE.Vector3(0.09, -0.02, 0),
    ]);
    const arcGeo = new THREE.TubeGeometry(arcCurve, 12, 0.024, 8, false);

    [-1, 1].forEach((side) => {
      // (1) Normal glossy oval eye
      const eyePivot = new THREE.Group();
      eyePivot.position.set(side * 0.24, 0.08, 0.075);
      const eyeMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.09, 8, 12), this.eyeMat);
      eyeMesh.scale.set(1.0, 1.0, 0.45);
      eyePivot.add(eyeMesh);
      const glint = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), this.eyeGlintMat);
      glint.position.set(-0.025, 0.045, 0.045);
      eyePivot.add(glint);
      this.faceGroup.add(eyePivot);
      this.normalEyes.push(eyePivot);

      // (2) Happy laughing crescent arc eye (^ ^)
      const arcM = new THREE.Mesh(arcGeo, this.arcEyeMat);
      arcM.position.set(side * 0.24, 0.08, 0.092);
      arcM.visible = false;
      this.faceGroup.add(arcM);
      this.arcEyes.push(arcM);

      // (3) Sparkling 4-point star eye (★ ★)
      const starGrp = new THREE.Group();
      starGrp.position.set(side * 0.24, 0.08, 0.095);
      const sV = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 0), this.starEyeMat);
      sV.scale.set(0.45, 1.25, 0.3);
      const sH = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 0), this.starEyeMat);
      sH.scale.set(1.25, 0.45, 0.3);
      starGrp.add(sV, sH);
      starGrp.visible = false;
      this.faceGroup.add(starGrp);
      this.starEyes.push(starGrp);

      // (4) Playful Chevron Wink / Silly eye (> or <)
      const chevCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.075, 0.065, 0),
        new THREE.Vector3(-side * 0.065, 0.0, 0.01),
        new THREE.Vector3(side * 0.075, -0.065, 0),
      ]);
      const chev = new THREE.Mesh(new THREE.TubeGeometry(chevCurve, 10, 0.024, 8, false), this.arcEyeMat);
      chev.position.set(side * 0.24, 0.08, 0.095);
      chev.visible = false;
      this.faceGroup.add(chev);
      this.chevronEyes.push(chev);

      // (5) Slanted fiery angry brow
      const brow = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.032, 0.17, 6, 8),
        new THREE.MeshBasicMaterial({ color: '#FFD600' })
      );
      brow.position.set(side * 0.24, 0.23, 0.105);
      brow.rotation.z = Math.PI / 2 - side * 0.46;
      brow.visible = false;
      this.faceGroup.add(brow);
      this.brows.push(brow);
    });

    // (6) Sleek Cyber Cool Visor Sunglasses Bar (▬ ▬)
    this.coolBar = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.065, 0.56, 8, 14),
      new THREE.MeshBasicMaterial({ color: '#00F5FF' })
    );
    this.coolBar.rotation.z = Math.PI / 2;
    this.coolBar.scale.set(1.0, 1.0, 0.3);
    this.coolBar.position.set(0, 0.08, 0.095);
    this.coolBar.visible = false;
    this.faceGroup.add(this.coolBar);

    // Blush cheeks
    const cheekMat = new THREE.MeshBasicMaterial({ color: '#FF758F', transparent: true, opacity: 0.76 });
    this.cheeks = [-1, 1].map((side) => {
      const ch = new THREE.Mesh(new THREE.CircleGeometry(0.078, 14), cheekMat);
      ch.position.set(side * 0.40, -0.05, 0.084);
      ch.scale.set(1.2, 0.78, 1);
      this.faceGroup.add(ch);
      return ch;
    });

    // 4 Expressive Mouths: happy smile, wide open laugh, angry grit, surprised "O"
    this.mouths = {};
    const smileCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.11, 0.02, 0),
      new THREE.Vector3(0, -0.048, 0.01),
      new THREE.Vector3(0.11, 0.02, 0),
    ]);
    const smileMesh = new THREE.Mesh(new THREE.TubeGeometry(smileCurve, 12, 0.022, 8, false), new THREE.MeshBasicMaterial({ color: '#FFFFFF' }));
    smileMesh.position.set(0, -0.10, 0.088);
    this.faceGroup.add(smileMesh);
    this.mouths.happy = smileMesh;

    const wideMouth = new THREE.Mesh(new THREE.CircleGeometry(0.115, 16, Math.PI, Math.PI), new THREE.MeshBasicMaterial({ color: '#FF8FA3', side: THREE.DoubleSide }));
    wideMouth.position.set(0, -0.072, 0.09);
    wideMouth.scale.set(1.28, 1.12, 1);
    wideMouth.visible = false;
    this.faceGroup.add(wideMouth);
    this.mouths.wide = wideMouth;

    const angryCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.12, -0.03, 0),
      new THREE.Vector3(-0.04, 0.03, 0.01),
      new THREE.Vector3(0.04, -0.02, 0.01),
      new THREE.Vector3(0.12, 0.03, 0),
    ]);
    const angryMouth = new THREE.Mesh(new THREE.TubeGeometry(angryCurve, 12, 0.024, 8, false), new THREE.MeshBasicMaterial({ color: '#FFD600' }));
    angryMouth.position.set(0, -0.12, 0.09);
    angryMouth.visible = false;
    this.faceGroup.add(angryMouth);
    this.mouths.angry = angryMouth;

    const oMouth = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.022, 8, 18), new THREE.MeshBasicMaterial({ color: '#FFFFFF' }));
    oMouth.position.set(0, -0.105, 0.092);
    oMouth.visible = false;
    this.faceGroup.add(oMouth);
    this.mouths.surprised = oMouth;
  }

  _buildFloatingLimbs() {
    this.handMat = new THREE.MeshPhysicalMaterial({ color: '#FF8A3D', roughness: 0.22, metalness: 0.18, clearcoat: 0.88 });
    this.footMat = new THREE.MeshPhysicalMaterial({ color: '#2A7E8A', roughness: 0.28, metalness: 0.12, clearcoat: 0.72 });
    this.cuffMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });

    const buildMittenHand = (side) => {
      const handGroup = new THREE.Group();
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.032, 8, 18), this.cuffMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.y = -0.14;
      handGroup.add(cuff);

      const palm = new THREE.Mesh(new THREE.SphereGeometry(0.225, 16, 14), this.handMat);
      palm.scale.set(1.04, 1.08, 0.78);
      palm.castShadow = true;
      handGroup.add(palm);

      const fingers = [];
      const specs = [
        { x: -side * 0.19, y: 0.02, z: 0.05, rz: side * 0.65, len: 0.13, r: 0.058, isThumb: true },
        { x: -side * 0.095, y: 0.19, z: 0.02, rz: side * 0.18, len: 0.15, r: 0.055 },
        { x: 0.0, y: 0.22, z: 0.02, rz: 0.0, len: 0.17, r: 0.056 },
        { x: side * 0.105, y: 0.18, z: 0.01, rz: -side * 0.22, len: 0.14, r: 0.053 },
      ];
      specs.forEach((s) => {
        const fp = new THREE.Group();
        fp.position.set(s.x, s.y, s.z);
        fp.rotation.z = s.rz;
        const fm = new THREE.Mesh(new THREE.CapsuleGeometry(s.r, s.len, 6, 8), this.handMat);
        fm.position.y = s.len * 0.5;
        fp.add(fm);
        handGroup.add(fp);
        fingers.push({ pivot: fp, baseZ: s.rz, isThumb: !!s.isThumb, side });
      });

      this.bodyGroup.add(handGroup);
      return { group: handGroup, palm, fingers };
    };

    this.leftHand = buildMittenHand(-1);
    this.rightHand = buildMittenHand(1);

    const buildFoot = () => {
      const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.165, 0.21, 8, 12), this.footMat);
      f.rotation.x = Math.PI / 2;
      f.scale.set(1.0, 1.0, 0.72);
      f.castShadow = true;
      this.bodyGroup.add(f);
      return f;
    };
    this.leftFoot = buildFoot();
    this.rightFoot = buildFoot();
  }

  setMaterial(mode, silent = false) {
    const p = MATERIAL_PRESETS[mode] || MATERIAL_PRESETS.sunny;
    this.materialMode = mode;
    this.coreMesh.material = this.sharedMats[mode] || this.sharedMats.sunny;

    this.handMat.color.set(p.handColor);
    this.handMat.metalness = mode === 'chrome' ? 0.92 : mode === 'neon' ? 0.55 : 0.14;
    this.handMat.roughness = mode === 'clay' ? 0.76 : mode === 'jelly' ? 0.06 : 0.20;
    this.handMat.emissive.set(mode === 'neon' ? '#00B8D4' : mode === 'angrySpark' ? '#FF5722' : mode === 'nebula' ? '#A855F7' : '#000000');
    this.handMat.emissiveIntensity = mode === 'neon' ? 0.5 : mode === 'angrySpark' || mode === 'nebula' ? 0.32 : 0;

    this.footMat.color.set(p.footColor);
    this.haloMat.color.set(p.haloColor);
    this.haloMat.emissive.set(p.haloColor);
    this.haloMat.emissiveIntensity = mode === 'neon' || mode === 'angrySpark' || mode === 'nebula' ? 0.88 : 0.42;

    Object.keys(this.auraRigs).forEach((k) => {
      this.auraRigs[k].visible = k === mode;
    });

    const emitterPalettes = {
      sunny: ['#FFD54F', '#FF8A65'],
      jelly: ['#8CF8F0', '#FFE066'],
      neon: ['#00F0FF', '#FF2A85'],
      angrySpark: ['#FFD600', '#FF5722'],
      chrome: ['#FFFFFF', '#FFD54F'],
      clay: ['#2A7E8A', '#E06B26'],
      oceanGlass: ['#7CF7FF', '#38BDF8'],
      nebula: ['#FF7AD9', '#FDE047'],
    }[mode] || ['#FFD54F', '#FF8A65'];
    this.emitterMatA.color.set(emitterPalettes[0]);
    this.emitterMatB.color.set(emitterPalettes[1]);

    this.wobbleStiffness = p.wobbleStiffness;
    this.wobbleDamp = p.wobbleDamp;
    this._applyFace(this.targetState?.face || 'happy');

    if (!silent) this.triggerWobble(mode === 'jelly' ? 2.6 : 1.5);
  }

  _applyFace(faceMode) {
    const f = faceMode || 'happy';
    const isAngry = f === 'angry';
    const isArc = f === 'laughArc';
    const isStar = f === 'star';
    const isWink = f === 'wink';
    const isCool = f === 'cool';
    const isSilly = f === 'silly';
    const isSurprised = f === 'surprised';

    // Hide all eye types first
    this.normalEyes.forEach((e) => { e.visible = false; e.scale.set(1, 1, 1); });
    this.arcEyes.forEach((e) => (e.visible = false));
    this.starEyes.forEach((e) => (e.visible = false));
    this.chevronEyes.forEach((e) => (e.visible = false));
    this.brows.forEach((b) => (b.visible = false));
    this.coolBar.visible = false;

    if (isCool) {
      this.coolBar.visible = true;
    } else if (isStar) {
      this.starEyes.forEach((e) => (e.visible = true));
    } else if (isArc) {
      this.arcEyes.forEach((e) => (e.visible = true));
    } else if (isSilly) {
      this.chevronEyes.forEach((e) => (e.visible = true));
    } else if (isWink) {
      this.normalEyes[0].visible = true;
      this.chevronEyes[1].visible = true;
      this.eyeMat.color.set('#FFFFFF');
    } else if (isAngry) {
      this.normalEyes.forEach((e) => (e.visible = true));
      this.brows.forEach((b) => (b.visible = true));
      this.eyeMat.color.set('#FFE600');
    } else if (isSurprised) {
      this.normalEyes.forEach((e) => { e.visible = true; e.scale.set(1.22, 1.25, 1); });
      this.eyeMat.color.set('#FFFFFF');
    } else {
      // happy / wide
      this.normalEyes.forEach((e) => (e.visible = true));
      this.eyeMat.color.set(this.materialMode === 'neon' ? '#00F5FF' : '#FFFFFF');
    }

    this.cheeks.forEach((c) => (c.visible = !isAngry && !isCool));

    // Mouth morphing
    this.mouths.happy.visible = f === 'happy' || f === 'wink' || f === 'cool';
    this.mouths.wide.visible = f === 'wide' || f === 'laughArc' || f === 'star' || f === 'silly';
    this.mouths.angry.visible = isAngry;
    this.mouths.surprised.visible = isSurprised;
  }

  /**
   * Triggers this Orb's UNIQUE Material-Matched Entrance Animation!
   */
  triggerMaterialEntrance() {
    const p = MATERIAL_PRESETS[this.materialMode] || MATERIAL_PRESETS.sunny;
    this.entranceAnim = { active: true, progress: 0, type: p.entrance };
    this._applyFace('surprised');
  }

  /**
   * Assigns this Orb to a stage slot + optional multi-beat speaking routine!
   */
  assignStageSlot(slot, { instant = false, useMaterialEntrance = false } = {}) {
    this.activeOnStage = true;
    this.root.visible = true;
    this.relayAnim = null;

    const tpl = LIMB_TEMPLATES[slot.pose] || LIMB_TEMPLATES.wave;
    this.storyState = {
      pos: [...slot.pos],
      rot: [...(slot.rot || [0, 0, 0])],
      scale: slot.scale ?? 0.85,
      ...JSON.parse(JSON.stringify(tpl)),
    };
    if (slot.face) this.storyState.face = slot.face;

    // Live speaking routine: array of { pose, face?, rotOffset?, microSpin? } cycling every ~3.6s!
    this.routine = slot.routine || [
      { pose: slot.pose, face: slot.face },
      { pose: slot.altPose || 'thinkNod', face: 'wink', rotOffset: [0, 0.14, 0.06] },
      { pose: slot.altPose2 || 'cheerBoth', face: 'laughArc', microSpin: true },
    ];
    this.routineIdx = 0;
    this.routineTimer = 3.0 + (this.castIndex % 2) * 0.45;
    this.spinAngle = 0;
    this.targetSpinAngle = 0;

    this._applyStageModeTarget(instant);

    if (!instant && useMaterialEntrance) {
      this.triggerMaterialEntrance();
    }
  }

  /**
   * Starts a 4-Orb / 2×2 Baton-Pass Relay swoop (outgoing Orbs fly to center, high-five, then exit!)
   */
  startRelayExit(meetPos, exitPos) {
    this.activeOnStage = true;
    this.root.visible = true;
    this.routine = null;
    this.relayAnim = {
      phase: 'out',
      t: 0,
      dur: 0.95,
      startPos: new THREE.Vector3(...this.currentState.pos),
      meetPos: new THREE.Vector3(...meetPos),
      exitPos: new THREE.Vector3(...exitPos),
    };
    this._applyFace('laughArc');
    this.triggerWobble(1.8);
  }

  startRelayEnter(spawnPos, meetPos, finalSlot) {
    this.assignStageSlot(finalSlot, { instant: false, useMaterialEntrance: false });
    this.currentState.pos = [...spawnPos];
    this.relayAnim = {
      phase: 'in',
      t: 0,
      dur: 1.05,
      startPos: new THREE.Vector3(...spawnPos),
      meetPos: new THREE.Vector3(...meetPos),
      finalPos: new THREE.Vector3(...finalSlot.pos),
    };
    this._applyFace('star');
  }

  hideOffStage(instant = false) {
    this.activeOnStage = false;
    this.relayAnim = null;
    this.routine = null;
    this.storyState.pos = [this.currentState.pos[0], -8.8, this.currentState.pos[2]];
    this.targetState.pos = [...this.storyState.pos];
    if (instant) {
      this.currentState.pos = [...this.storyState.pos];
      this.root.visible = false;
    }
  }

  setStageMode(modeId) {
    const prevMode = this.stageMode;
    this.stageMode = modeId;
    if (prevMode === 'showcaseSpin' && modeId !== 'showcaseSpin') {
      // Smoothly settle to nearest upright 360° angle ONCE (no runaway loop!)
      this.targetSpinAngle = Math.round(this.spinAngle / (Math.PI * 2)) * Math.PI * 2;
    }
    if (!this.activeOnStage) return;
    this._applyStageModeTarget(false);
    this.triggerWobble(modeId === 'overdrive' ? 2.4 : 1.7);
  }

  _applyStageModeTarget(instant = false) {
    if (this.stageMode === 'heroFreeze') {
      const heroPose = HERO_FREEZE_BY_MATERIAL[this.materialMode] || 'victoryFlex';
      const tpl = LIMB_TEMPLATES[heroPose];
      this.targetState = { ...JSON.parse(JSON.stringify(this.storyState)), ...JSON.parse(JSON.stringify(tpl)) };
    } else if (this.stageMode === 'waveDance') {
      this.targetState = { ...JSON.parse(JSON.stringify(this.storyState)), ...JSON.parse(JSON.stringify(LIMB_TEMPLATES.cheerBoth)) };
    } else if (this.stageMode === 'overdrive') {
      this.targetState = { ...JSON.parse(JSON.stringify(this.storyState)), ...JSON.parse(JSON.stringify(LIMB_TEMPLATES.victoryFlex)) };
    } else {
      this.targetState = JSON.parse(JSON.stringify(this.storyState));
    }

    if (instant) {
      this.currentState = JSON.parse(JSON.stringify(this.targetState));
    }
    this._applyFace(this.targetState.face || 'happy');
  }

  _advanceLiveRoutine() {
    if (!this.routine || this.routine.length <= 1 || this.stageMode !== 'story' || this.relayAnim) return;
    this.routineIdx = (this.routineIdx + 1) % this.routine.length;
    const step = this.routine[this.routineIdx];
    const tpl = LIMB_TEMPLATES[step.pose] || LIMB_TEMPLATES.wave;

    this.targetState = {
      ...JSON.parse(JSON.stringify(this.storyState)),
      ...JSON.parse(JSON.stringify(tpl)),
    };
    if (step.rotOffset) {
      this.targetState.rot = [
        this.storyState.rot[0] + step.rotOffset[0],
        this.storyState.rot[1] + step.rotOffset[1],
        this.storyState.rot[2] + step.rotOffset[2],
      ];
    }
    const nextFace = step.face || tpl.face || 'happy';
    this.targetState.face = nextFace;
    this._applyFace(nextFace);
    this.triggerWobble(this.materialMode === 'jelly' ? 1.85 : 1.25);
    if (step.microSpin) {
      // Exact single 360° stylish twirl (strictly bounded, NEVER infinite loop!)
      this.targetSpinAngle += Math.PI * 2;
    }
    if (this.onRoutinePoseChange) {
      this.onRoutinePoseChange(step.pose, this);
    }
  }

  triggerWobble(impulse = 1.5) {
    this.wobbleVel += impulse * 4.8;
  }

  triggerAcrobatics(mode = 'flip') {
    this.acrobatics = { active: true, progress: 0, mode };
    this.triggerWobble(1.9);
  }

  _emitElementalParticle() {
    for (let i = 0; i < this.emitterPool.length; i++) {
      const p = this.emitterPool[i];
      if (p.life <= 0) {
        const ang = Math.random() * Math.PI * 2;
        const rad = 0.72 + Math.random() * 0.45;
        const isRising = this.materialMode === 'jelly' || this.materialMode === 'oceanGlass' || this.materialMode === 'sunny' || this.materialMode === 'nebula';
        p.mesh.position.set(Math.cos(ang) * rad, isRising ? -0.45 + Math.random() * 0.6 : 0.65 + Math.random() * 0.35, Math.sin(ang) * rad * 0.6);
        p.mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
        p.vel.set(
          Math.cos(ang) * (isRising ? 0.65 : 1.7 + Math.random() * 1.4),
          isRising ? 1.5 + Math.random() * 1.4 : 2.2 + Math.random() * 1.9,
          Math.sin(ang) * 0.8
        );
        p.maxLife = 0.58 + Math.random() * 0.32;
        p.life = p.maxLife;
        p.mesh.scale.setScalar(0.85 + Math.random() * 0.45);
        p.mesh.visible = true;
        return;
      }
    }
  }

  update(dt, elapsed, pointer = { x: 0, y: 0 }) {
    if (!this.activeOnStage && !this.relayAnim && this.currentState.pos[1] < -7.8) {
      this.root.visible = false;
      return;
    }

    // 1. Live Multi-Beat Speaking Routine Timer (keeps every Orb continuously expressive while talking!)
    if (this.activeOnStage && this.stageMode === 'story' && !this.relayAnim && !this.entranceAnim.active) {
      this.routineTimer -= dt;
      if (this.routineTimer <= 0) {
        this.routineTimer = 3.5 + (this.castIndex % 3) * 0.4;
        this._advanceLiveRoutine();
      }
    }

    const rate = Math.min(1, dt * 8.4);
    const cp = this.currentState;
    const tp = this.targetState;

    const lerp3 = (a, b) => {
      for (let i = 0; i < 3; i++) a[i] += (b[i] - a[i]) * rate;
    };

    // 2. Baton-Pass Relay Flight Curve (4-Orb Tag-Team Handoff!)
    let relayRotY = 0;
    if (this.relayAnim) {
      const r = this.relayAnim;
      r.t = Math.min(1, r.t + dt / r.dur);
      const u = r.t;

      if (r.phase === 'out') {
        // 0..0.48: swoop to center high-five meetPos; 0.48..1.0: rocket out off-screen!
        if (u < 0.48) {
          const k = 1 - Math.pow(1 - u / 0.48, 2.2);
          cp.pos[0] = THREE.MathUtils.lerp(r.startPos.x, r.meetPos.x, k);
          cp.pos[1] = THREE.MathUtils.lerp(r.startPos.y, r.meetPos.y, k) + Math.sin(k * Math.PI) * 0.65;
          cp.pos[2] = THREE.MathUtils.lerp(r.startPos.z, r.meetPos.z, k);
        } else {
          const k = (u - 0.48) / 0.52;
          const ease = k * k;
          cp.pos[0] = THREE.MathUtils.lerp(r.meetPos.x, r.exitPos.x, ease);
          cp.pos[1] = THREE.MathUtils.lerp(r.meetPos.y, r.exitPos.y, ease) + Math.sin(k * Math.PI) * 0.9;
          cp.pos[2] = THREE.MathUtils.lerp(r.meetPos.z, r.exitPos.z, ease);
          relayRotY = k * Math.PI * 2.5;
        }
        if (r.t >= 1) {
          this.relayAnim = null;
          this.hideOffStage(true);
          return;
        }
      } else {
        // Incoming relay Orb: 0..0.46 fly into center high-five meetPos; 0.46..1.0 snap into hero spot!
        if (u < 0.46) {
          const k = 1 - Math.pow(1 - u / 0.46, 2.2);
          cp.pos[0] = THREE.MathUtils.lerp(r.startPos.x, r.meetPos.x, k);
          cp.pos[1] = THREE.MathUtils.lerp(r.startPos.y, r.meetPos.y, k) + Math.sin(k * Math.PI) * 0.7;
          cp.pos[2] = THREE.MathUtils.lerp(r.startPos.z, r.meetPos.z, k);
        } else {
          const k = 1 - Math.pow(1 - (u - 0.46) / 0.54, 2.8);
          cp.pos[0] = THREE.MathUtils.lerp(r.meetPos.x, r.finalPos.x, k);
          cp.pos[1] = THREE.MathUtils.lerp(r.meetPos.y, r.finalPos.y, k) + Math.sin(k * Math.PI) * 0.65;
          cp.pos[2] = THREE.MathUtils.lerp(r.meetPos.z, r.finalPos.z, k);
          relayRotY = (1 - k) * Math.PI * 2;
        }
        if (r.t >= 1) {
          this.relayAnim = null;
          this.triggerWobble(this.materialMode === 'jelly' ? 2.8 : 1.7);
          this._applyFace(this.targetState.face || 'happy');
        }
      }
    } else {
      lerp3(cp.pos, tp.pos);
    }

    lerp3(cp.rot, tp.rot);
    lerp3(cp.lHand, tp.lHand);
    lerp3(cp.lHandRot, tp.lHandRot);
    lerp3(cp.rHand, tp.rHand);
    lerp3(cp.rHandRot, tp.rHandRot);
    lerp3(cp.lFoot, tp.lFoot);
    lerp3(cp.rFoot, tp.rFoot);
    cp.scale += (tp.scale - cp.scale) * rate;
    cp.fistL += (tp.fistL - cp.fistL) * rate;
    cp.fistR += (tp.fistR - cp.fistR) * rate;

    // 3. Bespoke 8-Material Entrance Animation Modifiers!
    let entX = 0, entY = 0, entZ = 0, entRotX = 0, entRotY = 0, entRotZ = 0;
    let entScaleX = 1, entScaleY = 1, entScaleZ = 1;

    if (this.entranceAnim.active) {
      this.entranceAnim.progress += dt * 1.45;
      const p = Math.min(1, this.entranceAnim.progress);
      const t = this.entranceAnim.type;

      if (t === 'jellyBoing') {
        // High drop -> pancake squish -> juicy triple elastic bounce!
        if (p < 0.38) {
          const k = p / 0.38;
          entY = (1 - k * k) * 4.2;
          entScaleY = 1 + k * 0.35;
          entScaleX = entScaleZ = 1 - k * 0.2;
        } else {
          const k = (p - 0.38) / 0.62;
          const boing = Math.sin(k * Math.PI * 3.5) * Math.exp(-k * 3.4);
          entScaleY = 1 - boing * 0.45;
          entScaleX = entScaleZ = 1 + boing * 0.35;
          entY = Math.max(0, -boing) * 0.85;
        }
      } else if (t === 'neonGlitch') {
        // Cyber laser-beam vertical stretch + glitch horizontal jitter!
        const ease = 1 - Math.pow(1 - p, 3.2);
        entScaleX = entScaleZ = Math.max(0.08, ease);
        entScaleY = 2.4 - ease * 1.4;
        entX = p < 0.72 ? (Math.sin(p * 85) * (1 - p) * 0.55) : 0;
        entRotY = (1 - ease) * Math.PI * 2;
      } else if (t === 'sparkMeteor') {
        // Fiery diagonal meteor slam from upper-left with fiery recoil!
        const k = Math.min(1, p / 0.52);
        const rem = 1 - k * k;
        entX = -rem * 3.6;
        entY = rem * 4.2;
        entZ = -rem * 2.5;
        entRotZ = rem * 1.4;
        if (p >= 0.52) {
          const b = Math.sin(((p - 0.52) / 0.48) * Math.PI * 2) * (1 - p);
          entScaleY = 1 - b * 0.35;
          entScaleX = entScaleZ = 1 + b * 0.28;
        }
      } else if (t === 'chromeLiquid') {
        // Rises smoothly from a flat liquid-mercury pool!
        const ease = 1 - Math.pow(1 - p, 3.0);
        entScaleY = 0.08 + ease * 0.92;
        entScaleX = entScaleZ = 1.45 - ease * 0.45;
        entY = -(1 - ease) * 0.95;
        entRotY = (1 - ease) * Math.PI * 1.5;
      } else if (t === 'clayAssemble') {
        // Precision stepped 90-degree architectural calibration descent!
        const ease = 1 - Math.pow(1 - p, 2.8);
        entY = (1 - ease) * 2.4;
        entRotY = Math.round((1 - ease) * 4) * (Math.PI / 2) * (1 - p * 0.6);
        entScaleX = entScaleY = entScaleZ = 0.45 + ease * 0.55;
      } else if (t === 'sunnyFlip') {
        // Joyful trampoline front-somersault from below!
        const ease = 1 - Math.pow(1 - p, 2.6);
        entY = Math.sin(p * Math.PI) * 2.2 - (1 - ease) * 2.2;
        entRotX = (1 - ease) * Math.PI * 2;
      } else if (t === 'oceanSpiral') {
        // Graceful rising coastal tidal vortex spiral!
        const ease = 1 - Math.pow(1 - p, 2.8);
        const rad = (1 - ease) * 2.2;
        const ang = p * Math.PI * 2.5;
        entX = Math.cos(ang) * rad;
        entZ = Math.sin(ang) * rad;
        entY = -(1 - ease) * 2.0;
        entRotY = (1 - ease) * Math.PI * 2;
      } else {
        // nebulaWarp: rainbow prism starburst pop!
        const ease = 1 - Math.pow(1 - p, 3.2);
        const overshoot = 1 + Math.sin(p * Math.PI) * 0.35;
        entScaleX = entScaleY = entScaleZ = Math.max(0.05, ease * overshoot);
        entRotY = (1 - ease) * Math.PI * 3;
      }

      if (p >= 1) {
        this.entranceAnim.active = false;
        this.triggerWobble(this.materialMode === 'jelly' ? 2.5 : 1.4);
        this._applyFace(this.targetState.face || 'happy');
      }
    }

    // 4. Acrobatics + Stage Mode Modifiers
    let extraY = 0, extraZ = 0, extraRotX = 0, extraRotY = 0, extraRotZ = 0;

    if (this.acrobatics.active) {
      this.acrobatics.progress += dt * 2.05;
      const p = Math.min(1, this.acrobatics.progress);
      const arc = Math.sin(p * Math.PI);
      if (this.acrobatics.mode === 'flip') { extraY = arc * 2.0; extraRotY = p * Math.PI * 2; extraRotX = arc * 0.6; }
      else if (this.acrobatics.mode === 'spin') { extraRotY = p * Math.PI * 2; extraY = arc * 0.85; }
      else if (this.acrobatics.mode === 'dive') { extraY = arc * 1.1; extraZ = arc * 2.0; extraRotX = arc * 0.5; }
      else if (this.acrobatics.mode === 'slam') { extraY = arc * 1.4; extraZ = arc * 1.6; extraRotZ = arc * 0.32; }
      if (p >= 1) { this.acrobatics.active = false; this.triggerWobble(1.6); }
    }

    const phase = this.castIndex * 0.72;
    if (this.stageMode === 'showcaseSpin') {
      this.spinAngle += dt * (1.85 + (this.castIndex % 2) * 0.35);
      this.targetSpinAngle = this.spinAngle;
      extraY += Math.abs(Math.sin(elapsed * 3.8 + phase)) * 0.34;
    } else {
      // Smoothly ease toward exact targetSpinAngle (stops cleanly after 1 full 360° turn!)
      this.spinAngle += (this.targetSpinAngle - this.spinAngle) * Math.min(1, dt * 6.5);
    }

    if (this.stageMode === 'waveDance') {
      const wave = Math.max(0, Math.sin(elapsed * 4.8 - this.castIndex * 0.60));
      extraY += Math.pow(wave, 2.0) * 0.82;
      extraRotZ += Math.sin(elapsed * 4.8 - this.castIndex * 0.60) * 0.18;
    } else if (this.stageMode === 'overdrive') {
      extraY += Math.abs(Math.sin(elapsed * 7.5 + phase)) * 0.32;
      extraRotZ += Math.sin(elapsed * 11 + phase) * 0.09;
    }

    if (tp.tiltNod) {
      extraRotX += Math.sin(elapsed * 4.5 + phase) * 0.14;
    }

    // Spring-damper jelly wobble
    const acc = -this.wobbleStiffness * this.wobblePos - this.wobbleDamp * this.wobbleVel;
    this.wobbleVel += acc * dt;
    this.wobblePos += this.wobbleVel * dt;
    const wClamp = THREE.MathUtils.clamp(this.wobblePos, -0.34, 0.40);

    const breathe = Math.sin(elapsed * 2.8 + phase) * 0.022;
    const hoverY = Math.sin(elapsed * 3.0 + phase) * (tp.hoverAmp || 0.12);
    const shiverX = (tp.shiver || this.materialMode === 'angrySpark' || this.stageMode === 'overdrive')
      ? Math.sin(elapsed * 40 + phase) * 0.032 : 0;

    this.root.position.set(
      cp.pos[0] + shiverX + entX,
      cp.pos[1] + hoverY + extraY + entY,
      cp.pos[2] + extraZ + entZ
    );
    this.root.rotation.set(
      cp.rot[0] + extraRotX + entRotX - pointer.y * 0.06,
      cp.rot[1] + extraRotY + entRotY + relayRotY + pointer.x * 0.15 + this.spinAngle,
      cp.rot[2] + extraRotZ + entRotZ
    );

    const sy = cp.scale * (1.0 + wClamp + breathe) * entScaleY;
    const sxz = cp.scale * (1.0 / Math.sqrt(Math.max(0.65, 1.0 + wClamp)) - breathe * 0.35);
    this.bodyGroup.scale.set(sxz * entScaleX, sy, sxz * entScaleZ);

    // Halo motion
    this.haloRing.rotation.z = elapsed * (this.materialMode === 'neon' || this.stageMode === 'overdrive' ? 3.6 : 1.25);
    this.haloGem.position.y = 0.16 + Math.sin(elapsed * 4.5 + phase) * 0.06;
    this.haloGem.rotation.y = elapsed * 2.5;

    // Hands & Feet
    const waveR = tp.waveR ? Math.sin(elapsed * 10.0 + phase) * 0.32 : Math.sin(elapsed * 2.4 + phase) * 0.04;
    const waveL = tp.waveL ? Math.cos(elapsed * 10.0 + phase) * 0.32 : Math.sin(elapsed * 2.4 + phase + 1) * 0.04;
    const fistShake = tp.shiver ? Math.sin(elapsed * 28 + phase) * 0.06 : 0;

    this.leftHand.group.position.set(cp.lHand[0], cp.lHand[1] + waveL * 0.32 + fistShake, cp.lHand[2]);
    this.leftHand.group.rotation.set(cp.lHandRot[0], cp.lHandRot[1], cp.lHandRot[2] + waveL);
    this.leftHand.group.scale.setScalar(1.0 + cp.fistL * 0.24);

    this.rightHand.group.position.set(cp.rHand[0], cp.rHand[1] + waveR * 0.32 - fistShake, cp.rHand[2]);
    this.rightHand.group.rotation.set(cp.rHandRot[0], cp.rHandRot[1], cp.rHandRot[2] + waveR);
    this.rightHand.group.scale.setScalar(1.0 + cp.fistR * 0.28);

    const curlHand = (handObj, curl) => {
      handObj.fingers.forEach((f) => {
        if (f.isThumb) {
          f.pivot.rotation.z = f.baseZ - f.side * curl * 0.9;
          f.pivot.rotation.x = curl * 0.9;
        } else {
          f.pivot.rotation.x = curl * 1.95;
          f.pivot.rotation.z = f.baseZ * (1 - curl * 0.8);
        }
      });
    };
    curlHand(this.leftHand, cp.fistL);
    curlHand(this.rightHand, cp.fistR);

    const footKick = Math.sin(elapsed * 6.5 + phase) * (tp.hoverAmp > 0.15 ? 0.13 : 0.03);
    this.leftFoot.position.set(cp.lFoot[0], cp.lFoot[1] + footKick, cp.lFoot[2]);
    this.rightFoot.position.set(cp.rFoot[0], cp.rFoot[1] - footKick, cp.rFoot[2]);

    // Natural eye blinking on visible normal eyes + star twinkle!
    this.blinkTimer -= dt;
    if (this.blinkTimer <= 0) {
      this.blinkProg += dt * 12;
      const blinkScale = 1 - Math.sin(Math.min(1, this.blinkProg) * Math.PI) * 0.88;
      this.normalEyes.forEach((e) => { if (e.visible) e.scale.y = blinkScale; });
      if (this.blinkProg >= 1) {
        this.blinkProg = 0;
        this.blinkTimer = 2.0 + Math.random() * 2.6;
      }
    } else {
      this.normalEyes.forEach((e) => { if (e.visible) e.scale.y = tp.face === 'surprised' ? 1.25 : 1; });
    }
    this.starEyes.forEach((s) => { if (s.visible) s.rotation.z = elapsed * 2.6; });

    // ==================== 60FPS ELEMENTAL AURA UPDATE ====================
    const speedMul = this.stageMode === 'overdrive' ? 2.1 : 1.0;

    for (let i = 0; i < this.orbitItems.length; i++) {
      const it = this.orbitItems[i];
      if (it.rig !== this.materialMode) continue;
      const a = it.angle + elapsed * it.spd * speedMul;
      it.mesh.position.set(Math.cos(a) * it.rad, it.yBase + Math.sin(elapsed * 2.6 + it.angle) * it.bob, Math.sin(a) * it.rad);
      it.mesh.rotation.x = elapsed * 1.8 * speedMul;
      it.mesh.rotation.y = elapsed * 2.2 * speedMul;
    }

    if (this.materialMode === 'jelly') {
      this.jellyInnerCore.scale.setScalar(1 + Math.sin(elapsed * 4.2) * 0.08 + wClamp * 0.5);
    } else if (this.materialMode === 'neon') {
      this.neonCage.rotation.y = elapsed * 0.9 * speedMul;
      this.neonCage.rotation.x = Math.sin(elapsed * 0.6) * 0.35;
      this.neonRings[0].rotation.z = elapsed * 2.2 * speedMul;
      this.neonRings[1].rotation.z = -elapsed * 1.9 * speedMul;
    } else if (this.materialMode === 'angrySpark') {
      this.angerMark.scale.setScalar(1.0 + Math.sin(elapsed * 14) * 0.22);
      this.angerMark.rotation.z = Math.sin(elapsed * 10) * 0.12;
      for (let i = 0; i < this.crownSparks.length; i++) {
        const sp = this.crownSparks[i];
        const hop = Math.abs(Math.sin(elapsed * 7.2 * speedMul + sp.phase));
        sp.mesh.position.set(sp.base.x * (1 + hop * 0.18), sp.base.y + hop * 0.26, sp.base.z);
        sp.mesh.rotation.y = elapsed * 4.2 + sp.phase;
        sp.mesh.scale.setScalar(sp.baseScale * (0.78 + hop * 0.48));
      }
    } else if (this.materialMode === 'oceanGlass') {
      this.oceanWaveRing.rotation.z = elapsed * 1.8 * speedMul;
    } else if (this.materialMode === 'nebula') {
      this.nebulaRing.rotation.z = elapsed * 2.4 * speedMul;
    }

    const emitRate = this.stageMode === 'overdrive' ? 0.055 : (this.materialMode === 'angrySpark' ? 0.085 : 0.14);
    this.emitterAcc += dt;
    if (this.emitterAcc > emitRate) {
      this.emitterAcc = 0;
      this._emitElementalParticle();
    }
    const grav = (this.materialMode === 'jelly' || this.materialMode === 'oceanGlass' || this.materialMode === 'sunny' || this.materialMode === 'nebula') ? -0.4 : 4.2;
    for (let i = 0; i < this.emitterPool.length; i++) {
      const p = this.emitterPool[i];
      if (p.life > 0) {
        p.life -= dt;
        if (p.life <= 0) {
          p.mesh.visible = false;
        } else {
          p.vel.y -= dt * grav;
          p.mesh.position.addScaledVector(p.vel, dt);
          p.mesh.rotation.z += dt * 6.5;
          p.mesh.scale.setScalar(Math.max(0.05, p.life / p.maxLife));
        }
      }
    }
  }
}

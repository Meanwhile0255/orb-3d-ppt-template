import * as THREE from 'three';

/**
 * Procedural Studio Textures & Custom Softbox PMREM Environment
 * Generated ONCE at startup (zero runtime GC, zero network, instant luxury Octane/Cycles look!)
 */

let cached = null;

function makeSunriseGradientTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0.0, '#FFF199');
  g.addColorStop(0.32, '#FFD54F');
  g.addColorStop(0.68, '#FFB74D');
  g.addColorStop(1.0, '#FF8A65');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCyberCircuitTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#070E1F';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle glowing hex / circuit grid
  ctx.strokeStyle = '#00F0FF';
  ctx.lineWidth = 2;
  for (let y = 32; y < 512; y += 48) {
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  for (let x = 24; x < 512; x += 64) {
    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = x % 128 === 24 ? '#00F0FF' : '#FF2A85';
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 180);
    ctx.lineTo(x + 24, 210);
    ctx.lineTo(x + 24, 340);
    ctx.lineTo(x, 370);
    ctx.lineTo(x, 512);
    ctx.stroke();

    // Circuit nodes
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = x % 128 === 24 ? '#7DF9FF' : '#FF6BB5';
    ctx.beginPath();
    ctx.arc(x + 24, 210, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, 370, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function makeAngryMagmaTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0.0, '#FFCC00'); // Super-heated glowing yellow crown!
  g.addColorStop(0.28, '#FF6D24');
  g.addColorStop(0.65, '#FF2E4C');
  g.addColorStop(1.0, '#C2183C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Stylized cartoon energy heat bands
  ctx.strokeStyle = 'rgba(255, 240, 140, 0.42)';
  ctx.lineWidth = 6;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    const y = 70 + i * 75;
    for (let x = 0; x <= 512; x += 32) {
      const yy = y + Math.sin(x * 0.05 + i) * 14;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeArchitecturalClayTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#F6F1E7';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle architectural drafting blueprint elevation grid & compass ticks
  ctx.strokeStyle = 'rgba(42, 126, 138, 0.24)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i <= 512; i += 32) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(224, 107, 38, 0.42)';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(0, 256); ctx.lineTo(512, 256); ctx.stroke();
  // Fine degree ticks along equator
  for (let x = 0; x < 512; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x, 248);
    ctx.lineTo(x, 264);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeOceanAuroraTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0.0, '#7CF7FF');
  g.addColorStop(0.38, '#20A4F3');
  g.addColorStop(0.75, '#1D4ED8');
  g.addColorStop(1.0, '#6D28D9');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Soft coastal wave caustic ribbons
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 10;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    const y = 80 + i * 90;
    for (let x = 0; x <= 512; x += 24) {
      const yy = y + Math.sin((x / 512) * Math.PI * 4 + i) * 22;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeNebulaPrismTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0.0, '#FF7AD9');
  g.addColorStop(0.28, '#9B6BFF');
  g.addColorStop(0.58, '#38BDF8');
  g.addColorStop(0.84, '#34D399');
  g.addColorStop(1.0, '#FDE047');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Twinkling cosmic stardust sparkles
  for (let i = 0; i < 42; i++) {
    const x = ((i * 97) % 490) + 11;
    const y = ((i * 131) % 490) + 11;
    const r = 2.5 + (i % 4) * 1.4;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLiquidNormalTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(256, 256);
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const u = (x / 256) * Math.PI * 6;
      const v = (y / 256) * Math.PI * 6;
      const nx = Math.cos(u) * Math.sin(v) * 0.16;
      const ny = Math.sin(u) * Math.cos(v) * 0.16;
      const idx = (y * 256 + x) * 4;
      img.data[idx] = Math.floor((nx * 0.5 + 0.5) * 255);
      img.data[idx + 1] = Math.floor((ny * 0.5 + 0.5) * 255);
      img.data[idx + 2] = 248;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function getSharedTextures() {
  if (!cached) {
    cached = {
      sunrise: makeSunriseGradientTexture(),
      circuit: makeCyberCircuitTexture(),
      magma: makeAngryMagmaTexture(),
      clayGrid: makeArchitecturalClayTexture(),
      oceanAurora: makeOceanAuroraTexture(),
      nebulaPrism: makeNebulaPrismTexture(),
      liquidNormal: makeLiquidNormalTexture(),
    };
  }
  return cached;
}

/**
 * Creates a bespoke high-contrast luxury Studio Softbox PMREM Environment
 * so Liquid Chrome reflects crisp glowing cyan/gold/white Apple-keynote light ribbons
 * and Jelly glass sparkles with rich specular caustics!
 */
export function createLuxuryStudioEnv(renderer) {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#E3EEFA');

  const panelGeo = new THREE.PlaneGeometry(1, 1);

  const panels = [
    // Bright top overhead main softbox
    { pos: [0, 8, 0], rot: [Math.PI / 2, 0, 0], scale: [14, 10, 1], color: '#FFFFFF' },
    // Crisp cyan left studio strip light
    { pos: [-9, 2.5, 3], rot: [0, Math.PI / 2.2, 0], scale: [10, 5, 1], color: '#5BE7FF' },
    // Warm golden-coral right studio strip light
    { pos: [9, 2.0, 3], rot: [0, -Math.PI / 2.2, 0], scale: [10, 5, 1], color: '#FFD27D' },
    // Deep cobalt horizon contrast band (creates razor-sharp chrome horizon reflections!)
    { pos: [0, -1.5, -9], rot: [0, 0, 0], scale: [22, 3.5, 1], color: '#2155A8' },
    // Soft magenta-violet back rim accent
    { pos: [0, 5.5, -8], rot: [0.4, 0, 0], scale: [14, 3, 1], color: '#FF85C0' },
    // Bright front bounce fill
    { pos: [0, -6, 4], rot: [-Math.PI / 2.4, 0, 0], scale: [14, 8, 1], color: '#F0F6FF' },
  ];

  panels.forEach((p) => {
    const m = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide }));
    m.position.set(...p.pos);
    m.rotation.set(...p.rot);
    m.scale.set(...p.scale);
    envScene.add(m);
  });

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  panelGeo.dispose();
  return envRT.texture;
}

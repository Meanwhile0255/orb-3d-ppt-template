/**
 * Lightweight Web Audio API synthesized cinematic motion SFX
 * - Zero external audio files (100% offline-ready)
 * - Soft filtered airy whoosh + elastic pop matching 3D camera swoops
 */
class MotionSFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  _ensureCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTransition(style = 'whipZoom') {
    const ctx = this._ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Airy Whoosh (bandpass-swept pink/white noise)
    const dur = style === 'fistSlam' ? 0.36 : 0.44;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.4;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.8;
    filter.frequency.setValueAtTime(240, now);
    filter.frequency.exponentialRampToValueAtTime(style === 'skyDive' ? 1900 : 1350, now + dur * 0.45);
    filter.frequency.exponentialRampToValueAtTime(320, now + dur);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + dur * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);

    // 2. Soft Elastic Pop / Impact Thump
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    if (style === 'fistSlam') {
      // Punchy sub-bass thump
      osc.type = 'sine';
      osc.frequency.setValueAtTime(155, now + 0.28);
      osc.frequency.exponentialRampToValueAtTime(44, now + 0.48);
      oscGain.gain.setValueAtTime(0.001, now + 0.27);
      oscGain.gain.linearRampToValueAtTime(0.18, now + 0.29);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start(now + 0.27);
      osc.stop(now + 0.52);
    } else {
      // Crisp bright UI pop
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(740, now + 0.24);
      oscGain.gain.setValueAtTime(0.001, now + 0.13);
      oscGain.gain.linearRampToValueAtTime(0.06, now + 0.16);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start(now + 0.13);
      osc.stop(now + 0.30);
    }
  }
}

export const sfx = new MotionSFX();

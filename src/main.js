import './styles/main.css';
import { SpatialWorld } from './scene/SpatialWorld.js';
import { MATERIAL_PRESETS, STAGE_MODES } from './scene/QOrbCharacter.js';
import { CAST_ROSTER, SLIDE_CUES } from './scene/Choreography.js';
import { SLIDES, DECK_CONFIG } from './slides/slidesData.js';
import { sfx } from './audio/sfx.js';

const canvas = document.getElementById('webgl-stage');
const slideStage = document.getElementById('slide-stage');
const fxOverlay = document.getElementById('fx-overlay');
const brandTitleEl = document.querySelector('.brand-title');
const speakerText = document.getElementById('speaker-text');
const materialBadge = document.getElementById('material-badge');
const envBadge = document.getElementById('env-badge');
const counterCurrent = document.getElementById('counter-current');
const counterTotal = document.getElementById('counter-total');
const progressFill = document.getElementById('progress-fill');
const overviewModal = document.getElementById('overview-modal');
const overviewGrid = document.getElementById('overview-grid');
const manualModal = document.getElementById('manual-modal');
const btnManual = document.getElementById('btn-manual');
const btnManualTop = document.getElementById('btn-manual-top');
const btnCloseManual = document.getElementById('btn-close-manual');
const manualTabs = Array.from(document.querySelectorAll('.manual-tab[data-manual-tab]'));
const manualPanes = Array.from(document.querySelectorAll('.manual-pane[data-manual-pane]'));
const hintToast = document.getElementById('hint-toast');

const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnReplay = document.getElementById('btn-replay');
const btnTurntable = document.getElementById('btn-turntable');
const btnSfx = document.getElementById('btn-sfx');
const btnGrid = document.getElementById('btn-grid');
const btnCloseOverview = document.getElementById('btn-close-overview');
const btnFullscreen = document.getElementById('btn-fullscreen');
const btnLabToggle = document.getElementById('btn-lab-toggle');
const btnRestoreCast = document.getElementById('btn-restore-cast');
const labPanel = document.getElementById('lab-panel');
const chapterPills = Array.from(document.querySelectorAll('.chapter-pill'));
const matChips = Array.from(document.querySelectorAll('.lab-chip[data-mat]'));
const stageModeChips = Array.from(document.querySelectorAll('.lab-chip[data-stage-mode]'));

const CAST_BY_KEY = Object.fromEntries(CAST_ROSTER.map((c) => [c.key, c]));

// Sync title & HUD brand from centralized DECK_CONFIG
if (brandTitleEl) {
  brandTitleEl.textContent = `${DECK_CONFIG.projectName} · ${DECK_CONFIG.teamName}`;
}
document.title = `${DECK_CONFIG.projectName} · ${DECK_CONFIG.teamName} 3D 交互演讲模板`;

// 1. Boot the 3D Spatial World with Unified 8-Orb Cast (7 Members + Mascot)
const world = new SpatialWorld(canvas);
world.onFinaleFormationChange = (form, idx, total) => {
  const titleEl = document.getElementById('finale-form-title');
  const descEl = document.getElementById('finale-form-desc');
  if (titleEl) titleEl.textContent = `${form.title} (${idx + 1}/${total})`;
  if (descEl) descEl.textContent = `${form.desc} · 每 3.8 秒自动变阵`;
};
world.onEnvironmentChange = (meta) => {
  if (envBadge && meta?.label) {
    envBadge.textContent = meta.label;
  }
};
world.start();

let currentIndex = -1;
let isTransitioning = false;
let wheelLockUntil = 0;
let toastTimer = null;

counterTotal.textContent = String(SLIDES.length).padStart(2, '0');

function showToast(msg, duration = 3200) {
  if (!hintToast) return;
  hintToast.innerHTML = `<span>${msg}</span>`;
  hintToast.classList.remove('fade-out');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    hintToast.classList.add('fade-out');
  }, duration);
}

// Fade initial hint after 5.5s
toastTimer = setTimeout(() => {
  hintToast?.classList.add('fade-out');
}, 5500);

function triggerSpeedLines() {
  fxOverlay.classList.remove('burst');
  void fxOverlay.offsetWidth;
  fxOverlay.classList.add('burst');
}

function updateDuoCastHUD(cue) {
  if (!materialBadge) return;
  if (cue.isFinale8Show) {
    materialBadge.textContent = `🌈 ${DECK_CONFIG.teamName} 8 球限定群像秀（每3.8s自动变阵）`;
    return;
  }
  const actors = cue.actors || [];
  if (actors.length >= 7) {
    materialBadge.textContent = `✨ ${DECK_CONFIG.teamName} 全员 7 人 · 七种元素材质集结`;
  } else if (actors.length === 2) {
    const a = CAST_BY_KEY[actors[0].id];
    const b = CAST_BY_KEY[actors[1].id];
    const pa = MATERIAL_PRESETS[a?.material] || MATERIAL_PRESETS.sunny;
    const pb = MATERIAL_PRESETS[b?.material] || MATERIAL_PRESETS.sunny;
    materialBadge.textContent = `${pa.icon} ${a?.name || ''} × ${pb.icon} ${b?.name || ''}`;
  } else if (actors.length === 1) {
    const a = CAST_BY_KEY[actors[0].id];
    const pa = MATERIAL_PRESETS[a?.material] || MATERIAL_PRESETS.sunny;
    materialBadge.textContent = `${pa.icon} ${a?.name || ''} · ${pa.label}`;
  }
}

function syncStageModeUI(modeId) {
  stageModeChips.forEach((c) => c.classList.toggle('active', c.dataset.stageMode === modeId));
  btnTurntable.classList.toggle('active', modeId !== 'story');
}

function animateCountUps(container) {
  const els = container.querySelectorAll('.count-num[data-count]');
  els.forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec || '0', 10);
    const startTime = performance.now();
    const dur = 720;
    const step = (now) => {
      const p = Math.min(1, (now - startTime) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function updateChapterPills(idx) {
  let activeGoto = 0;
  if (idx >= 15) activeGoto = 15;
  else if (idx >= 11) activeGoto = 11;
  else if (idx >= 6) activeGoto = 6;
  else if (idx >= 3) activeGoto = 3;
  else activeGoto = 0;

  chapterPills.forEach((p) => {
    p.classList.toggle('active', Number(p.dataset.goto) === activeGoto);
  });
}

function goToSlide(targetIdx, { forceReplay = false, silent = false } = {}) {
  const clamped = Math.max(0, Math.min(SLIDES.length - 1, targetIdx));
  if (!forceReplay && clamped === currentIndex) return;

  const direction = clamped >= currentIndex ? 1 : -1;
  const prevEl = slideStage.querySelector('.slide-layer.active');

  currentIndex = clamped;
  const slide = SLIDES[currentIndex];
  const cue = SLIDE_CUES[currentIndex];

  try {
    history.replaceState(null, '', `#slide-${currentIndex + 1}`);
  } catch {
    // Safe fallback when opened directly via file://
  }

  counterCurrent.textContent = String(currentIndex + 1).padStart(2, '0');
  speakerText.textContent = slide.speaker;
  progressFill.style.width = `${((currentIndex + 1) / SLIDES.length) * 100}%`;
  updateChapterPills(currentIndex);
  updateDuoCastHUD(cue);
  syncStageModeUI('story');
  matChips.forEach((c) => c.classList.remove('active'));

  // Trigger Explosive 3D Camera + Duo / 7-Orb Cast Choreography
  world.transitionTo(cue, direction, silent);
  if (!silent) {
    triggerSpeedLines();
    sfx.playTransition(cue.camStyle);
  }

  if (prevEl) {
    prevEl.classList.remove('active');
    prevEl.classList.add(direction >= 0 ? 'exit-fwd' : 'exit-bwd');
    setTimeout(() => prevEl.remove(), 520);
  }

  const nextEl = document.createElement('section');
  const enterCls = silent ? 'enter-instant' : `enter-${cue.domEnter || 'zoom-burst'}`;
  nextEl.className = `slide-layer active ${slide.layout} ${enterCls}`;
  nextEl.dataset.slideId = String(slide.id);
  nextEl.innerHTML = slide.render();
  slideStage.appendChild(nextEl);

  if (!silent) {
    animateCountUps(nextEl);
  }

  nextEl.querySelectorAll('[data-goto-slide]').forEach((el) => {
    el.addEventListener('click', () => goToSlide(Number(el.dataset.gotoSlide)));
  });

  // Slide 16 Quick Interactive Morph: Click ANY team member card -> ALL 7 Orbs morph into that member's look
  const squadCardEls = Array.from(nextEl.querySelectorAll('.squad-card[data-squad-mat]'));
  if (squadCardEls.length > 0) {
    let lockedMemberMat = null;
    squadCardEls.forEach((card) => {
      card.addEventListener('click', () => {
        const matKey = card.dataset.squadMat;
        const memberName = card.dataset.squadName;
        if (lockedMemberMat === matKey) {
          lockedMemberMat = null;
          world.restoreCastMaterials();
          squadCardEls.forEach((c) => c.classList.remove('squad-active'));
          updateDuoCastHUD(cue);
          showToast('↺ 已还原 7 位成员各自专属形态');
          sfx.playTransition('whipZoom');
          return;
        }
        lockedMemberMat = matKey;
        world.previewMaterialOnActive(matKey);
        const p = MATERIAL_PRESETS[matKey];
        squadCardEls.forEach((c) => c.classList.toggle('squad-active', c === card));
        if (p) {
          materialBadge.textContent = `${p.icon} 全员化身：${memberName}（${p.label}）`;
          showToast(`${p.icon} 全场 7 球已同步变身为「${memberName} · ${p.label}」（再点一次还原）`);
        }
        sfx.playTransition('skyDive');
      });
    });

    const restoreBtn = nextEl.querySelector('#btn-squad-restore');
    restoreBtn?.addEventListener('click', () => {
      lockedMemberMat = null;
      world.restoreCastMaterials();
      squadCardEls.forEach((c) => c.classList.remove('squad-active'));
      updateDuoCastHUD(cue);
      showToast('↺ 已还原 7 位成员各自专属形态');
      sfx.playTransition('whipZoom');
    });
  }

  const nextFinaleBtn = nextEl.querySelector('#btn-next-finale-form');
  if (nextFinaleBtn) {
    nextFinaleBtn.addEventListener('click', () => {
      const form = world.nextFinaleFormation();
      if (form) {
        sfx.playTransition('skyDive');
      }
    });
  }

  const endingDanceBtn = nextEl.querySelector('#btn-ending-turntable');
  if (endingDanceBtn) {
    endingDanceBtn.addEventListener('click', () => {
      const modeObj = world.cycleStageMode();
      syncStageModeUI(modeObj.id);
      sfx.playTransition('whipZoom');
      showToast(`${modeObj.icon} 全员动作切换：${modeObj.label}（再按 T 继续切换）`);
    });
  }

  isTransitioning = true;
  setTimeout(() => {
    isTransitioning = false;
  }, 320);
}

// Live Stage Choreography & 8-Material Elemental Lab
btnLabToggle.addEventListener('click', () => {
  labPanel.hidden = !labPanel.hidden;
});

stageModeChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const modeId = chip.dataset.stageMode;
    world.setStageMode(modeId);
    syncStageModeUI(modeId);
    sfx.playTransition('whipZoom');
    const info = STAGE_MODES.find((m) => m.id === modeId);
    if (info) showToast(`${info.icon} 全员动作切换：${info.label}`);
  });
});

matChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const mode = chip.dataset.mat;
    world.previewMaterialOnActive(mode);
    matChips.forEach((c) => c.classList.toggle('active', c === chip));
    const p = MATERIAL_PRESETS[mode];
    if (p) {
      materialBadge.textContent = `${p.icon} 全员体验：${p.label}`;
      showToast(`${p.icon} 已切换全员元素材质：${p.label}`);
    }
    sfx.playTransition('skyDive');
  });
});

btnRestoreCast?.addEventListener('click', () => {
  world.restoreCastMaterials();
  const cue = SLIDE_CUES[currentIndex];
  if (cue) {
    world._tintAtmosphere(cue.mood || 'sunny');
    updateDuoCastHUD(cue);
  }
  matChips.forEach((c) => c.classList.remove('active'));
  showToast('↺ 已还原所有成员专属本命材质');
});

// Overview Modal
function renderOverview() {
  overviewGrid.innerHTML = SLIDES.map((s, idx) => {
    const cue = SLIDE_CUES[idx];
    const actors = cue.actors || [];
    const castIcons = actors.length >= 7
      ? '✨×7'
      : actors.map((a) => MATERIAL_PRESETS[CAST_BY_KEY[a.id]?.material]?.icon || '☀️').join('×');
    return `
      <button class="ov-item ${idx === currentIndex ? 'current' : ''}" data-ov-idx="${idx}">
        <div class="ov-num">${String(idx + 1).padStart(2, '0')} <span style="font-size:13px">${castIcons}</span></div>
        <div class="ov-ch">${s.chapter}</div>
        <div class="ov-title">${s.shortTitle}</div>
        <div class="ov-spk">${s.speaker}</div>
      </button>
    `;
  }).join('');

  overviewGrid.querySelectorAll('[data-ov-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      overviewModal.hidden = true;
      goToSlide(Number(btn.dataset.ovIdx));
    });
  });
}

function toggleOverview() {
  if (overviewModal.hidden) {
    if (manualModal) manualModal.hidden = true;
    renderOverview();
    overviewModal.hidden = false;
  } else {
    overviewModal.hidden = true;
  }
}

function toggleManual(forceState) {
  if (!manualModal) return;
  const openNext = typeof forceState === 'boolean' ? forceState : manualModal.hidden;
  if (openNext) {
    overviewModal.hidden = true;
    manualModal.hidden = false;
  } else {
    manualModal.hidden = true;
  }
}

manualTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.manualTab;
    manualTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    manualPanes.forEach((p) => {
      p.classList.toggle('active', p.dataset.manualPane === target);
    });
  });
});

btnManual?.addEventListener('click', () => toggleManual());
btnManualTop?.addEventListener('click', () => toggleManual());
btnCloseManual?.addEventListener('click', () => toggleManual(false));
manualModal?.addEventListener('click', (e) => {
  if (e.target === manualModal) toggleManual(false);
});

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

function triggerCycleStageMode() {
  const modeObj = world.cycleStageMode();
  syncStageModeUI(modeObj.id);
  sfx.playTransition('whipZoom');
  showToast(`${modeObj.icon} 全员舞台编舞：${modeObj.label}（按 T 切换下一种动作）`);
}

// Dock Controls
btnPrev.addEventListener('click', () => goToSlide(currentIndex - 1));
btnNext.addEventListener('click', () => goToSlide(currentIndex + 1));
btnReplay.addEventListener('click', () => goToSlide(currentIndex, { forceReplay: true }));
btnTurntable.addEventListener('click', triggerCycleStageMode);
btnSfx.addEventListener('click', () => {
  sfx.enabled = !sfx.enabled;
  btnSfx.classList.toggle('active', sfx.enabled);
});
btnGrid.addEventListener('click', toggleOverview);
btnCloseOverview.addEventListener('click', () => {
  overviewModal.hidden = true;
});
btnFullscreen.addEventListener('click', toggleFullscreen);

chapterPills.forEach((pill) => {
  pill.addEventListener('click', () => goToSlide(Number(pill.dataset.goto)));
});

// Keyboard Shortcuts
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();

  if (manualModal && !manualModal.hidden) {
    if (e.key === 'Escape' || k === 'h' || e.key === '?') {
      toggleManual(false);
    }
    return;
  }

  if (!overviewModal.hidden) {
    if (e.key === 'Escape' || k === 'g') {
      overviewModal.hidden = true;
    }
    return;
  }

  if (k === 'h' || e.key === '?') {
    toggleManual(true);
    return;
  }

  if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ' || e.key === 'PageDown') {
    e.preventDefault();
    goToSlide(currentIndex + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
    e.preventDefault();
    goToSlide(currentIndex - 1);
  } else if (k === 'r') {
    goToSlide(currentIndex, { forceReplay: true });
  } else if (k === 'm') {
    labPanel.hidden = !labPanel.hidden;
  } else if (k === 't') {
    triggerCycleStageMode();
  } else if (k === 'g') {
    toggleOverview();
  } else if (k === 'f') {
    toggleFullscreen();
  } else if (k === 's') {
    sfx.enabled = !sfx.enabled;
    btnSfx.classList.toggle('active', sfx.enabled);
  } else if (e.key === 'Home') {
    goToSlide(0);
  } else if (e.key === 'End') {
    goToSlide(SLIDES.length - 1);
  } else if (['1', '2', '3', '4'].includes(e.key)) {
    const map = { '1': 3, '2': 6, '3': 11, '4': 15 };
    goToSlide(map[e.key]);
  }
});

// Smooth Wheel & Touch Swipe
window.addEventListener(
  'wheel',
  (e) => {
    if (!overviewModal.hidden || (manualModal && !manualModal.hidden)) return;
    const now = performance.now();
    if (now < wheelLockUntil || isTransitioning) return;
    if (Math.abs(e.deltaY) < 28) return;
    wheelLockUntil = now + 660;
    if (e.deltaY > 0) goToSlide(currentIndex + 1);
    else goToSlide(currentIndex - 1);
  },
  { passive: true }
);

let touchStartX = 0;
window.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });
window.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 55) {
    if (dx < 0) goToSlide(currentIndex + 1);
    else goToSlide(currentIndex - 1);
  }
}, { passive: true });

// Initial Load
const hashMatch = window.location.hash.match(/#slide-(\d+)/);
const initialIndex = hashMatch ? Math.max(0, Math.min(SLIDES.length - 1, Number(hashMatch[1]) - 1)) : 0;
goToSlide(initialIndex, { silent: true });

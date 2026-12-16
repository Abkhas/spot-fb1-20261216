// Deterministic mid-hunt and screen presets for the four required screenshots.
import { createHuntState, resetPlateState } from '../hunt/huntState.js';
import { findPoints } from '../hunt/scoring.js';
import { logFind, logMiss, logLamp, logSteal } from '../log/logBook.js';
import { PLATE_SECONDS } from '../core/constants.js';

function applyHuntPreset(state, cfg) {
  resetPlateState(state, cfg.plateIndex, false);
  state.frozen = true;
  state.shotMode = true;
  state.clock = cfg.clock ?? 2.4;
  state.timeLeft = cfg.timeLeft;
  state.rivalLeft = cfg.rivalLeft;
  state.elapsed = PLATE_SECONDS - cfg.timeLeft;
  state.score = 0;
  state.plateStartScore = 0;

  if (cfg.stolen) {
    for (const idx of cfg.stolen) {
      state.stolen.add(idx);
      logSteal(state, state.plate.wing.rival, state.plate.anchors[idx].kind.name);
    }
  }

  let order = 0;
  cfg.found.forEach((idx, i) => {
    if (cfg.lampTarget != null && i === (cfg.lampAfter ?? 4)) {
      logLamp(state, state.plate.anchors[cfg.lampTarget].kind.name);
    }
    order += 1;
    state.found.add(idx);
    state.foundOrder.set(idx, order);
    state.streak = order;
    state.score += findPoints(order);
    logFind(state, order, state.plate.anchors[idx].kind.name);
  });
  if (cfg.miss) logMiss(state);

  state.streak = cfg.streak ?? order;
  state.bestStreak = state.streak;
  state.lampTarget = cfg.lampTarget ?? null;
  state.lampLeft = cfg.lampLeft ?? 0;
  state.loupeOn = !!cfg.loupeOn;
  if (cfg.mouse) state.mouse = { x: cfg.mouse.x, y: cfg.mouse.y, panel: cfg.mouse.panel };
  return state;
}

export const SHOT_PRESETS = {
  cover: {
    screen: 'hunt',
    plateIndex: 36,
    found: [0, 3, 5, 7, 10],
    stolen: [],
    lampTarget: 6,
    lampLeft: 4.2,
    lampAfter: 4,
    miss: true,
    streak: 5,
    timeLeft: 137,
    rivalLeft: 14,
    clock: 2.4,
  },
  late: {
    screen: 'hunt',
    plateIndex: 616,
    found: [1, 3, 4, 7, 9, 11],
    stolen: [0],
    lampTarget: null,
    lampLeft: 0,
    miss: false,
    streak: 6,
    timeLeft: 92,
    rivalLeft: 9,
    clock: 1.7,
  },
  codex: { screen: 'codex' },
  atlas: { screen: 'atlas' },
};

export function applyShot(state, name) {
  const cfg = SHOT_PRESETS[name];
  if (!cfg) return false;
  if (cfg.screen === 'hunt') {
    applyHuntPreset(state, cfg);
  } else {
    state.frozen = true;
    state.shotMode = true;
    state.screen = cfg.screen;
    state.loupeOn = false;
  }
  return true;
}

export function shotFromQuery() {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  return params.get('shot');
}

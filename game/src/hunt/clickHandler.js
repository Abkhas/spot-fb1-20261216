// Click resolution: find a difference, mark a miss, or ignore resolved dials.
import { WRONG_PENALTY, COLORS } from '../core/constants.js';
import { panelAt, anchorAt } from './hitTest.js';
import { findPoints } from './scoring.js';
import { logFind, logMiss } from '../log/logBook.js';
import { winPlate, losePlate, checkPlateCleared } from './plateOutcome.js';

export function registerMiss(state, gx, gy) {
  state.timeLeft = Math.max(0, state.timeLeft - WRONG_PENALTY);
  state.streak = 0;
  state.misses += 1;
  logMiss(state);
  state.fx.push({ type: 'click', x: gx, y: gy, t: 0, dur: 0.55, color: COLORS.redBright });
  if (state.timeLeft <= 0) {
    losePlate(state, 'MIDNIGHT BELL RANG');
  }
}

export function registerFind(state, idx, gx, gy) {
  const anchor = state.plate.anchors[idx];
  state.found.add(idx);
  const order = state.found.size;
  state.foundOrder.set(idx, order);
  state.streak += 1;
  if (state.streak > state.bestStreak) state.bestStreak = state.streak;
  state.score += findPoints(state.streak);
  logFind(state, order, anchor.kind.name);
  state.fx.push({
    type: 'flash',
    anchorIndex: idx,
    x: anchor.x,
    y: anchor.y,
    t: 0,
    dur: 0.6,
    color: COLORS.goldBright,
  });
  if (state.lampTarget === idx) {
    state.lampTarget = null;
    state.lampLeft = 0;
  }
  if (!checkPlateCleared(state) && state.found.size >= 13) {
    winPlate(state, 'ALL 13 DIFFERENCES FOUND');
  }
}

export function handleHuntClick(state, gx, gy) {
  if (state.screen !== 'hunt') return false;
  const panel = panelAt(gx, gy);
  if (!panel) return false;
  const idx = anchorAt(state.plate, panel.localX, panel.localY);
  if (idx < 0) {
    registerMiss(state, gx, gy);
    return true;
  }
  if (state.found.has(idx) || state.stolen.has(idx)) return false;
  registerFind(state, idx, gx, gy);
  return true;
}

// Lamp tool: costs 10 seconds and reveals a dashed lavender ring around one unfound difference for 6s.
import { LAMP_COST, LAMP_SECONDS } from '../core/constants.js';
import { logLamp } from '../log/logBook.js';
import { losePlate } from '../hunt/plateOutcome.js';

export function lampTargets(state) {
  const out = [];
  for (let i = 0; i < state.plate.anchors.length; i++) {
    if (!state.found.has(i) && !state.stolen.has(i)) out.push(i);
  }
  return out;
}

export function activateLamp(state) {
  if (state.screen !== 'hunt' || state.lampLeft > 0) return false;
  const targets = lampTargets(state);
  if (targets.length === 0) return false;
  state.timeLeft = Math.max(0, state.timeLeft - LAMP_COST);
  if (state.timeLeft <= 0) {
    losePlate(state, 'MIDNIGHT BELL RANG');
    return true;
  }
  const idx = targets[Math.floor(state.rng() * targets.length) % targets.length];
  state.lampTarget = idx;
  state.lampLeft = LAMP_SECONDS;
  logLamp(state, state.plate.anchors[idx].kind.name);
  return true;
}

export function tickLamp(state, dt) {
  if (state.lampLeft <= 0) return;
  state.lampLeft -= dt;
  if (state.lampLeft <= 0) {
    state.lampLeft = 0;
    state.lampTarget = null;
  }
}

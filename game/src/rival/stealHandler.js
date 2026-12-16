// Executes a rival steal: marks the dial, resets streak, logs a red strike, and checks loss.
import { COLORS, MAX_STOLEN } from '../core/constants.js';
import { pickStealTarget } from './stealPicker.js';
import { logSteal } from '../log/logBook.js';
import { checkPlateCleared, losePlate } from '../hunt/plateOutcome.js';

export function stealOne(state) {
  if (state.screen !== 'hunt') return false;
  const idx = pickStealTarget(state);
  if (idx < 0) return false;
  const anchor = state.plate.anchors[idx];
  state.stolen.add(idx);
  state.streak = 0;
  logSteal(state, state.plate.wing.rival, anchor.kind.name);
  state.fx.push({
    type: 'flash',
    anchorIndex: idx,
    x: anchor.x,
    y: anchor.y,
    t: 0,
    dur: 0.7,
    color: COLORS.redBright,
  });
  if (state.lampTarget === idx) {
    state.lampTarget = null;
    state.lampLeft = 0;
  }
  if (state.stolen.size > MAX_STOLEN) {
    losePlate(state, `${state.plate.wing.rival.toUpperCase()} CLAIMS THE WALL`);
    return true;
  }
  checkPlateCleared(state);
  return true;
}

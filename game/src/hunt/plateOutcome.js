// Win and lose transitions for a plate.
import { DIFFS_PER_PLATE, MAX_STOLEN } from '../core/constants.js';

export function winPlate(state, reason) {
  if (state.screen !== 'hunt') return;
  state.result = {
    won: true,
    reason,
    found: state.found.size,
    stolen: state.stolen.size,
    timeLeft: state.timeLeft,
    bestStreak: state.bestStreak,
    score: state.score,
    plateGain: state.score - state.plateStartScore,
    plateNumber: state.plate.number,
    wingName: state.plate.wing.name,
  };
  state.screen = 'win';
  state.screenClock = 0;
}

export function losePlate(state, reason) {
  if (state.screen !== 'hunt') return;
  state.result = {
    won: false,
    reason,
    found: state.found.size,
    stolen: state.stolen.size,
    timeLeft: state.timeLeft,
    bestStreak: state.bestStreak,
    score: state.score,
    plateGain: state.score - state.plateStartScore,
    plateNumber: state.plate.number,
    wingName: state.plate.wing.name,
  };
  state.screen = 'lose';
  state.screenClock = 0;
}

export function checkPlateCleared(state) {
  if (state.screen !== 'hunt') return false;
  if (state.stolen.size > MAX_STOLEN) {
    losePlate(state, `${state.plate.wing.rival.toUpperCase()} CLAIMS THE WALL`);
    return true;
  }
  if (state.found.size + state.stolen.size >= DIFFS_PER_PLATE) {
    const reason = state.stolen.size === 0
      ? 'ALL 13 DIFFERENCES FOUND'
      : `ALL 13 RESOLVED · ${state.stolen.size} STOLEN`;
    winPlate(state, reason);
    return true;
  }
  return false;
}

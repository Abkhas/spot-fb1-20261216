// 18-second rival timer: each expiry steals one unfound difference.
import { RIVAL_SECONDS } from '../core/constants.js';
import { stealOne } from './stealHandler.js';

export function tickRival(state, dt) {
  if (state.screen !== 'hunt') return;
  state.rivalLeft -= dt;
  if (state.rivalLeft <= 0) {
    state.rivalLeft = RIVAL_SECONDS;
    stealOne(state);
  }
}

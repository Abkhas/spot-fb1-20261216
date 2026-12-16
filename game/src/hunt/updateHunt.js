// Frame update: timers, rival, lamp, and transient click/flash effects.
import { tickRival } from '../rival/rivalTimer.js';
import { tickLamp } from '../tools/lamp.js';
import { losePlate } from './plateOutcome.js';

export function updateHunt(state, dt) {
  state.clock += dt;
  if (state.screen === 'win' || state.screen === 'lose') state.screenClock = (state.screenClock ?? 0) + dt;

  for (const fx of state.fx) fx.t += dt;
  if (state.fx.length) state.fx = state.fx.filter((fx) => fx.t < fx.dur);

  if (state.frozen) return;
  if (state.screen !== 'hunt') return;

  state.elapsed += dt;
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    losePlate(state, 'MIDNIGHT BELL RANG');
    return;
  }
  tickRival(state, dt);
  if (state.screen !== 'hunt') return;
  tickLamp(state, dt);
}

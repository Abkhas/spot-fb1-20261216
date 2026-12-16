// Keyboard shortcuts: C codex, A atlas, H lamp, Z loupe, Esc back, Enter next, R retry.
import { activateLamp } from '../tools/lamp.js';
import { toggleLoupe } from '../tools/loupe.js';
import { nextPlate, retryPlate } from '../hunt/huntState.js';

function openOverlay(state, target) {
  if (state.screen === target) return;
  if (state.screen === 'hunt' || state.screen === 'win' || state.screen === 'lose') {
    state.returnScreen = state.screen;
  }
  state.screen = target;
  state.loupeOn = false;
}

function closeOverlay(state) {
  const back = state.returnScreen || 'hunt';
  state.screen = back;
  state.returnScreen = null;
}

export function attachKeyboard(state) {
  window.addEventListener('keydown', (ev) => {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const key = ev.key;
    const lower = key.toLowerCase();
    let handled = true;

    if (key === 'Escape') {
      if (state.screen === 'codex' || state.screen === 'atlas') closeOverlay(state);
      else if (state.screen === 'win') nextPlate(state);
      else if (state.screen === 'lose') retryPlate(state);
      else if (state.screen === 'hunt' && state.loupeOn) toggleLoupe(state);
      else handled = false;
    } else if (lower === 'c') {
      if (state.screen === 'codex') closeOverlay(state);
      else openOverlay(state, 'codex');
    } else if (lower === 'a') {
      if (state.screen === 'atlas') closeOverlay(state);
      else openOverlay(state, 'atlas');
    } else if (lower === 'h') {
      if (state.screen === 'hunt') activateLamp(state);
      else handled = false;
    } else if (lower === 'z') {
      if (state.screen === 'hunt') toggleLoupe(state);
      else handled = false;
    } else if (key === 'Enter') {
      if (state.screen === 'win') nextPlate(state);
      else if (state.screen === 'lose') retryPlate(state);
      else handled = false;
    } else if (lower === 'r') {
      if (state.screen === 'lose') retryPlate(state);
      else handled = false;
    } else if (key === ' ') {
      if (state.screen === 'win') nextPlate(state);
      else handled = false;
    } else {
      handled = false;
    }

    if (handled) ev.preventDefault();
  });
}

// Keyboard shortcuts for the two tools.
import { activateLamp } from './lamp.js';
import { toggleLoupe } from './loupe.js';

export function handleToolKey(state, key) {
  const k = key.toLowerCase();
  if (k === 'h') return activateLamp(state);
  if (k === 'z') return toggleLoupe(state) !== undefined;
  return false;
}

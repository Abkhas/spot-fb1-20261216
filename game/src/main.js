// Entry point: builds the hunt state, attaches input, and renders the cabinet each frame.
import { createHuntState } from './hunt/huntState.js';
import { updateHunt } from './hunt/updateHunt.js';
import { createPanelCache } from './screens/panelCache.js';
import { drawScreen } from './screens/screenRouter.js';
import { attachPointer } from './input/pointer.js';
import { attachKeyboard } from './input/keyboard.js';
import { applyShot, shotFromQuery } from './shots/shotPresets.js';

const canvas = document.getElementById('cabinet');
const ctx = canvas.getContext('2d');
const state = createHuntState();
const panelCache = createPanelCache();

const shot = shotFromQuery();
if (shot) applyShot(state, shot);

attachPointer(canvas, state);
attachKeyboard(state);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;
  updateHunt(state, dt);
  drawScreen(ctx, state, panelCache);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Exposed for the screenshot harness and local debugging.
window.__cabinet = {
  state,
  draw: () => drawScreen(ctx, state, panelCache),
};

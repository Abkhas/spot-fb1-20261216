// Pointer mapping from CSS pixels to the 1024x640 canvas, plus click routing.
import { panelAt } from '../hunt/hitTest.js';
import { handleHuntClick } from '../hunt/clickHandler.js';
import { nextPlate, retryPlate } from '../hunt/huntState.js';

function toGameCoords(canvas, ev) {
  const rect = canvas.getBoundingClientRect();
  const x = ((ev.clientX - rect.left) / rect.width) * canvas.width;
  const y = ((ev.clientY - rect.top) / rect.height) * canvas.height;
  return { x, y };
}

function inButton(x, y) {
  return x >= 312 && x <= 712 && y >= 448 && y <= 500;
}

export function attachPointer(canvas, state) {
  const move = (ev) => {
    const { x, y } = toGameCoords(canvas, ev);
    const panel = panelAt(x, y);
    state.mouse.x = x;
    state.mouse.y = y;
    state.mouse.panel = panel ? panel.side : null;
  };

  canvas.addEventListener('mousemove', move);
  canvas.addEventListener('mouseleave', () => {
    state.mouse.panel = null;
  });
  canvas.addEventListener('click', (ev) => {
    const { x, y } = toGameCoords(canvas, ev);
    const panel = panelAt(x, y);
    state.mouse.x = x;
    state.mouse.y = y;
    state.mouse.panel = panel ? panel.side : null;
    if (state.screen === 'hunt') {
      handleHuntClick(state, x, y);
    } else if (state.screen === 'win' && inButton(x, y)) {
      nextPlate(state);
    } else if (state.screen === 'lose' && inButton(x, y)) {
      retryPlate(state);
    }
  });
  canvas.addEventListener('contextmenu', (ev) => ev.preventDefault());
}

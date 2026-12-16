// Routes the active screen to its renderer.
import { drawHuntScreen } from './huntScreen.js';
import { drawCodexScreen } from './codexScreen.js';
import { drawAtlasScreen } from './atlasScreen.js';
import { drawWinScreen } from './winScreen.js';
import { drawLoseScreen } from './loseScreen.js';

export function drawScreen(ctx, state, panelCache) {
  switch (state.screen) {
    case 'codex':
      drawCodexScreen(ctx);
      break;
    case 'atlas':
      drawAtlasScreen(ctx);
      break;
    case 'win':
      drawWinScreen(ctx, state);
      break;
    case 'lose':
      drawLoseScreen(ctx, state);
      break;
    case 'hunt':
    default:
      drawHuntScreen(ctx, state, panelCache);
      break;
  }
}

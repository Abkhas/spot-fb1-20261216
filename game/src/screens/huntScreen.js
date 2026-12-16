// Hunt screen assembly: panels, mirrored rings, frames, loupe, rival banner, header, footer.
import {
  COLORS, W, H, PANEL_LEFT_X, PANEL_RIGHT_X, PANEL_Y, PANEL_W, PANEL_H,
} from '../core/constants.js';
import { drawHeader } from '../scene/header.js';
import { drawFooter } from '../scene/footer.js';
import { drawPanelFrame } from '../scene/frame.js';
import { drawRivalBanner } from '../scene/rivalBanner.js';
import {
  drawFoundRing, drawStolenRing, drawLampRing, drawFlashRing, drawClickMarker,
} from '../scene/rings.js';
import { drawLoupeLens } from '../scene/loupe.js';
import { ensurePanelCache } from './panelCache.js';

function drawRingsForPanel(ctx, state, panelX) {
  const plate = state.plate;
  for (let i = 0; i < plate.anchors.length; i++) {
    const a = plate.anchors[i];
    const cx = panelX + a.x;
    const cy = PANEL_Y + a.y;
    if (state.stolen.has(i)) {
      drawStolenRing(ctx, cx, cy);
    } else if (state.found.has(i)) {
      drawFoundRing(ctx, cx, cy, state.foundOrder.get(i) ?? 1, state.clock);
    } else if (state.lampTarget === i && state.lampLeft > 0) {
      drawLampRing(ctx, cx, cy, state.clock);
    }
  }
}

export function drawHuntScreen(ctx, state, panelCache) {
  ensurePanelCache(panelCache, state.plate);
  ctx.fillStyle = COLORS.bgDeep;
  ctx.fillRect(0, 0, W, H);

  // Soft panel shadows.
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.8)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#000';
  ctx.fillRect(PANEL_LEFT_X, PANEL_Y, PANEL_W, PANEL_H);
  ctx.fillRect(PANEL_RIGHT_X, PANEL_Y, PANEL_W, PANEL_H);
  ctx.restore();

  ctx.drawImage(panelCache.left, PANEL_LEFT_X, PANEL_Y);
  ctx.drawImage(panelCache.right, PANEL_RIGHT_X, PANEL_Y);

  drawRingsForPanel(ctx, state, PANEL_LEFT_X);
  drawRingsForPanel(ctx, state, PANEL_RIGHT_X);

  drawPanelFrame(ctx, PANEL_LEFT_X, PANEL_Y, PANEL_W, PANEL_H, 'THE ORIGINAL WALL', COLORS.gold);
  drawPanelFrame(ctx, PANEL_RIGHT_X, PANEL_Y, PANEL_W, PANEL_H, 'THE ALTERED WALL', COLORS.gold);

  // Transient click and flash effects.
  for (const fx of state.fx) {
    const p = fx.t / fx.dur;
    if (fx.type === 'flash') {
      drawFlashRing(ctx, PANEL_LEFT_X + fx.x, PANEL_Y + fx.y, p, fx.color);
      drawFlashRing(ctx, PANEL_RIGHT_X + fx.x, PANEL_Y + fx.y, p, fx.color);
    } else if (fx.type === 'click') {
      drawClickMarker(ctx, fx.x, fx.y, p, fx.color);
    }
  }

  // Loupe lens over the hovered panel.
  const side = state.mouse.panel;
  if (side === 'left') drawLoupeLens(ctx, state, panelCache.left, PANEL_LEFT_X, PANEL_Y);
  else if (side === 'right') drawLoupeLens(ctx, state, panelCache.right, PANEL_RIGHT_X, PANEL_Y);

  drawRivalBanner(ctx, state, state.plate);
  drawHeader(ctx, state, state.plate);
  drawFooter(ctx, state, state.plate);
}

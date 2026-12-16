// Atlas screen: all 864 plate thumbnails in a 32x27 grid with red numerals.
import { COLORS, W, FONT_SERIF, FONT_SANS } from '../core/constants.js';
import { drawSpacedText, drawText } from '../core/canvas.js';
import { drawAtlasGrid } from '../atlas/atlasGrid.js';

export function drawAtlasScreen(ctx) {
  ctx.save();
  ctx.fillStyle = '#050509';
  ctx.fillRect(0, 0, W, 640);
  ctx.fillStyle = '#07070c';
  ctx.fillRect(0, 0, W, 50);
  ctx.fillStyle = 'rgba(217,164,65,0.65)';
  ctx.fillRect(0, 49, W, 1.4);
  ctx.restore();

  drawText(ctx, 'THE ATLAS OF 864 DIALS', 20, 33, {
    size: 22,
    family: FONT_SERIF,
    weight: 'bold',
    fill: COLORS.goldBright,
    stroke: 'rgba(0,0,0,0.75)',
    strokeWidth: 3,
  });
  drawSpacedText(ctx, '8 WINGS × 108 PLATES · RED NUMERAL = PLATE NUMBER · 13 DIFFERENCES EACH', 1004, 24, {
    size: 8.8,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.gold,
    align: 'right',
    letterSpacing: 1.0,
  });
  drawSpacedText(ctx, 'EVERY PLATE IS UNIQUE · MIN SPACING ≥ 52PX · ZERO FILLERS · ESC BACK', 1004, 39, {
    size: 8.0,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.muted,
    align: 'right',
    letterSpacing: 1.0,
  });

  drawAtlasGrid(ctx);

  drawSpacedText(ctx, 'ESC · BACK TO THE HUNT   ·   C CODEX   ·   A ATLAS', 512, 635, {
    size: 8.2,
    family: FONT_SANS,
    weight: 'bold',
    fill: 'rgba(155,143,120,0.95)',
    align: 'center',
    letterSpacing: 1.2,
  });
}

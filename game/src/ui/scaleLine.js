// Right-aligned scale line in the footer: 864 plates, 11,232 differences, 36 kinds.
import { COLORS, FONT_SANS } from '../core/constants.js';
import { drawText } from '../core/canvas.js';

export function drawScaleLine(ctx, rightX = 981) {
  drawText(ctx, '864 PLATES · 11,232 DIFFERENCES', rightX, 574, {
    size: 11.2,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.goldBright,
    align: 'right',
    stroke: 'rgba(0,0,0,0.6)',
    strokeWidth: 2,
  });
  drawText(ctx, '36 KINDS · 13 PER PLATE · ≥52PX', rightX, 590, {
    size: 9.4,
    family: FONT_SANS,
    weight: 'bold',
    fill: 'rgba(217,164,65,0.95)',
    align: 'right',
  });
  drawText(ctx, 'C CODEX · A ATLAS · ESC BACK', rightX, 606, {
    size: 8.4,
    family: FONT_SANS,
    weight: 'bold',
    fill: 'rgba(155,143,120,0.95)',
    align: 'right',
  });
}

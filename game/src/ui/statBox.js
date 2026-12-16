// Four-box stat strip shared by win and lose screens.
import { COLORS, FONT_SANS, FONT_SERIF } from '../core/constants.js';
import { drawSpacedText, drawText, fillRoundRect, strokeRoundRect } from '../core/canvas.js';

export function drawStatBoxes(ctx, stats, y = 344) {
  const w = 176;
  const h = 70;
  const gap = 16;
  const total = stats.length * w + (stats.length - 1) * gap;
  let x = (1024 - total) / 2;
  for (const s of stats) {
    fillRoundRect(ctx, x, y, w, h, 8, '#10121d');
    strokeRoundRect(ctx, x, y, w, h, 8, s.accent ?? 'rgba(217,164,65,0.7)', 1.4);
    drawSpacedText(ctx, s.label, x + w / 2, y + 22, {
      size: 8.4,
      family: FONT_SANS,
      weight: 'bold',
      fill: s.labelColor ?? COLORS.gold,
      align: 'center',
      letterSpacing: 1.2,
    });
    drawText(ctx, s.value, x + w / 2, y + 51, {
      size: 21,
      family: FONT_SERIF,
      weight: 'bold',
      fill: s.color ?? COLORS.cream,
      align: 'center',
    });
    x += w + gap;
  }
}

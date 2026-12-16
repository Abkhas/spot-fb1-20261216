// Gold button used on win and lose screens.
import { COLORS, FONT_SANS } from '../core/constants.js';
import { drawText, fillRoundRect, strokeRoundRect } from '../core/canvas.js';

export function drawButton(ctx, x, y, w, h, label, opts = {}) {
  const { primary = true, accent = COLORS.goldBright } = opts;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;
  fillRoundRect(ctx, x, y, w, h, h / 2, primary ? accent : '#0d0f1a');
  ctx.restore();
  if (!primary) strokeRoundRect(ctx, x, y, w, h, h / 2, accent, 1.8);
  drawText(ctx, label, x + w / 2, y + h / 2 + 5, {
    size: 14,
    family: FONT_SANS,
    weight: 'bold',
    fill: primary ? '#17110a' : COLORS.goldBright,
    align: 'center',
    letterSpacing: 1.2,
  });
}

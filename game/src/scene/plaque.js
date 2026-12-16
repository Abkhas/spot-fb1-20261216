// Name plaque mounted on the lower border of each panel.
import { COLORS, FONT_SERIF } from '../core/constants.js';
import { drawSpacedText, drawText, fillRoundRect, strokeRoundRect, drawDiamond } from '../core/canvas.js';

export function drawPlaque(ctx, centerX, centerY, text, accent = COLORS.gold) {
  const w = 196;
  const h = 28;
  const x = centerX - w / 2;
  const y = centerY - h / 2;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.7)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 2;
  fillRoundRect(ctx, x, y, w, h, 6, '#090a10');
  ctx.restore();
  strokeRoundRect(ctx, x, y, w, h, 6, accent, 2);
  strokeRoundRect(ctx, x + 4, y + 4, w - 8, h - 8, 3, 'rgba(246,215,122,0.35)', 1);
  drawDiamond(ctx, x + 14, centerY, 4.5, accent);
  drawDiamond(ctx, x + w - 14, centerY, 4.5, accent);
  drawSpacedText(ctx, text, centerX, centerY + 4, {
    size: 10.5,
    family: FONT_SERIF,
    weight: 'bold',
    fill: COLORS.goldBright,
    align: 'center',
    letterSpacing: 1.5,
  });
}

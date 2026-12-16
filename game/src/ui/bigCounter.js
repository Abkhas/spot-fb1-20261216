// Giant differences-left counter in the footer.
import { COLORS, FONT_SERIF, FONT_SANS } from '../core/constants.js';
import { drawSpacedText, drawText } from '../core/canvas.js';

export function drawBigCounter(ctx, left) {
  drawSpacedText(ctx, 'DIFFERENCES LEFT', 43, 538, {
    size: 9.5,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.gold,
    letterSpacing: 1.5,
  });
  const low = left <= 2;
  drawText(ctx, String(left), 43, 603, {
    size: 66,
    family: FONT_SERIF,
    weight: 'bold',
    fill: low ? COLORS.redBright : COLORS.goldBright,
    stroke: 'rgba(0,0,0,0.85)',
    strokeWidth: 4,
  });
}

export function drawFoundAndStreak(ctx, state) {
  const found = state.found.size;
  const mult = Math.max(1, state.streak);
  drawText(ctx, `FOUND ${found} / 13`, 134, 570, {
    size: 17,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.cream,
    stroke: 'rgba(0,0,0,0.6)',
    strokeWidth: 2,
  });
  drawText(ctx, `STREAK ×${mult}`, 134, 594, {
    size: 15,
    family: FONT_SANS,
    weight: 'bold',
    fill: mult > 1 ? COLORS.goldBright : COLORS.muted,
    stroke: 'rgba(0,0,0,0.6)',
    strokeWidth: 2,
  });
  drawText(ctx, `SCORE ${Math.round(state.score).toLocaleString('en-US')}`, 134, 612, {
    size: 10.5,
    family: FONT_SANS,
    weight: 'bold',
    fill: 'rgba(217,164,65,0.9)',
  });
}

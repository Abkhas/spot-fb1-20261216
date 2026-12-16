// Codex screen: 36 kind cards in a 6x6 grid.
import { COLORS, W, FONT_SERIF, FONT_SANS } from '../core/constants.js';
import { drawSpacedText, drawText } from '../core/canvas.js';
import { drawCodexCards } from '../codex/codexCards.js';

export function drawCodexScreen(ctx) {
  ctx.save();
  const g = ctx.createLinearGradient(0, 0, 0, 640);
  g.addColorStop(0, '#0b0b14');
  g.addColorStop(1, '#050509');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 640);
  ctx.fillStyle = '#07070c';
  ctx.fillRect(0, 0, W, 54);
  ctx.fillStyle = 'rgba(217,164,65,0.65)';
  ctx.fillRect(0, 53, W, 1.4);
  ctx.restore();

  drawText(ctx, 'THE KINDS CODEX', 32, 36, {
    size: 24,
    family: FONT_SERIF,
    weight: 'bold',
    fill: COLORS.goldBright,
    stroke: 'rgba(0,0,0,0.75)',
    strokeWidth: 3,
  });
  drawSpacedText(ctx, '36 DIFFERENCE KINDS · 6 CATEGORIES × 6 · 13 ALTERED ON EVERY PLATE', 992, 26, {
    size: 9.4,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.gold,
    align: 'right',
    letterSpacing: 1.1,
  });
  drawSpacedText(ctx, 'ESC · BACK TO THE HUNT', 992, 43, {
    size: 8.4,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.muted,
    align: 'right',
    letterSpacing: 1.2,
  });

  drawCodexCards(ctx);
}

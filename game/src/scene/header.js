// Header bar: gold serif title left, italic scene title centre, big clock right.
import { COLORS, FONT_SERIF, FONT_SANS, W } from '../core/constants.js';
import { drawText, drawSpacedText } from '../core/canvas.js';
import { drawHeaderClock } from '../ui/clockFace.js';

export function drawHeader(ctx, state, plate) {
  ctx.save();
  ctx.fillStyle = '#07070c';
  ctx.fillRect(0, 0, W, 58);
  const g = ctx.createLinearGradient(0, 0, 0, 58);
  g.addColorStop(0, 'rgba(24,20,32,0.75)');
  g.addColorStop(1, 'rgba(7,7,12,0.95)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 58);
  ctx.fillStyle = 'rgba(217,164,65,0.55)';
  ctx.fillRect(0, 57, W, 1.2);
  ctx.fillStyle = 'rgba(246,215,122,0.28)';
  ctx.fillRect(43, 55, W - 86, 0.7);

  // Left: gold serif title.
  drawText(ctx, "THE CLOCKWRIGHT'S CABINET", 43, 39, {
    size: 20.5,
    family: FONT_SERIF,
    weight: 'bold',
    fill: COLORS.goldBright,
    stroke: 'rgba(0,0,0,0.75)',
    strokeWidth: 3,
  });

  // Centre: italic scene title with wing subtitle and plate number.
  drawText(ctx, plate.wing.name, 512, 30, {
    size: 14.5,
    family: FONT_SERIF,
    style: 'italic',
    weight: 'bold',
    fill: COLORS.cream,
    align: 'center',
    stroke: 'rgba(0,0,0,0.7)',
    strokeWidth: 2.5,
  });
  drawSpacedText(ctx, `PLATE ${String(plate.number).padStart(3, '0')} / 864 · ${plate.wing.subtitle.toUpperCase()}`, 512, 47, {
    size: 8.0,
    family: FONT_SANS,
    weight: 'bold',
    fill: 'rgba(217,164,65,0.92)',
    align: 'center',
    letterSpacing: 0.8,
  });

  // Right: big clock with named deadline.
  drawHeaderClock(ctx, state.timeLeft, 981);
  ctx.restore();
}

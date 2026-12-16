// Footer assembly: giant counter, found/streak, medallions, tools, scale line, named log.
import { COLORS, FOOTER_Y, W, H } from '../core/constants.js';
import { drawBigCounter, drawFoundAndStreak } from '../ui/bigCounter.js';
import { drawMedallions } from '../ui/medallions.js';
import { drawScaleLine } from '../ui/scaleLine.js';
import { drawToolPills } from '../ui/toolPills.js';
import { drawLogLine } from '../ui/logLine.js';

export function drawFooter(ctx, state, plate) {
  ctx.save();
  const g = ctx.createLinearGradient(0, FOOTER_Y, 0, H);
  g.addColorStop(0, '#0b0b13');
  g.addColorStop(1, '#06060b');
  ctx.fillStyle = g;
  ctx.fillRect(0, FOOTER_Y, W, H - FOOTER_Y);
  ctx.fillStyle = 'rgba(217,164,65,0.7)';
  ctx.fillRect(0, FOOTER_Y, W, 1.5);
  ctx.fillStyle = 'rgba(246,215,122,0.25)';
  ctx.fillRect(43, FOOTER_Y + 3, W - 86, 0.8);
  ctx.fillStyle = 'rgba(217,164,65,0.22)';
  ctx.fillRect(43, 611, W - 86, 1);
  ctx.restore();

  const left = 13 - state.found.size - state.stolen.size;
  drawBigCounter(ctx, left);
  drawFoundAndStreak(ctx, state);
  drawMedallions(ctx, plate, state);
  drawScaleLine(ctx, 981);
  drawToolPills(ctx, state);
  drawLogLine(ctx, state);
}

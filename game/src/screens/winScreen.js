// Win screen: plate cleared, score, stats, and next-plate prompt.
import { COLORS, FONT_SERIF, FONT_SANS } from '../core/constants.js';
import { formatClock, formatScore } from '../core/math.js';
import { drawSpacedText, drawText } from '../core/canvas.js';
import { drawOverlayBackdrop } from '../ui/overlay.js';
import { drawStatBoxes } from '../ui/statBox.js';
import { drawButton } from '../ui/button.js';

export function drawWinScreen(ctx, state) {
  const r = state.result;
  drawOverlayBackdrop(ctx, COLORS.gold);

  drawSpacedText(ctx, 'PLATE CLEARED', 512, 102, {
    size: 12,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.goldBright,
    align: 'center',
    letterSpacing: 4,
  });
  drawText(ctx, state.plate.wing.name, 512, 148, {
    size: 34,
    family: FONT_SERIF,
    style: 'italic',
    weight: 'bold',
    fill: COLORS.cream,
    align: 'center',
    stroke: 'rgba(0,0,0,0.7)',
    strokeWidth: 3,
  });
  drawSpacedText(ctx, `PLATE ${String(state.plate.number).padStart(3, '0')} / 864 · ${r.reason}`, 512, 176, {
    size: 9.5,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.gold,
    align: 'center',
    letterSpacing: 1.6,
  });

  drawSpacedText(ctx, 'SCORE', 512, 214, {
    size: 10,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.gold,
    align: 'center',
    letterSpacing: 2.4,
  });
  drawText(ctx, formatScore(r.score), 512, 280, {
    size: 64,
    family: FONT_SERIF,
    weight: 'bold',
    fill: COLORS.goldBright,
    align: 'center',
    stroke: 'rgba(0,0,0,0.85)',
    strokeWidth: 5,
  });
  drawText(ctx, `PLATE GAIN +${formatScore(r.plateGain)}`, 512, 308, {
    size: 14,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.cream,
    align: 'center',
  });

  drawStatBoxes(ctx, [
    { label: 'FOUND', value: `${r.found} / 13` },
    { label: 'STOLEN', value: `${r.stolen} / 3`, color: r.stolen > 0 ? COLORS.redBright : COLORS.cream },
    { label: 'BEST STREAK', value: `×${Math.max(1, r.bestStreak)}`, color: COLORS.goldBright },
    { label: 'TIME LEFT', value: formatClock(r.timeLeft) },
  ], 336);

  drawButton(ctx, 312, 448, 400, 52, 'ENTER · NEXT PLATE', { primary: true });
  drawText(ctx, 'ESC · NEXT PLATE   ·   C CODEX   ·   A ATLAS', 512, 534, {
    size: 10.5,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.muted,
    align: 'center',
  });
}

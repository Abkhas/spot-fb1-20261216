// Lose screen: midnight bell or rival claims the wall, with score and retry prompt.
import { COLORS, FONT_SERIF, FONT_SANS } from '../core/constants.js';
import { formatClock, formatScore } from '../core/math.js';
import { drawSpacedText, drawText } from '../core/canvas.js';
import { drawOverlayBackdrop } from '../ui/overlay.js';
import { drawStatBoxes } from '../ui/statBox.js';
import { drawButton } from '../ui/button.js';

export function drawLoseScreen(ctx, state) {
  const r = state.result;
  drawOverlayBackdrop(ctx, COLORS.red);

  drawSpacedText(ctx, 'THE BELL TOLLS', 512, 102, {
    size: 12,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.redBright,
    align: 'center',
    letterSpacing: 4,
  });
  drawText(ctx, 'THE WALL IS LOST', 512, 150, {
    size: 38,
    family: FONT_SERIF,
    weight: 'bold',
    fill: COLORS.cream,
    align: 'center',
    stroke: 'rgba(0,0,0,0.75)',
    strokeWidth: 3.5,
  });
  drawText(ctx, r.reason, 512, 182, {
    size: 15,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.redBright,
    align: 'center',
  });
  drawSpacedText(ctx, `PLATE ${String(state.plate.number).padStart(3, '0')} / 864 · ${state.plate.wing.name.toUpperCase()}`, 512, 206, {
    size: 9.2,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.gold,
    align: 'center',
    letterSpacing: 1.5,
  });

  drawSpacedText(ctx, 'FINAL SCORE', 512, 238, {
    size: 10,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.gold,
    align: 'center',
    letterSpacing: 2.4,
  });
  drawText(ctx, formatScore(r.score), 512, 300, {
    size: 62,
    family: FONT_SERIF,
    weight: 'bold',
    fill: COLORS.goldBright,
    align: 'center',
    stroke: 'rgba(0,0,0,0.85)',
    strokeWidth: 5,
  });

  drawStatBoxes(ctx, [
    { label: 'FOUND', value: `${r.found} / 13` },
    { label: 'STOLEN', value: `${r.stolen} / 4`, color: COLORS.redBright, accent: 'rgba(229,72,77,0.8)', labelColor: COLORS.redBright },
    { label: 'BEST STREAK', value: `×${Math.max(1, r.bestStreak)}`, color: COLORS.goldBright },
    { label: 'TIME LEFT', value: formatClock(r.timeLeft) },
  ], 336);

  drawButton(ctx, 312, 448, 400, 52, 'R · RETRY PLATE', { primary: true, accent: COLORS.redBright });
  drawText(ctx, 'ESC · RETRY   ·   C CODEX   ·   A ATLAS', 512, 534, {
    size: 10.5,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.muted,
    align: 'center',
  });
}

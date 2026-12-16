// Header clock: analog face, digital countdown, and the named midnight deadline.
import { COLORS, PLATE_SECONDS } from '../core/constants.js';
import { formatClock } from '../core/math.js';
import { drawSpacedText, drawText } from '../core/canvas.js';

export function drawClockFace(ctx, cx, cy, r, timeLeft) {
  const urgent = timeLeft <= 20;
  const rim = urgent ? COLORS.redBright : COLORS.gold;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r + 2.5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#12101a';
  ctx.fill();
  ctx.strokeStyle = rim;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Hour ticks.
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const r0 = i % 3 === 0 ? r - 6.5 : r - 4.5;
    const r1 = r - 2.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.strokeStyle = i % 3 === 0 ? COLORS.goldBright : 'rgba(246,215,122,0.55)';
    ctx.lineWidth = i % 3 === 0 ? 1.8 : 1;
    ctx.stroke();
  }

  // Countdown hands: minute hand sweeps once per plate, hour hand slower.
  const frac = Math.max(0, Math.min(1, timeLeft / PLATE_SECONDS));
  const minA = -Math.PI / 2 + frac * Math.PI * 2;
  const hourA = -Math.PI / 2 + frac * Math.PI * 2 / 6;
  ctx.strokeStyle = COLORS.cream;
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(hourA) * (r * 0.45), cy + Math.sin(hourA) * (r * 0.45));
  ctx.stroke();
  ctx.strokeStyle = urgent ? COLORS.redBright : COLORS.goldBright;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(minA) * (r * 0.68), cy + Math.sin(minA) * (r * 0.68));
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 2.2, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.goldBright;
  ctx.fill();
  ctx.restore();
}

export function drawHeaderClock(ctx, timeLeft, rightX = 981) {
  const urgent = timeLeft <= 20;
  drawClockFace(ctx, 872, 29, 17.5, timeLeft);
  drawText(ctx, formatClock(timeLeft), rightX, 32, {
    size: 21,
    family: 'Consolas, "Courier New", monospace',
    weight: 'bold',
    fill: urgent ? COLORS.redBright : COLORS.goldBright,
    align: 'right',
  });
  drawSpacedText(ctx, 'MIDNIGHT BELL', rightX, 47, {
    size: 7.8,
    family: 'Arial, sans-serif',
    weight: 'bold',
    fill: urgent ? COLORS.redBright : COLORS.gold,
    align: 'right',
    letterSpacing: 1.1,
  });
}

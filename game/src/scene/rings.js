// Mirrored gold find rings, red stolen rings, and the dashed lavender lamp reveal ring.
import { COLORS, RING_RADIUS, RING_STROKE } from '../core/constants.js';
import { drawText, fillRoundRect, strokeRoundRect } from '../core/canvas.js';

export function drawFoundRing(ctx, cx, cy, order, time = 0) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, RING_RADIUS, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0,0,0,0.62)';
  ctx.lineWidth = RING_STROKE + 3.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, RING_RADIUS, 0, Math.PI * 2);
  ctx.strokeStyle = COLORS.goldBright;
  ctx.lineWidth = RING_STROKE;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, RING_RADIUS - 4, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,246,210,0.45)';
  ctx.lineWidth = 1;
  ctx.stroke();
  // Numbered badge at the upper-right of the ring.
  const bx = cx + 17;
  const by = cy - 17;
  ctx.beginPath();
  ctx.arc(bx, by, 10.5, 0, Math.PI * 2);
  ctx.fillStyle = '#090a10';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(bx, by, 9.2, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.goldBright;
  ctx.fill();
  drawText(ctx, String(order), bx, by + 3.7, {
    size: 10.5,
    family: 'Arial, sans-serif',
    weight: 'bold',
    fill: '#17110a',
    align: 'center',
  });
  ctx.restore();
}

export function drawStolenRing(ctx, cx, cy) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, RING_RADIUS, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0,0,0,0.65)';
  ctx.lineWidth = 6.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, RING_RADIUS, 0, Math.PI * 2);
  ctx.strokeStyle = COLORS.red;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - 15, cy - 15);
  ctx.lineTo(cx + 15, cy + 15);
  ctx.strokeStyle = 'rgba(0,0,0,0.7)';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.strokeStyle = COLORS.redBright;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  const bx = cx + 17;
  const by = cy - 17;
  ctx.beginPath();
  ctx.arc(bx, by, 10, 0, Math.PI * 2);
  ctx.fillStyle = '#090a10';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(bx, by, 8.8, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.red;
  ctx.fill();
  drawText(ctx, '×', bx, by + 4.2, {
    size: 13,
    family: 'Arial, sans-serif',
    weight: 'bold',
    fill: '#fff1f1',
    align: 'center',
  });
  ctx.restore();
}

export function drawLampRing(ctx, cx, cy, time = 0) {
  ctx.save();
  const pulse = 0.5 + 0.5 * Math.sin(time * 4.2);
  ctx.beginPath();
  ctx.arc(cx, cy, 28 + pulse * 2, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(183,163,255,${0.16 + pulse * 0.1})`;
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.setLineDash([6, 5]);
  ctx.lineDashOffset = -time * 16;
  ctx.beginPath();
  ctx.arc(cx, cy, 27.5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0,0,0,0.55)';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 27.5, 0, Math.PI * 2);
  ctx.strokeStyle = COLORS.lavender;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.setLineDash([]);
  // Small lavender corner sparks.
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    const sx = cx + Math.cos(a) * 34;
    const sy = cy + Math.sin(a) * 34;
    ctx.fillStyle = COLORS.lavender;
    ctx.beginPath();
    ctx.arc(sx, sy, 2.2 + pulse * 0.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawFlashRing(ctx, cx, cy, progress, color) {
  if (progress <= 0 || progress >= 1) return;
  ctx.save();
  ctx.globalAlpha = 1 - progress;
  ctx.beginPath();
  ctx.arc(cx, cy, RING_RADIUS + 18 * progress, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 5 * (1 - progress) + 1;
  ctx.stroke();
  ctx.restore();
}

export function drawClickMarker(ctx, x, y, progress, color) {
  if (progress <= 0 || progress >= 1) return;
  ctx.save();
  ctx.globalAlpha = 1 - progress;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 8 + 26 * progress, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 8);
  ctx.lineTo(x + 8, y + 8);
  ctx.moveTo(x + 8, y - 8);
  ctx.lineTo(x - 8, y + 8);
  ctx.stroke();
  ctx.restore();
}

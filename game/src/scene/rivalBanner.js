// Black rival banner pill on the upper right panel naming the rival and exact seconds to steal.
import { COLORS, RIVAL_BANNER, FONT_SANS, FONT_MONO } from '../core/constants.js';
import { drawSpacedText, drawText, fillRoundRect, strokeRoundRect } from '../core/canvas.js';
import { rivalForPlate } from '../data/rivalNames.js';

function drawHourglassIcon(ctx, cx, cy, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 6, cy - 8);
  ctx.lineTo(cx + 6, cy - 8);
  ctx.moveTo(cx - 6, cy + 8);
  ctx.lineTo(cx + 6, cy + 8);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - 5, cy - 7);
  ctx.lineTo(cx + 5, cy - 7);
  ctx.lineTo(cx, cy);
  ctx.lineTo(cx + 5, cy + 7);
  ctx.lineTo(cx - 5, cy + 7);
  ctx.lineTo(cx, cy);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx - 3.2, cy + 3.5);
  ctx.lineTo(cx + 3.2, cy + 3.5);
  ctx.lineTo(cx, cy + 6.5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawRivalBanner(ctx, state, plate) {
  const { x, y, w, h } = RIVAL_BANNER;
  const rival = rivalForPlate(plate.index);
  const secs = Math.max(0, Math.ceil(state.rivalLeft));
  const urgent = secs <= 5;
  const timeText = `00:${String(secs).padStart(2, '0')}`;

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.75)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 3;
  fillRoundRect(ctx, x, y, w, h, h / 2, 'rgba(4,4,8,0.96)');
  ctx.restore();

  fillRoundRect(ctx, x, y, w, h, h / 2, 'rgba(4,4,8,0.96)');
  strokeRoundRect(ctx, x, y, w, h, h / 2, urgent ? COLORS.redBright : COLORS.gold, 1.8);
  strokeRoundRect(ctx, x + 4, y + 4, w - 8, h - 8, (h - 8) / 2, 'rgba(246,215,122,0.22)', 1);

  // Rival badge with hourglass.
  const bx = x + 31;
  const by = y + h / 2;
  const pulse = 0.5 + 0.5 * Math.sin(state.clock * 5);
  ctx.beginPath();
  ctx.arc(bx, by, 19, 0, Math.PI * 2);
  ctx.fillStyle = urgent ? 'rgba(229,72,77,0.28)' : 'rgba(229,72,77,0.16)';
  ctx.fill();
  ctx.strokeStyle = urgent ? COLORS.redBright : 'rgba(229,72,77,0.8)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  drawHourglassIcon(ctx, bx, by, urgent ? COLORS.redBright : COLORS.goldBright);
  ctx.beginPath();
  ctx.arc(bx + 14, by - 13, 3 + pulse * 1.2, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.redBright;
  ctx.fill();

  // Rival title and name.
  drawSpacedText(ctx, `${rival.title.toUpperCase()} · ${rival.name.toUpperCase()}`, x + 58, y + 22, {
    size: 9.6,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.goldBright,
    letterSpacing: 1.1,
  });

  // Exact seconds line.
  const label = 'STEALS ONE UNFOUND IN ';
  drawText(ctx, label, x + 58, y + 45, {
    size: 10.5,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.cream,
  });
  ctx.save();
  ctx.font = `bold 10.5px ${FONT_SANS}`;
  const labelWidth = ctx.measureText(label).width;
  ctx.restore();
  drawText(ctx, timeText, x + 58 + labelWidth + 4, y + 46, {
    size: 19,
    family: FONT_MONO,
    weight: 'bold',
    fill: urgent ? COLORS.redBright : COLORS.goldBright,
    stroke: 'rgba(0,0,0,0.7)',
    strokeWidth: 2,
  });
  // Small "RIVAL" tag at right.
  drawSpacedText(ctx, 'RIVAL', x + w - 24, y + 35, {
    size: 8,
    family: FONT_SANS,
    weight: 'bold',
    fill: 'rgba(229,72,77,0.9)',
    align: 'right',
    letterSpacing: 1.4,
  });
}

// One-line named log with the latest find/lamp entry and one red strikethrough entry.
import { COLORS, FONT_SANS } from '../core/constants.js';
import { drawSpacedText, drawText } from '../core/canvas.js';

export function drawLogLine(ctx, state) {
  const normal = [...state.log].reverse().find((e) => !e.strike);
  const strike = [...state.log].reverse().find((e) => e.strike);
  const normalText = normal ? normal.text : 'AWAITING FIRST FIND';
  const strikeText = strike ? strike.text : 'NO FALSE BELLS YET';

  drawSpacedText(ctx, 'LOG', 43, 627, {
    size: 8.6,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.gold,
    letterSpacing: 1.4,
  });

  let x = 78;
  drawText(ctx, normalText, x, 627, {
    size: 11,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.cream,
  });
  ctx.save();
  ctx.font = `bold 11px ${FONT_SANS}`;
  const w1 = ctx.measureText(normalText).width;
  ctx.restore();
  x += w1 + 12;

  // Separator diamond.
  ctx.save();
  ctx.fillStyle = 'rgba(217,164,65,0.7)';
  ctx.beginPath();
  ctx.moveTo(x, 622.5);
  ctx.lineTo(x + 3.5, 627);
  ctx.lineTo(x, 631.5);
  ctx.lineTo(x - 3.5, 627);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  x += 14;

  drawText(ctx, strikeText, x, 627, {
    size: 11,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.redBright,
  });
  ctx.save();
  ctx.font = `bold 11px ${FONT_SANS}`;
  const w2 = ctx.measureText(strikeText).width;
  ctx.strokeStyle = COLORS.redBright;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x, 623.2);
  ctx.lineTo(x + w2, 623.2);
  ctx.stroke();
  ctx.restore();
}

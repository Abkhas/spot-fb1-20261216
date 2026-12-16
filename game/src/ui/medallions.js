// One medallion per difference kind on the current plate, showing found/stolen state.
import { COLORS, FONT_SANS } from '../core/constants.js';
import { drawSpacedText, drawText } from '../core/canvas.js';

export function drawMedallions(ctx, plate, state, x0 = 300, y = 577) {
  drawSpacedText(ctx, 'KINDS ON THIS PLATE', x0, 558, {
    size: 8.2,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.gold,
    letterSpacing: 1.1,
  });
  const step = 26;
  const r = 10.2;
  for (let i = 0; i < plate.anchors.length; i++) {
    const anchor = plate.anchors[i];
    const kind = anchor.kind;
    const cx = x0 + 11 + i * step;
    const found = state.found.has(i);
    const stolen = state.stolen.has(i);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, y, r, 0, Math.PI * 2);
    if (found) {
      ctx.fillStyle = COLORS.goldBright;
      ctx.fill();
      ctx.strokeStyle = '#fff3bf';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else if (stolen) {
      ctx.fillStyle = '#3a1218';
      ctx.fill();
      ctx.strokeStyle = COLORS.red;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    } else {
      ctx.fillStyle = '#141624';
      ctx.fill();
      ctx.strokeStyle = 'rgba(217,164,65,0.72)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    ctx.restore();
    drawText(ctx, kind.abbr, cx, y + 3.2, {
      size: 8.2,
      family: FONT_SANS,
      weight: 'bold',
      fill: found ? '#17110a' : stolen ? COLORS.redBright : COLORS.goldBright,
      align: 'center',
    });
  }
}

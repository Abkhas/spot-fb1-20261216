// Gold corner filigree for the double panel frame.
export function drawCornerOrnament(ctx, cx, cy, sx, sy, gold, bright) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(sx, sy);
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 26);
  ctx.quadraticCurveTo(0, 0, 26, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(8, 22);
  ctx.quadraticCurveTo(8, 8, 22, 8);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(14, 14, 7, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  ctx.fillStyle = bright;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(7, 0);
  ctx.lineTo(0, 7);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(30, 0, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 30, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

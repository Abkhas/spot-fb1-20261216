// Wall backdrop shared by both panels of a plate: valance, rail, ghost gears, shelf.
import { rgba } from '../core/color.js';
import { gear } from '../kinds/kindPaint.js';
import { drawMural } from './mural.js';

export function drawBackdrop(ctx, w, h, pal, plate) {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, pal.groundB);
  grad.addColorStop(0.55, pal.groundA);
  grad.addColorStop(1, '#07070c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Damask stripes and diamond lattice on the wall.
  ctx.save();
  for (let x = 0; x < w; x += 38) {
    ctx.fillStyle = rgba(pal.trim, 0.035);
    ctx.fillRect(x, 48, 19, h - 48);
  }
  ctx.strokeStyle = rgba(pal.trim, 0.055);
  ctx.lineWidth = 1;
  for (let x = -h; x < w + h; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 48);
    ctx.lineTo(x + h, h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + h, 48);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  ctx.restore();

  // Painterly wing mural and brush strokes behind the dials.
  drawMural(ctx, w, h, pal, plate.wingIndex, plate.number);

  // Large ghost gears behind the dials.
  ctx.save();
  ctx.globalAlpha = 0.11;
  gear(ctx, 68, 246, 78, 14, 'transparent', rgba(pal.trim, 0.9), null);
  gear(ctx, 398, 286, 60, 12, 'transparent', rgba(pal.trim, 0.75), null);
  gear(ctx, 384, 146, 34, 10, 'transparent', rgba(pal.trim, 0.65), null);
  ctx.restore();

  // Wing watermark numeral.
  ctx.save();
  ctx.globalAlpha = 0.055;
  ctx.fillStyle = pal.trim;
  ctx.font = 'bold 190px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][plate.wingIndex] ?? 'I';
  ctx.fillText(roman, w / 2, 250);
  ctx.restore();

  // Velvet valance with painted folds and scalloped gold trim.
  ctx.fillStyle = pal.velvet;
  ctx.fillRect(0, 0, w, 42);
  for (let x = 0; x < w; x += 38) {
    const fold = ctx.createLinearGradient(x, 0, x + 38, 0);
    fold.addColorStop(0, 'rgba(0,0,0,0.22)');
    fold.addColorStop(0.42, 'rgba(255,255,255,0.07)');
    fold.addColorStop(1, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = fold;
    ctx.fillRect(x, 0, 38, 42);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.fillRect(0, 34, w, 8);
  ctx.strokeStyle = pal.trim;
  ctx.lineWidth = 2;
  for (let x = 0; x < w; x += 38) {
    ctx.beginPath();
    ctx.arc(x + 19, 40, 19, 0, Math.PI);
    ctx.stroke();
  }
  ctx.fillStyle = rgba(pal.trim, 0.9);
  for (let x = 19; x < w; x += 38) {
    ctx.beginPath();
    ctx.arc(x, 40, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  // Tassels at the valance corners.
  [22, w - 22].forEach((tx) => {
    ctx.strokeStyle = pal.trim;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(tx, 42);
    ctx.lineTo(tx, 62);
    ctx.stroke();
    ctx.fillStyle = pal.trim;
    ctx.beginPath();
    ctx.ellipse(tx, 66, 4, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Brass rail that the top-row dials hang from.
  ctx.fillStyle = '#1a130b';
  ctx.fillRect(0, 88, w, 6);
  ctx.fillStyle = pal.trim;
  ctx.fillRect(14, 90, w - 28, 2.4);
  [18, w - 18].forEach((rx) => {
    ctx.beginPath();
    ctx.arc(rx, 91, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = pal.trim;
    ctx.fill();
  });

  // Bottom shelf and side columns.
  ctx.fillStyle = '#140e0a';
  ctx.fillRect(0, 402, w, h - 402);
  ctx.fillStyle = pal.trim;
  ctx.globalAlpha = 0.75;
  ctx.fillRect(0, 402, w, 2.5);
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  for (let x = 8; x < w; x += 30) ctx.fillRect(x, 410, 16, 10);
  ctx.fillStyle = rgba(pal.trim, 0.35);
  for (let x = 8; x < w; x += 30) ctx.fillRect(x, 410, 16, 1);

  const sideGrad = ctx.createLinearGradient(0, 0, 22, 0);
  sideGrad.addColorStop(0, 'rgba(0,0,0,0.55)');
  sideGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sideGrad;
  ctx.fillRect(0, 42, 22, h - 42);
  ctx.save();
  ctx.translate(w, 0);
  ctx.scale(-1, 1);
  ctx.fillStyle = sideGrad;
  ctx.fillRect(0, 42, 22, h - 42);
  ctx.restore();
  ctx.strokeStyle = rgba(pal.trim, 0.35);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(18, 46);
  ctx.lineTo(18, 400);
  ctx.moveTo(w - 18, 46);
  ctx.lineTo(w - 18, 400);
  ctx.stroke();

  // Soft vignette to keep the centre dials bright.
  const vignette = ctx.createRadialGradient(w / 2, 245, 90, w / 2, 245, 330);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.36)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 42, w, h - 42);
}

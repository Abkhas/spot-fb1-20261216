// Painterly wing murals and brush texture on the wall behind the dials.
// Every mark is identical on both panels, so it adds colour without adding false differences.
import { rgba } from '../core/color.js';
import { gear, featherShape, bellShape } from '../kinds/kindPaint.js';

function makeRng(seed) {
  let s = (seed * 2654435761 + 97) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function brushStrokes(ctx, w, h, pal, rng) {
  ctx.save();
  ctx.lineCap = 'round';
  const colors = [pal.accentA, pal.accentB, pal.accentC, pal.trim];
  for (let i = 0; i < 26; i++) {
    const x = rng() * w;
    const y = 96 + rng() * (h - 118);
    const len = 34 + rng() * 78;
    const ang = -0.55 + rng() * 1.1;
    const color = colors[i % colors.length];
    ctx.strokeStyle = rgba(color, 0.055 + rng() * 0.07);
    ctx.lineWidth = 4 + rng() * 11;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + Math.cos(ang) * len * 0.5,
      y + Math.sin(ang) * len * 0.5 - 10 + rng() * 20,
      x + Math.cos(ang) * len,
      y + Math.sin(ang) * len,
    );
    ctx.stroke();
  }
  ctx.restore();
}

function starPath(ctx, cx, cy, points, outer, inner) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    const r = i % 2 === 0 ? outer : inner;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function featherWing(ctx, x, y, len, angle, color, trim) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.42, -len * 0.36, len, -len * 0.04);
  ctx.quadraticCurveTo(len * 0.54, len * 0.2, 0, 0);
  ctx.fillStyle = rgba(color, 0.15);
  ctx.fill();
  for (let i = 1; i <= 6; i++) {
    const t = i / 7;
    ctx.beginPath();
    ctx.moveTo(len * t * 0.82, -len * 0.01);
    ctx.quadraticCurveTo(len * (t * 0.82 + 0.08), -len * 0.17, len * (t * 0.82 + 0.19), -len * 0.22);
    ctx.strokeStyle = rgba(trim, 0.17);
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();
}

function vine(ctx, x0, y0, x1, y1, color, leafColor) {
  ctx.save();
  ctx.strokeStyle = rgba(color, 0.17);
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.bezierCurveTo(x0 + 60, y0 - 90, x1 - 70, y1 + 70, x1, y1);
  ctx.stroke();
  for (let i = 1; i <= 6; i++) {
    const t = i / 7;
    const px = x0 + (x1 - x0) * t;
    const py = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * 26;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(i % 2 === 0 ? -0.7 : 0.7);
    ctx.beginPath();
    ctx.ellipse(14, 0, 18, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = rgba(leafColor, 0.16);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function shield(ctx, cx, cy, w, h, fill, trim) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - w / 2, cy - h / 2);
  ctx.lineTo(cx + w / 2, cy - h / 2);
  ctx.lineTo(cx + w / 2, cy + h * 0.08);
  ctx.quadraticCurveTo(cx + w * 0.36, cy + h * 0.38, cx, cy + h / 2);
  ctx.quadraticCurveTo(cx - w * 0.36, cy + h * 0.38, cx - w / 2, cy + h * 0.08);
  ctx.closePath();
  ctx.fillStyle = rgba(fill, 0.16);
  ctx.fill();
  ctx.strokeStyle = rgba(trim, 0.2);
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.34, cy - h * 0.08);
  ctx.lineTo(cx, cy + h * 0.16);
  ctx.lineTo(cx + w * 0.34, cy - h * 0.08);
  ctx.strokeStyle = rgba(trim, 0.22);
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();
}

function archWindow(ctx, cx, cy, w, h, fill, trim) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - w / 2, cy + h / 2);
  ctx.lineTo(cx - w / 2, cy - h * 0.12);
  ctx.quadraticCurveTo(cx - w / 2, cy - h / 2, cx, cy - h / 2);
  ctx.quadraticCurveTo(cx + w / 2, cy - h / 2, cx + w / 2, cy - h * 0.12);
  ctx.lineTo(cx + w / 2, cy + h / 2);
  ctx.closePath();
  ctx.fillStyle = rgba(fill, 0.14);
  ctx.fill();
  ctx.strokeStyle = rgba(trim, 0.19);
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, cy - h / 2 + 8);
  ctx.lineTo(cx, cy + h / 2);
  ctx.moveTo(cx - w / 2, cy);
  ctx.lineTo(cx + w / 2, cy);
  ctx.strokeStyle = rgba(trim, 0.13);
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function drawWingMural(ctx, w, h, pal, wingIndex) {
  const a = pal.accentA;
  const b = pal.accentB;
  const c = pal.accentC;
  const t = pal.trim;
  switch (wingIndex % 8) {
    case 0: // The Brass Aviary
      featherWing(ctx, 34, 336, 270, -0.48, b, t);
      featherWing(ctx, 430, 150, 235, 2.62, a, t);
      featherWing(ctx, 200, 404, 170, -1.28, c, t);
      break;
    case 1: // The Enamel Garden
      vine(ctx, 18, 350, 210, 138, b, b);
      vine(ctx, 440, 320, 250, 150, b, a);
      vine(ctx, 70, 190, 390, 340, b, c);
      for (const [rx, ry, rr, col] of [[92, 268, 22, a], [356, 206, 26, a], [244, 356, 18, c]]) {
        ctx.beginPath();
        ctx.arc(rx, ry, rr, 0, Math.PI * 2);
        ctx.fillStyle = rgba(col, 0.13);
        ctx.fill();
        ctx.strokeStyle = rgba(col, 0.2);
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      break;
    case 2: // The Midnight Menagerie
      ctx.beginPath();
      ctx.arc(114, 238, 92, 0, Math.PI * 2);
      ctx.fillStyle = rgba(b, 0.13);
      ctx.fill();
      ctx.strokeStyle = rgba(c, 0.18);
      ctx.lineWidth = 4;
      ctx.stroke();
      for (const [sx, sy, sr] of [[330, 180, 30], [388, 304, 20], [250, 348, 24], [196, 132, 16]]) {
        starPath(ctx, sx, sy, 5, sr, sr * 0.42);
        ctx.fillStyle = rgba(c, 0.15);
        ctx.fill();
      }
      break;
    case 3: // The Gear Vault
      gear(ctx, 92, 300, 112, 14, rgba(a, 0.11), rgba(t, 0.2), null);
      gear(ctx, 372, 190, 78, 12, rgba(b, 0.11), rgba(t, 0.2), null);
      gear(ctx, 284, 356, 46, 10, rgba(c, 0.1), rgba(t, 0.17), null);
      break;
    case 4: // The Heraldry Hall
      shield(ctx, 112, 262, 136, 160, a, t);
      shield(ctx, 352, 226, 112, 132, b, t);
      shield(ctx, 242, 360, 84, 96, c, t);
      break;
    case 5: // The Curio Cloister
      archWindow(ctx, 88, 258, 92, 190, b, t);
      archWindow(ctx, 366, 238, 104, 206, a, t);
      archWindow(ctx, 232, 318, 76, 140, c, t);
      break;
    case 6: // The Ivory Menagerie
      featherShape(ctx, 108, 292, 220, -0.55, rgba(a, 0.14), rgba(t, 0.2));
      featherShape(ctx, 360, 214, 200, 2.55, rgba(b, 0.14), rgba(t, 0.2));
      featherShape(ctx, 236, 356, 150, -1.2, rgba(c, 0.12), rgba(t, 0.18));
      break;
    default: // The Final Bell
      bellShape(ctx, 108, 262, 150, 168, rgba(a, 0.14), rgba(t, 0.2));
      bellShape(ctx, 356, 236, 112, 126, rgba(b, 0.13), rgba(t, 0.2));
      ctx.beginPath();
      ctx.arc(242, 352, 54, 0, Math.PI * 2);
      ctx.fillStyle = rgba(c, 0.11);
      ctx.fill();
      break;
  }
}

export function drawMural(ctx, w, h, pal, wingIndex, plateNumber) {
  const rng = makeRng(plateNumber);
  ctx.save();
  drawWingMural(ctx, w, h, pal, wingIndex);
  brushStrokes(ctx, w, h, pal, rng);
  ctx.restore();
}

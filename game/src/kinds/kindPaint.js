// Shared painting primitives for the 36 enamel dial motifs.
// Motifs are drawn in a local 36x36 box centred on the dial; r scales that box.
// Helpers accept either (ctx, ...) or (...) while inside motif(), so kind files stay terse.
import { shade } from '../core/color.js';

let activeCtx = null;

function isCtx(value) {
  return value && typeof value === 'object' && typeof value.save === 'function' && typeof value.beginPath === 'function';
}

function withCtx(fn) {
  return function (...args) {
    if (isCtx(args[0])) return fn(...args);
    return fn(activeCtx, ...args);
  };
}

export function dialBase(ctx, x, y, r, opts = {}) {
  const face = opts.face ?? '#f2e6c8';
  const rim = opts.rim ?? '#d9a441';
  const ink = opts.ink ?? '#1a1622';
  ctx.save();
  ctx.beginPath();
  ctx.arc(x + 1.5, y + 2.5, r + 1, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.42)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = rim;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, r - 2.2, 0, Math.PI * 2);
  const faceGrad = ctx.createRadialGradient(x - r * 0.34, y - r * 0.4, r * 0.12, x, y, r - 2.2);
  faceGrad.addColorStop(0, shade(face, 0.22));
  faceGrad.addColorStop(0.55, face);
  faceGrad.addColorStop(1, shade(face, -0.28));
  ctx.fillStyle = faceGrad;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, r - 4.2, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0,0,0,0.24)';
  ctx.lineWidth = 0.9;
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const r0 = r - 6.2;
    const r1 = r - 4.4;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0);
    ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  ctx.restore();
}

export function motif(ctx, x, y, r, draw) {
  const prev = activeCtx;
  activeCtx = ctx;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(r / 18, r / 18);
  draw();
  ctx.restore();
  activeCtx = prev;
}

function _dot(ctx, x, y, r, fill, stroke = null, lw = 1) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

function _line(ctx, x0, y0, x1, y1, color, width = 2, cap = 'round') {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.stroke();
  ctx.restore();
}

function _poly(ctx, pts, fill, stroke = null, lw = 1.2) {
  ctx.beginPath();
  pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

function _star(ctx, cx, cy, points, outer, inner, fill, stroke = null, lw = 1) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    const rr = i % 2 === 0 ? outer : inner;
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  _poly(ctx, pts, fill, stroke, lw);
}

function _petal(ctx, cx, cy, angle, length, width, fill, stroke = null) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.55, -width, length, 0);
  ctx.quadraticCurveTo(length * 0.55, width, 0, 0);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();
}

function _gear(ctx, cx, cy, r, teeth, fill, stroke = null, hole = null) {
  const pts = [];
  const inner = r * 0.76;
  const steps = teeth * 2;
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const rr = i % 2 === 0 ? r : inner;
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  _poly(ctx, pts, fill, stroke, 1.1);
  if (hole) _dot(ctx, cx, cy, r * 0.28, hole);
}

function _hand(ctx, cx, cy, angle, length, color, width = 2.6, tail = 3) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  _line(ctx, -tail, 0, length, 0, color, width);
  _poly(ctx, [[length, 0], [length - 4, -2.6], [length - 4, 2.6]], color);
  ctx.restore();
}

function _crescent(ctx, cx, cy, r, fill, face) {
  _dot(ctx, cx, cy, r, fill);
  _dot(ctx, cx + r * 0.46, cy - r * 0.12, r * 0.86, face);
}

function _ring(ctx, cx, cy, r, stroke, lw = 2, fill = null) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.stroke();
}

function _arcStroke(ctx, cx, cy, r, a0, a1, stroke, lw = 2) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, a0, a1);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function _leaf(ctx, cx, cy, angle, length, width, fill, stroke = null) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.5, -width, length, 0);
  ctx.quadraticCurveTo(length * 0.5, width, 0, 0);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }
  ctx.restore();
}

function _flame(ctx, cx, cy, scale, outer, inner) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.quadraticCurveTo(7, -5, 4, 4);
  ctx.quadraticCurveTo(2, 8, 0, 8);
  ctx.quadraticCurveTo(-2, 8, -4, 4);
  ctx.quadraticCurveTo(-7, -5, 0, -14);
  ctx.closePath();
  ctx.fillStyle = outer;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, -5);
  ctx.quadraticCurveTo(3, 0, 1.5, 5);
  ctx.quadraticCurveTo(0, 6.5, -1.5, 5);
  ctx.quadraticCurveTo(-3, 0, 0, -5);
  ctx.closePath();
  ctx.fillStyle = inner;
  ctx.fill();
  ctx.restore();
}

function _eye(ctx, cx, cy, w, h, white, pupil, slit = false) {
  ctx.beginPath();
  ctx.moveTo(cx - w, cy);
  ctx.quadraticCurveTo(cx, cy - h, cx + w, cy);
  ctx.quadraticCurveTo(cx, cy + h, cx - w, cy);
  ctx.closePath();
  ctx.fillStyle = white;
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  ctx.lineWidth = 1;
  ctx.stroke();
  if (slit) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, w * 0.16, h * 0.62, 0, 0, Math.PI * 2);
    ctx.fillStyle = pupil;
    ctx.fill();
  } else {
    _dot(ctx, cx, cy, h * 0.52, pupil);
  }
}

function _keyhole(ctx, cx, cy, size, fill) {
  _dot(ctx, cx, cy - size * 0.25, size * 0.42, fill);
  _poly(ctx, [[cx - size * 0.22, cy], [cx + size * 0.22, cy], [cx + size * 0.34, cy + size * 0.85], [cx - size * 0.34, cy + size * 0.85]], fill);
}

function _crown(ctx, cx, cy, w, h, fill, stroke = null) {
  const x0 = cx - w / 2;
  const y0 = cy + h / 2;
  _poly(ctx, [[x0, y0], [x0, cy - h * 0.15], [x0 + w * 0.25, cy + h * 0.15], [cx, cy - h * 0.55], [x0 + w * 0.75, cy + h * 0.15], [x0 + w, cy - h * 0.15], [x0 + w, y0]], fill, stroke, 1);
}

function _anchorShape(ctx, cx, cy, size, fill, stroke = null) {
  const s = size;
  _line(ctx, cx, cy - s * 0.72, cx, cy + s * 0.72, fill, 2.4);
  _ring(ctx, cx, cy - s * 0.82, s * 0.18, fill, 2);
  _line(ctx, cx - s * 0.36, cy - s * 0.28, cx + s * 0.36, cy - s * 0.28, fill, 2.2);
  _arcStroke(ctx, cx, cy + s * 0.1, s * 0.62, 0.18, Math.PI - 0.18, fill, 2.4);
  if (stroke) _ring(ctx, cx, cy + s * 0.1, s * 0.62, stroke, 0.8);
}

function _featherShape(ctx, cx, cy, len, angle, fill, stroke = null) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(-len * 0.55, 0);
  ctx.quadraticCurveTo(0, -len * 0.34, len * 0.55, 0);
  ctx.quadraticCurveTo(0, len * 0.34, -len * 0.55, 0);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  _line(ctx, -len * 0.65, 0, len * 0.55, 0, stroke ?? '#2a1d14', 1.1);
  ctx.restore();
}

function _cupShape(ctx, cx, cy, w, h, fill, stroke = null) {
  ctx.beginPath();
  ctx.moveTo(cx - w / 2, cy - h / 2);
  ctx.lineTo(cx - w * 0.36, cy + h / 2);
  ctx.quadraticCurveTo(cx, cy + h * 0.68, cx + w * 0.36, cy + h / 2);
  ctx.lineTo(cx + w / 2, cy - h / 2);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  _ring(ctx, cx + w * 0.62, cy - h * 0.05, w * 0.22, fill, 2);
  _line(ctx, cx - w * 0.62, cy + h * 0.62, cx + w * 0.62, cy + h * 0.62, fill, 2.2);
}

function _bellShape(ctx, cx, cy, w, h, fill, stroke = null) {
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.5, cy + h * 0.42);
  ctx.quadraticCurveTo(cx - w * 0.42, cy - h * 0.35, cx, cy - h * 0.55);
  ctx.quadraticCurveTo(cx + w * 0.42, cy - h * 0.35, cx + w * 0.5, cy + h * 0.42);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  _dot(ctx, cx, cy + h * 0.58, w * 0.15, fill);
}

export const dot = withCtx(_dot);
export const line = withCtx(_line);
export const poly = withCtx(_poly);
export const star = withCtx(_star);
export const petal = withCtx(_petal);
export const gear = withCtx(_gear);
export const hand = withCtx(_hand);
export const crescent = withCtx(_crescent);
export const ring = withCtx(_ring);
export const arcStroke = withCtx(_arcStroke);
export const leaf = withCtx(_leaf);
export const flame = withCtx(_flame);
export const eye = withCtx(_eye);
export const keyhole = withCtx(_keyhole);
export const crown = withCtx(_crown);
export const anchorShape = withCtx(_anchorShape);
export const featherShape = withCtx(_featherShape);
export const cupShape = withCtx(_cupShape);
export const bellShape = withCtx(_bellShape);

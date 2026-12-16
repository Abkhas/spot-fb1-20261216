// Canvas construction and text/shape helpers. No external assets are used.
export function createCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

export function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function fillRoundRect(ctx, x, y, w, h, r, fill) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function strokeRoundRect(ctx, x, y, w, h, r, stroke, lineWidth = 1) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
}

export function setFont(ctx, size, family, weight = 'normal', style = 'normal') {
  ctx.font = `${style} ${weight} ${size}px ${family}`;
}

export function drawText(ctx, text, x, y, opts = {}) {
  const {
    size = 12,
    family = 'Arial, sans-serif',
    weight = 'normal',
    style = 'normal',
    fill = '#ffffff',
    align = 'left',
    baseline = 'alphabetic',
    letterSpacing = 0,
    stroke = null,
    strokeWidth = 2,
    alpha = 1,
  } = opts;
  ctx.save();
  ctx.globalAlpha *= alpha;
  setFont(ctx, size, family, weight, style);
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.fillStyle = fill;
  if (letterSpacing && 'letterSpacing' in ctx) ctx.letterSpacing = `${letterSpacing}px`;
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = strokeWidth;
    ctx.lineJoin = 'round';
    ctx.strokeText(text, x, y);
  }
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function drawSpacedText(ctx, text, x, y, opts = {}) {
  const spacing = opts.letterSpacing ?? 1.5;
  ctx.save();
  setFont(ctx, opts.size ?? 10, opts.family ?? 'Arial, sans-serif', opts.weight ?? 'bold', opts.style ?? 'normal');
  ctx.textBaseline = opts.baseline ?? 'alphabetic';
  ctx.fillStyle = opts.fill ?? '#ffffff';
  ctx.globalAlpha *= opts.alpha ?? 1;
  const chars = [...text];
  let total = 0;
  const widths = chars.map((ch) => {
    const w = ctx.measureText(ch).width;
    total += w + spacing;
    return w;
  });
  total -= spacing;
  let cursor = x;
  if (opts.align === 'center') cursor = x - total / 2;
  else if (opts.align === 'right') cursor = x - total;
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], cursor, y);
    cursor += widths[i] + spacing;
  }
  ctx.restore();
  return total;
}

export function wrapLines(ctx, text, maxWidth, maxLines = 2) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth || !current) {
      current = next;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
}

export function drawPill(ctx, x, y, w, h, opts = {}) {
  const {
    fill = '#0b0d16',
    stroke = '#d9a441',
    lineWidth = 1.5,
    radius = h / 2,
  } = opts;
  fillRoundRect(ctx, x, y, w, h, radius, fill);
  if (stroke) strokeRoundRect(ctx, x, y, w, h, radius, stroke, lineWidth);
}

export function drawDiamond(ctx, x, y, size, fill, stroke = null, lineWidth = 1) {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.lineTo(x + size, y);
  ctx.lineTo(x, y + size);
  ctx.lineTo(x - size, y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

// Draws the 36 kind cards: live mini dial preview, name, category, abbreviation.
import { COLORS, FONT_SANS, FONT_SERIF } from '../core/constants.js';
import { drawSpacedText, drawText, fillRoundRect, strokeRoundRect, wrapLines } from '../core/canvas.js';
import { KINDS } from '../data/kindRegistry.js';
import { PALETTES } from '../data/palettes.js';
import { codexCardRect } from './codexLayout.js';

function drawKindCard(ctx, kind, index) {
  const r = codexCardRect(index);
  const pal = PALETTES[index % PALETTES.length];
  fillRoundRect(ctx, r.x, r.y, r.w, r.h, 7, '#111421');
  strokeRoundRect(ctx, r.x, r.y, r.w, r.h, 7, 'rgba(217,164,65,0.55)', 1.2);

  // Index numeral in the top-right corner.
  drawText(ctx, String(index + 1).padStart(2, '0'), r.x + r.w - 8, r.y + 15, {
    size: 8,
    family: FONT_SANS,
    weight: 'bold',
    fill: 'rgba(155,143,120,0.85)',
    align: 'right',
  });

  // Live mini dial preview.
  const cx = r.x + 41;
  const cy = r.y + 47;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 31, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fill();
  ctx.restore();
  kind.base(ctx, cx, cy, 26.5, pal);

  // Name, wrapped to at most two lines.
  ctx.save();
  ctx.font = `bold 10.6px ${FONT_SANS}`;
  const lines = wrapLines(ctx, kind.name, 72, 2);
  ctx.restore();
  lines.forEach((line, i) => {
    drawText(ctx, line, r.x + 76, r.y + 27 + i * 12.5, {
      size: 10.6,
      family: FONT_SANS,
      weight: 'bold',
      fill: COLORS.cream,
    });
  });

  // Category label.
  drawSpacedText(ctx, kind.category.toUpperCase(), r.x + 76, r.y + 60, {
    size: 7.2,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.gold,
    letterSpacing: 0.8,
  });

  // Abbreviation badge and kind index.
  const bx = r.x + 84;
  const by = r.y + 76;
  ctx.beginPath();
  ctx.arc(bx, by, 9, 0, Math.PI * 2);
  ctx.fillStyle = '#1b1726';
  ctx.fill();
  ctx.strokeStyle = 'rgba(246,215,122,0.75)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  drawText(ctx, kind.abbr, bx, by + 3, {
    size: 7.2,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.goldBright,
    align: 'center',
  });
  drawText(ctx, `KIND ${String(index + 1).padStart(2, '0')}`, r.x + 97, r.y + 79, {
    size: 7.4,
    family: FONT_SANS,
    weight: 'bold',
    fill: 'rgba(155,143,120,0.9)',
  });
}

export function drawCodexCards(ctx) {
  for (let i = 0; i < KINDS.length; i++) drawKindCard(ctx, KINDS[i], i);
}

// Draws all 864 plate thumbnails in a 32x27 grid, each stamped with its red plate numeral.
import { COLORS, FONT_SANS } from '../core/constants.js';
import { drawText } from '../core/canvas.js';
import { PLATES } from '../data/plateIndex.js';
import { SAFE_AREA } from '../core/constants.js';
import { atlasCellRect } from './atlasLayout.js';

function drawThumb(ctx, plate, index) {
  const r = atlasCellRect(index);
  const pal = plate.palette;
  ctx.fillStyle = pal.groundA;
  ctx.fillRect(r.x, r.y, r.w, r.h);

  // Wing stripe on the left edge.
  ctx.fillStyle = pal.trim;
  ctx.globalAlpha = 0.55;
  ctx.fillRect(r.x, r.y, 1.6, r.h);
  ctx.globalAlpha = 1;

  // Miniature dial dots positioned from the plate's anchor layout.
  for (let i = 0; i < plate.anchors.length; i++) {
    const a = plate.anchors[i];
    const tx = r.x + 2 + ((a.x - SAFE_AREA.x) / SAFE_AREA.w) * (r.w - 5);
    const ty = r.y + 2.5 + ((a.y - SAFE_AREA.y) / SAFE_AREA.h) * (r.h - 6);
    ctx.fillStyle = i % 3 === 0 ? pal.accentA : i % 3 === 1 ? pal.accentB : pal.accentC;
    ctx.fillRect(tx, ty, 2, 2);
  }

  // Red plate numeral on a dark backing for contrast.
  ctx.fillStyle = 'rgba(0,0,0,0.74)';
  ctx.fillRect(r.x + 1, r.y + 1, 18, 9.2);
  drawText(ctx, String(plate.number), r.x + 2.4, r.y + 8.1, {
    size: 7.4,
    family: FONT_SANS,
    weight: 'bold',
    fill: COLORS.redBright,
  });

  ctx.strokeStyle = 'rgba(246,215,122,0.28)';
  ctx.lineWidth = 0.8;
  ctx.strokeRect(r.x + 0.4, r.y + 0.4, r.w - 0.8, r.h - 0.8);
}

export function drawAtlasGrid(ctx) {
  for (let i = 0; i < PLATES.length; i++) drawThumb(ctx, PLATES[i], i);
}

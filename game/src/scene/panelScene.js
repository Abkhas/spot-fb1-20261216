// Renders the static painted wall for one panel (base on left, altered on right) into a cache canvas.
import { PANEL_W, PANEL_H } from '../core/constants.js';
import { createCanvas } from '../core/canvas.js';
import { drawBackdrop } from './backdrop.js';

export function renderPanelScene(plate, side) {
  const canvas = createCanvas(PANEL_W, PANEL_H);
  const ctx = canvas.getContext('2d');
  drawBackdrop(ctx, PANEL_W, PANEL_H, plate.palette, plate);

  // Small brass hanging loops above each dial, with chains for the top row.
  for (const anchor of plate.anchors) {
    ctx.save();
    ctx.strokeStyle = 'rgba(0,0,0,0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(anchor.x, anchor.y - anchor.r - 3, 3.2, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = plate.palette.trim;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(anchor.x, anchor.y - anchor.r - 3, 3.2, Math.PI, Math.PI * 2);
    ctx.stroke();
    if (anchor.y < 180) {
      ctx.strokeStyle = 'rgba(217,164,65,0.6)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(anchor.x, 94);
      ctx.lineTo(anchor.x, anchor.y - anchor.r - 6);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Paint each dial: left panel is the true wall, right panel is the altered wall.
  for (const anchor of plate.anchors) {
    const kind = anchor.kind;
    if (side === 'left') kind.base(ctx, anchor.x, anchor.y, anchor.r, plate.palette);
    else kind.altered(ctx, anchor.x, anchor.y, anchor.r, plate.palette);
    // Enamel highlight arc.
    ctx.save();
    ctx.beginPath();
    ctx.arc(anchor.x, anchor.y, anchor.r - 3.2, Math.PI * 1.08, Math.PI * 1.42);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  }

  // Warm glass sheen across the wall.
  const sheen = ctx.createLinearGradient(0, 60, PANEL_W, PANEL_H);
  sheen.addColorStop(0, 'rgba(255,238,190,0.055)');
  sheen.addColorStop(0.45, 'rgba(255,238,190,0)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.12)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  return canvas;
}

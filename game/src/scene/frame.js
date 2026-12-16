// Double gold frame, corner ornaments, and lower-border plaque for a panel.
import { COLORS } from '../core/constants.js';
import { drawCornerOrnament } from './ornaments.js';
import { drawPlaque } from './plaque.js';

export function drawPanelFrame(ctx, x, y, w, h, plaqueText, accent = COLORS.gold) {
  ctx.save();
  // Outer frame: 6px gold band.
  ctx.strokeStyle = 'rgba(0,0,0,0.65)';
  ctx.lineWidth = 9;
  ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 6;
  ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
  ctx.strokeStyle = 'rgba(255,238,170,0.55)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(x + 6, y + 6, w - 12, h - 12);

  // Inner hairline frame.
  ctx.strokeStyle = 'rgba(246,215,122,0.72)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 11, y + 11, w - 22, h - 22);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 14, y + 14, w - 28, h - 28);

  // Corner filigree, mirrored on all four corners.
  const inset = 15;
  drawCornerOrnament(ctx, x + inset, y + inset, 1, 1, accent, COLORS.goldBright);
  drawCornerOrnament(ctx, x + w - inset, y + inset, -1, 1, accent, COLORS.goldBright);
  drawCornerOrnament(ctx, x + inset, y + h - inset, 1, -1, accent, COLORS.goldBright);
  drawCornerOrnament(ctx, x + w - inset, y + h - inset, -1, -1, accent, COLORS.goldBright);
  ctx.restore();

  drawPlaque(ctx, x + w / 2, y + h, plaqueText, accent);
}

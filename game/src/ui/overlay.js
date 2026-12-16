// Full-screen framed backdrop for win and lose overlays.
import { COLORS, W, H } from '../core/constants.js';
import { drawCornerOrnament } from '../scene/ornaments.js';

export function drawOverlayBackdrop(ctx, accent = COLORS.gold) {
  ctx.save();
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0b0b14');
  g.addColorStop(0.5, '#07070d');
  g.addColorStop(1, '#040408');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Faint giant gear watermark behind the panel.
  ctx.globalAlpha = 0.06;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(512, 320, 260, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(512, 320, 190, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(512 + Math.cos(a) * 260, 320 + Math.sin(a) * 260);
    ctx.lineTo(512 + Math.cos(a) * 284, 320 + Math.sin(a) * 284);
    ctx.stroke();
  }
  ctx.restore();

  // Double gold frame.
  ctx.save();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 5;
  ctx.strokeRect(30, 30, W - 60, H - 60);
  ctx.strokeStyle = 'rgba(246,215,122,0.7)';
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  ctx.lineWidth = 1;
  ctx.strokeRect(44, 44, W - 88, H - 88);
  drawCornerOrnament(ctx, 52, 52, 1, 1, accent, COLORS.goldBright);
  drawCornerOrnament(ctx, W - 52, 52, -1, 1, accent, COLORS.goldBright);
  drawCornerOrnament(ctx, 52, H - 52, 1, -1, accent, COLORS.goldBright);
  drawCornerOrnament(ctx, W - 52, H - 52, -1, -1, accent, COLORS.goldBright);
  ctx.restore();
}

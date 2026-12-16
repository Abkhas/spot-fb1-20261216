// 2.2x loupe lens drawn over the hovered panel using the cached panel scene.
import { COLORS, LOUPE_RADIUS, LOUPE_SCALE, PANEL_W, PANEL_H } from '../core/constants.js';
import { drawText } from '../core/canvas.js';

export function drawLoupeLens(ctx, state, panelCanvas, panelX, panelY) {
  if (!state.loupeOn || !state.mouse.panel || !panelCanvas) return;
  const mx = state.mouse.x;
  const my = state.mouse.y;
  const r = LOUPE_RADIUS;
  if (mx < panelX - r * 0.2 || mx > panelX + PANEL_W + r * 0.2) return;
  if (my < panelY - r * 0.2 || my > panelY + PANEL_H + r * 0.2) return;

  const localX = mx - panelX;
  const localY = my - panelY;
  const srcSize = (r * 2) / LOUPE_SCALE;
  const sx = Math.max(0, Math.min(PANEL_W - srcSize, localX - srcSize / 2));
  const sy = Math.max(0, Math.min(PANEL_H - srcSize, localY - srcSize / 2));

  ctx.save();
  // Drop shadow under the lens.
  ctx.beginPath();
  ctx.arc(mx + 3, my + 5, r + 4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(mx, my, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#08080e';
  ctx.fillRect(mx - r, my - r, r * 2, r * 2);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(panelCanvas, sx, sy, srcSize, srcSize, mx - r, my - r, r * 2, r * 2);

  // Glass glare.
  const glare = ctx.createLinearGradient(mx - r, my - r, mx + r, my + r);
  glare.addColorStop(0, 'rgba(255,255,255,0.20)');
  glare.addColorStop(0.35, 'rgba(255,255,255,0.02)');
  glare.addColorStop(1, 'rgba(0,0,0,0.10)');
  ctx.fillStyle = glare;
  ctx.fillRect(mx - r, my - r, r * 2, r * 2);
  ctx.restore();

  // Brass rim and inner hairline.
  ctx.save();
  ctx.beginPath();
  ctx.arc(mx, my, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0,0,0,0.7)';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(mx, my, r, 0, Math.PI * 2);
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 4.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(mx, my, r - 5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(246,215,122,0.65)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Scale tag under the lens.
  const tagW = 82;
  const tagH = 20;
  const tx = mx - tagW / 2;
  const ty = my + r + 8;
  ctx.fillStyle = 'rgba(8,8,14,0.92)';
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(tx, ty, tagW, tagH, 10);
  ctx.fill();
  ctx.stroke();
  drawText(ctx, '2.2× LOUPE', mx, ty + 13.5, {
    size: 9.5,
    family: 'Arial, sans-serif',
    weight: 'bold',
    fill: COLORS.goldBright,
    align: 'center',
  });
  ctx.restore();
}

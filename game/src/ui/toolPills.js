// Two footer tool pills: lamp (H, -10s, lavender) and loupe (Z, 2.2x).
import { COLORS, FONT_SANS } from '../core/constants.js';
import { drawText, fillRoundRect, strokeRoundRect } from '../core/canvas.js';

function drawPill(ctx, x, y, w, h, opts) {
  const { key, label, active, accent } = opts;
  fillRoundRect(ctx, x, y, w, h, 13.5, active ? 'rgba(30,26,48,0.95)' : '#0c0e18');
  strokeRoundRect(ctx, x, y, w, h, 13.5, active ? accent : 'rgba(217,164,65,0.75)', active ? 1.8 : 1.4);
  // Key cap.
  fillRoundRect(ctx, x + 6, y + 4.5, 19, 18, 4, active ? accent : '#1b1726');
  strokeRoundRect(ctx, x + 6, y + 4.5, 19, 18, 4, active ? accent : 'rgba(246,215,122,0.65)', 1);
  drawText(ctx, key, x + 15.5, y + 17.5, {
    size: 11,
    family: FONT_SANS,
    weight: 'bold',
    fill: active ? '#12101a' : COLORS.goldBright,
    align: 'center',
  });
  drawText(ctx, label, x + 31, y + 18, {
    size: 10.2,
    family: FONT_SANS,
    weight: 'bold',
    fill: active ? accent : COLORS.cream,
  });
}

export function drawToolPills(ctx, state) {
  drawPill(ctx, 686, 529, 144, 27, {
    key: 'H',
    label: 'LAMP −10s',
    active: state.lampLeft > 0,
    accent: COLORS.lavender,
  });
  drawPill(ctx, 836, 529, 145, 27, {
    key: 'Z',
    label: 'LOUPE 2.2×',
    active: state.loupeOn,
    accent: COLORS.goldBright,
  });
}

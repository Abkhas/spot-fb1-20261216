import { dialBase, motif, dot, line } from './kindPaint.js';

function scarab(ctx, spots, shell) {
  ctx.beginPath();
  ctx.ellipse(0, 1, 7.5, 10, 0, 0, Math.PI * 2);
  ctx.fillStyle = shell;
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  line(0, -8, 0, 10, '#0e1a22', 1.4);
  dot(0, -10, 3.2, '#0e1a22');
  line(-3, -12, -6, -15, '#f6d77a', 1.6);
  line(3, -12, 6, -15, '#f6d77a', 1.6);
  const ys = spots === 3 ? [-2, 3, 7] : [-2, 5];
  ys.forEach((yy) => {
    dot(-3.2, yy, 1.9, '#f6d77a');
    dot(3.2, yy, 1.9, '#f6d77a');
  });
}

export default {
  id: 'scarab-shell',
  name: 'Scarab Shell',
  abbr: 'SS',
  category: 'Creature',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#10262a', rim: pal.trim });
    motif(ctx, x, y, r, () => scarab(ctx, 3, '#2fb6a8'));
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#10262a', rim: pal.trim });
    motif(ctx, x, y, r, () => scarab(ctx, 2, '#e5484d'));
  },
};

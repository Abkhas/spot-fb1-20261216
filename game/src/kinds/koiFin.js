import { dialBase, motif, dot, poly, leaf } from './kindPaint.js';

function koi(ctx, body, tail) {
  ctx.beginPath();
  ctx.ellipse(-2, 0, 9, 5.5, -0.2, 0, Math.PI * 2);
  ctx.fillStyle = body;
  ctx.fill();
  poly(ctx, [[6, 0], [12, -6], [11, 0], [12, 6]], tail);
  leaf(-1, -4, -1.2, 5, 2.6, tail);
  dot(-7, -1, 1.4, '#101018');
  dot(-2, 1, 2, '#fff3bf');
}

export default {
  id: 'koi-fin',
  name: 'Koi Fin',
  abbr: 'KF',
  category: 'Creature',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#10233a', rim: pal.trim });
    motif(ctx, x, y, r, () => koi(ctx, '#ff8a4b', '#ff4d4d'));
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#10233a', rim: pal.trim });
    motif(ctx, x, y, r, () => koi(ctx, '#ffd66b', '#5b8def'));
  },
};

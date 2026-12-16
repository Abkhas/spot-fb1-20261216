import { dialBase, motif, dot, poly } from './kindPaint.js';

function die(ctx, pips, face, pipColor) {
  poly(ctx, [[-10, -10], [10, -10], [10, 10], [-10, 10]], face, '#f6d77a', 1.6);
  const spots = {
    3: [[-5, -5], [0, 0], [5, 5]],
    4: [[-5, -5], [5, -5], [-5, 5], [5, 5]],
  };
  spots[pips].forEach(([px, py]) => dot(px, py, 2.1, pipColor));
}

export default {
  id: 'dice-pip',
  name: 'Dice Pip',
  abbr: 'DP',
  category: 'Curio',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#16241c', rim: pal.trim });
    motif(ctx, x, y, r, () => die(ctx, 3, '#f4ead2', '#e5484d'));
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#16241c', rim: pal.trim });
    motif(ctx, x, y, r, () => die(ctx, 4, '#f4ead2', '#3f6fd6'));
  },
};

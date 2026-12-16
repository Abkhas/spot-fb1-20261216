import { dialBase, motif, dot, poly, ring } from './kindPaint.js';

export default {
  id: 'seal-ribbon',
  name: 'Seal Ribbon',
  abbr: 'SL',
  category: 'Emblem',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#241820', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      poly(ctx, [[-6, 1], [-8, 12], [-2, 9], [0, 12], [1, 2]], '#ff5a5f');
      poly(ctx, [[6, 1], [8, 12], [2, 9], [0, 12], [-1, 2]], '#ff5a5f');
      dot(0, -3, 7, '#e5484d', 'rgba(0,0,0,0.35)', 1.2);
      ring(0, -3, 4, '#f6d77a', 1.4);
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#241820', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      poly(ctx, [[0, 1], [2, 12], [-2, 9], [-4, 12], [-1, 2]], '#5b8def');
      dot(0, -3, 7, '#3f6fd6', 'rgba(0,0,0,0.35)', 1.2);
      ring(0, -3, 4, '#f6d77a', 1.4);
    });
  },
};

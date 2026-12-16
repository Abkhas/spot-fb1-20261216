import { dialBase, motif, leaf, line } from './kindPaint.js';

export default {
  id: 'fern-frond',
  name: 'Fern Frond',
  abbr: 'FF',
  category: 'Botanical',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#12261e', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      line(-2, 11, -2, -11, '#6ee08a', 2);
      for (let i = 0; i < 4; i++) {
        const yy = 7 - i * 5;
        leaf(-2, yy, -0.55, 8 - i * 0.8, 2.8, '#7bd88f');
        leaf(-2, yy, Math.PI + 0.55, 8 - i * 0.8, 2.8, '#a4e8a8');
      }
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#12261e', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      line(2, 11, 2, -11, '#6ee08a', 2);
      for (let i = 0; i < 4; i++) {
        const yy = 7 - i * 5;
        leaf(2, yy, -0.55, 8 - i * 0.8, 2.8, '#f6d77a');
        leaf(2, yy, Math.PI + 0.55, 8 - i * 0.8, 2.8, '#ff8a5b');
      }
    });
  },
};

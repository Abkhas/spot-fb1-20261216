import { dialBase, motif, leaf, line } from './kindPaint.js';

export default {
  id: 'ivy-curl',
  name: 'Ivy Curl',
  abbr: 'IC',
  category: 'Botanical',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#12261c', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      line(-9, 8, 6, -7, '#7bd88f', 2.2);
      leaf(-2, 2, -0.7, 8, 4, '#7bd88f');
      leaf(3, -3, -1.9, 8, 4, '#5fbf78');
      leaf(-5, -3, 0.9, 7, 3.6, '#a4e8a8');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#12261c', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      line(9, 8, -6, -7, '#7bd88f', 2.2);
      leaf(2, 2, Math.PI + 0.7, 8, 4, '#7bd88f');
      leaf(-3, -3, Math.PI + 1.9, 8, 4, '#5fbf78');
      leaf(5, -3, Math.PI - 0.9, 7, 3.6, '#a4e8a8');
    });
  },
};

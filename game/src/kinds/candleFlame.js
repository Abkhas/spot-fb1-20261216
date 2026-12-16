import { dialBase, motif, flame, line } from './kindPaint.js';

export default {
  id: 'candle-flame',
  name: 'Candle Flame',
  abbr: 'CF',
  category: 'Curio',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#2a1a12', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      line(0, 2, 0, 12, '#f4ead2', 4);
      flame(ctx, 0, -3, 0.9, '#ffd66b', '#ff8a5b');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#2a1a12', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      line(0, 2, 0, 12, '#5fd6ff', 4);
      flame(ctx, 0, 1, 0.55, '#5fd6ff', '#e8fbff');
    });
  },
};

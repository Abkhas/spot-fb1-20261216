import { dialBase, motif, dot, line } from './kindPaint.js';

export default {
  id: 'pendulum-bob',
  name: 'Pendulum Bob',
  abbr: 'PB',
  category: 'Mechanism',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1c1a2a', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      line(0, -12, -7, 5, '#d9a441', 2.2);
      dot(-7, 5, 4.8, '#f6d77a', 'rgba(0,0,0,0.35)', 1);
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1c1a2a', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      line(0, -12, 7, 5, '#d9a441', 2.2);
      dot(7, 5, 4.8, '#ff5a5f', 'rgba(0,0,0,0.35)', 1);
    });
  },
};

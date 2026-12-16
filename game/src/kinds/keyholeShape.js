import { dialBase, motif, keyhole, poly, dot } from './kindPaint.js';

export default {
  id: 'keyhole-shape',
  name: 'Keyhole Shape',
  abbr: 'KS',
  category: 'Mechanism',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#2a2014', rim: pal.trim });
    motif(ctx, x, y, r, () => keyhole(ctx, 0, -1, 9, '#f6d77a'));
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#2a2014', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      poly(ctx, [[0, -12], [7, 0], [0, 12], [-7, 0]], '#5fd6ff', 'rgba(0,0,0,0.35)', 1.2);
      dot(0, 0, 2.4, '#2a2014');
    });
  },
};

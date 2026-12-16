import { dialBase, motif, poly, line, dot } from './kindPaint.js';

export default {
  id: 'hourglass-sand',
  name: 'Hourglass Sand',
  abbr: 'HS',
  category: 'Emblem',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#2a1e12', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      line(-7, -11, 7, -11, '#f6d77a', 2.2);
      line(-7, 11, 7, 11, '#f6d77a', 2.2);
      poly(ctx, [[-6, -10], [6, -10], [1, 0], [-1, 0]], '#f6d77a');
      poly(ctx, [[-1, 0], [1, 0], [6, 10], [-6, 10]], 'rgba(246,215,122,0.25)');
      dot(0, 6, 2.2, '#ff8a5b');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#2a1e12', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      line(-7, -11, 7, -11, '#5fd6ff', 2.2);
      line(-7, 11, 7, 11, '#5fd6ff', 2.2);
      poly(ctx, [[-6, -10], [6, -10], [1, 0], [-1, 0]], 'rgba(95,214,255,0.25)');
      poly(ctx, [[-1, 0], [1, 0], [6, 10], [-6, 10]], '#ff5a5f');
      dot(0, -5, 2.2, '#ff5a5f');
    });
  },
};

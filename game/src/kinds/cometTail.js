import { dialBase, motif, dot, line } from './kindPaint.js';

export default {
  id: 'comet-tail',
  name: 'Comet Tail',
  abbr: 'CT',
  category: 'Celestial',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#101d33', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      dot(-4, 4, 4.2, '#ffd66b');
      line(-1, 1, 9, -9, '#ff8a5b', 2.6);
      line(-3, 2, 5, -10, '#f6d77a', 1.8);
      line(0, 5, 10, -3, '#ff8a5b', 1.8);
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#101d33', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      dot(-4, 4, 4.2, '#ffd66b');
      line(-6, 1, -10, -8, '#5fd6ff', 2.4);
      dot(6, -5, 1.8, '#5fd6ff');
    });
  },
};

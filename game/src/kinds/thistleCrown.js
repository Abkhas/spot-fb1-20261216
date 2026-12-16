import { dialBase, motif, poly, line, dot } from './kindPaint.js';

function thistle(ctx, color, stem) {
  line(0, 4, 0, 12, stem, 2);
  poly(ctx, [[0, -11], [5, -3], [4, 4], [-4, 4], [-5, -3]], color, 'rgba(0,0,0,0.25)', 1);
  line(-5, -5, -8, -8, color, 1.8);
  line(5, -5, 8, -8, color, 1.8);
  dot(0, 6, 2, color);
}

export default {
  id: 'thistle-crown',
  name: 'Thistle Crown',
  abbr: 'TC',
  category: 'Botanical',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1c1630', rim: pal.trim });
    motif(ctx, x, y, r, () => thistle(ctx, '#b07cff', '#5f8f58'));
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1c1630', rim: pal.trim });
    motif(ctx, x, y, r, () => thistle(ctx, '#f6d77a', '#c05a3a'));
  },
};

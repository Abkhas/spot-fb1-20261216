import { dialBase, motif, ring, dot } from './kindPaint.js';

export default {
  id: 'eclipse-ring',
  name: 'Eclipse Ring',
  abbr: 'ER',
  category: 'Celestial',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#141225', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      ring(0, 0, 8.5, '#f6d77a', 3.2);
      dot(0, 0, 5.6, '#0b0a16');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#141225', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      ring(0, 0, 8.5, '#ff5a5f', 3.2);
      dot(0, 0, 5.6, '#ffd66b');
      dot(0, 0, 2.4, '#fff6d8');
    });
  },
};

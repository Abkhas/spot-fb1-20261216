import { dialBase, motif, star, dot } from './kindPaint.js';

export default {
  id: 'star-count',
  name: 'Star Count',
  abbr: 'SC',
  category: 'Celestial',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1a1738', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      star(-6, -4, 5, 5.2, 2.2, '#f6d77a');
      star(6, -5, 5, 4.4, 1.9, '#f6d77a');
      star(0, 6, 5, 5.6, 2.4, '#ff8a5b');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1a1738', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      star(-6, -4, 5, 5.2, 2.2, '#f6d77a');
      star(6, -5, 5, 4.4, 1.9, '#f6d77a');
      dot(0, 6, 1.7, '#7aa7ff');
    });
  },
};

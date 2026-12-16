import { dialBase, motif, poly, ring, dot } from './kindPaint.js';

export default {
  id: 'compass-needle',
  name: 'Compass Needle',
  abbr: 'CN',
  category: 'Emblem',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#101c2e', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      ring(0, 0, 10.5, '#d9a441', 1.6);
      poly(ctx, [[0, -11], [4, 0], [0, 1.5], [-4, 0]], '#ff4d5a');
      poly(ctx, [[0, 11], [4, 0], [0, -1.5], [-4, 0]], '#f4ead2');
      dot(0, 0, 1.8, '#101018');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#101c2e', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      ring(0, 0, 10.5, '#d9a441', 1.6);
      poly(ctx, [[11, 0], [0, 4], [-1.5, 0], [0, -4]], '#5b8def');
      poly(ctx, [[-11, 0], [0, 4], [1.5, 0], [0, -4]], '#f4ead2');
      dot(0, 0, 1.8, '#101018');
    });
  },
};

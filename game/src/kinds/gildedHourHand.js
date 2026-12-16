import { dialBase, motif, hand, dot } from './kindPaint.js';

export default {
  id: 'gilded-hour-hand',
  name: 'Gilded Hour Hand',
  abbr: 'GH',
  category: 'Celestial',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#16294a', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      hand(0, 0, -Math.PI / 2, 11, '#f6d77a', 3.2);
      dot(0, 0, 2.2, '#e5484d');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#16294a', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      hand(0, 0, 0, 11, '#f6d77a', 3.2);
      dot(0, 0, 2.2, '#e5484d');
    });
  },
};

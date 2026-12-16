import { dialBase, motif, crescent, dot } from './kindPaint.js';

export default {
  id: 'moon-phase',
  name: 'Moon Phase',
  abbr: 'MP',
  category: 'Celestial',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1c2140', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      crescent(0, 0, 9, '#f6d77a', '#1c2140');
      dot(-5, -5, 1.2, '#fff3bf');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1c2140', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      dot(0, 0, 9, '#f6d77a');
      dot(-3, -3, 2.2, '#c9a24a');
      dot(4, 2, 1.8, '#c9a24a');
      dot(1, 5, 1.2, '#c9a24a');
    });
  },
};

import { dialBase, motif, cupShape, star, crescent } from './kindPaint.js';

export default {
  id: 'teacup-star',
  name: 'Teacup Star',
  abbr: 'TS',
  category: 'Curio',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#231a28', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      cupShape(ctx, -2, 0, 18, 14, '#f4ead2', 'rgba(0,0,0,0.35)');
      star(-3, 0, 5, 4.6, 2, '#f6d77a');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#231a28', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      cupShape(ctx, -2, 0, 18, 14, '#5fd6c8', 'rgba(0,0,0,0.35)');
      crescent(-3, 0, 4.6, '#f6d77a', '#5fd6c8');
    });
  },
};

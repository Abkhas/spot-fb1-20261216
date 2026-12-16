import { dialBase, motif, eye, ring } from './kindPaint.js';

export default {
  id: 'eye-locket',
  name: 'Eye Locket',
  abbr: 'EL',
  category: 'Curio',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1c1a2e', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      ring(0, 0, 11, '#f6d77a', 2);
      eye(ctx, 0, 0, 8, 5.5, '#f4ead2', '#ff4d5a', false);
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1c1a2e', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      ring(0, 0, 11, '#5fd6ff', 2);
      eye(ctx, 0, 0, 8, 5.5, '#f4ead2', '#3f6fd6', true);
    });
  },
};

import { dialBase, motif, featherShape, dot } from './kindPaint.js';

export default {
  id: 'crane-feather',
  name: 'Crane Feather',
  abbr: 'CR',
  category: 'Creature',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1a2138', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      featherShape(ctx, 0, 0, 22, -0.6, '#f4ead2', '#8a7a5a');
      dot(6, -4, 1.6, '#e5484d');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1a2138', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      featherShape(ctx, 0, 0, 22, -0.6, '#ff5a5f', '#7a1a1a');
      dot(-5, 4, 1.8, '#f6d77a');
    });
  },
};

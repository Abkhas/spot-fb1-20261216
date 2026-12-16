import { dialBase, motif, bellShape, dot } from './kindPaint.js';

export default {
  id: 'bell-clapper',
  name: 'Bell Clapper',
  abbr: 'BC',
  category: 'Emblem',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1c1a2e', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      bellShape(ctx, 0, -1, 22, 20, '#f6d77a', 'rgba(0,0,0,0.35)');
      dot(0, 10, 2.6, '#e5484d');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1c1a2e', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      bellShape(ctx, 0, -1, 22, 20, '#5fd6c8', 'rgba(0,0,0,0.35)');
      dot(-5, 10, 2.6, '#ff5a5f');
    });
  },
};

import { dialBase, motif, poly, dot, line } from './kindPaint.js';

export default {
  id: 'escapement-pawl',
  name: 'Escapement Pawl',
  abbr: 'EP',
  category: 'Mechanism',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#201a12', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      poly(ctx, [[-8, 7], [2, 7], [8, -8], [3, -9]], '#f6d77a', 'rgba(0,0,0,0.35)', 1.2);
      dot(-5, 4, 2.4, '#e5484d');
      line(-10, -3, 10, -3, 'rgba(246,215,122,0.5)', 1.2);
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#201a12', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      poly(ctx, [[-8, -7], [2, -7], [8, 8], [3, 9]], '#5fd6ff', 'rgba(0,0,0,0.35)', 1.2);
      dot(-5, -4, 2.4, '#f6d77a');
      line(-10, 3, 10, 3, 'rgba(95,214,255,0.5)', 1.2);
    });
  },
};

import { dialBase, motif, arcStroke, line } from './kindPaint.js';

export default {
  id: 'spring-coil',
  name: 'Spring Coil',
  abbr: 'SP',
  category: 'Mechanism',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#141c2a', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      for (let i = 0; i < 3; i++) {
        const yy = -8 + i * 5.5;
        arcStroke(ctx, 0, yy, 8, Math.PI, Math.PI * 2, '#f6d77a', 2.4);
      }
      line(-8, 9, 8, 9, '#f6d77a', 2.2);
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#141c2a', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      for (let i = 0; i < 4; i++) {
        const yy = -9 + i * 4.4;
        arcStroke(ctx, 0, yy, 7, Math.PI, Math.PI * 2, '#5fd6ff', 2.2);
      }
      line(-7, 9, 7, 9, '#5fd6ff', 2.2);
    });
  },
};

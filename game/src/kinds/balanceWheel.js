import { dialBase, motif, ring, line, dot } from './kindPaint.js';

export default {
  id: 'balance-wheel',
  name: 'Balance Wheel',
  abbr: 'BW',
  category: 'Mechanism',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#141a28', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      ring(0, 0, 10, '#f6d77a', 2.4);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        line(0, 0, Math.cos(a) * 9, Math.sin(a) * 9, '#f6d77a', 2);
      }
      dot(0, 0, 2.6, '#e5484d');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#141a28', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      ring(0, 0, 10, '#ff8a5b', 2.4);
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
        line(0, 0, Math.cos(a) * 9, Math.sin(a) * 9, '#ff8a5b', 2);
      }
      dot(0, 0, 2.6, '#5fd6ff');
    });
  },
};

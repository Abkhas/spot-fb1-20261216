import { dialBase, motif, gear } from './kindPaint.js';

export default {
  id: 'gear-teeth',
  name: 'Gear Teeth',
  abbr: 'GT',
  category: 'Mechanism',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#2a2118', rim: pal.trim });
    motif(ctx, x, y, r, () => gear(ctx, 0, 0, 11, 8, '#f6d77a', 'rgba(0,0,0,0.35)', '#2a2118'));
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#2a2118', rim: pal.trim });
    motif(ctx, x, y, r, () => gear(ctx, 0, 0, 11, 6, '#ff8a5b', 'rgba(0,0,0,0.35)', '#2a2118'));
  },
};

import { dialBase, motif, leaf, line } from './kindPaint.js';

function clover(ctx, count, color) {
  for (let i = 0; i < count; i++) {
    const a = -Math.PI / 2 + (i / count) * Math.PI * 2;
    leaf(0, 0, a, 10, 5.2, color, 'rgba(0,0,0,0.25)');
  }
  line(0, 0, 0, 11, '#3f8f58', 1.8);
}

export default {
  id: 'clover-leaf',
  name: 'Clover Leaf',
  abbr: 'CL',
  category: 'Botanical',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#152a1c', rim: pal.trim });
    motif(ctx, x, y, r, () => clover(ctx, 3, '#6ee08a'));
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#152a1c', rim: pal.trim });
    motif(ctx, x, y, r, () => clover(ctx, 4, '#f6d77a'));
  },
};

import { dialBase, motif, petal, dot } from './kindPaint.js';

function rose(ctx, color, center) {
  for (let i = 0; i < 5; i++) petal(ctx, 0, 0, (i / 5) * Math.PI * 2, 11, 5.2, color, 'rgba(0,0,0,0.28)');
  dot(0, 0, 3.6, center);
  dot(0, 0, 1.6, '#fff3bf');
}

export default {
  id: 'enamel-rose',
  name: 'Enamel Rose',
  abbr: 'EN',
  category: 'Botanical',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#16261f', rim: pal.trim });
    motif(ctx, x, y, r, () => rose(ctx, '#ff4d6d', '#d92b4b'));
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#16261f', rim: pal.trim });
    motif(ctx, x, y, r, () => rose(ctx, '#5b8def', '#2f5fc4'));
  },
};

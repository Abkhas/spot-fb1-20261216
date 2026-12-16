import { dialBase, motif, anchorShape } from './kindPaint.js';

export default {
  id: 'anchor-fluke',
  name: 'Anchor Fluke',
  abbr: 'AF',
  category: 'Emblem',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#12243a', rim: pal.trim });
    motif(ctx, x, y, r, () => anchorShape(ctx, 0, 0, 11, '#f6d77a'));
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#12243a', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      ctx.save();
      ctx.rotate(Math.PI);
      anchorShape(ctx, 0, 0, 11, '#ff5a5f');
      ctx.restore();
    });
  },
};

import { dialBase, motif, featherShape, line } from './kindPaint.js';

export default {
  id: 'feather-quill',
  name: 'Feather Quill',
  abbr: 'FQ',
  category: 'Curio',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#12202e', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      featherShape(ctx, -1, 0, 22, -0.85, '#f4ead2', '#8a7a5a');
      line(8, 8, 12, 12, '#f6d77a', 2);
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#12202e', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      featherShape(ctx, 1, 0, 22, 0.85, '#ff8a5b', '#7a2a1a');
      line(-8, 8, -12, 12, '#5fd6ff', 2);
    });
  },
};

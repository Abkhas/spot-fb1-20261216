import { dialBase, motif, crown, dot } from './kindPaint.js';

export default {
  id: 'crown-jewel',
  name: 'Crown Jewel',
  abbr: 'CJ',
  category: 'Emblem',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#2a141c', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      crown(ctx, 0, 2, 22, 14, '#f6d77a', 'rgba(0,0,0,0.35)');
      dot(0, 3, 3.2, '#ff4d5a');
      dot(-7, 5, 1.6, '#5fd6ff');
      dot(7, 5, 1.6, '#5fd6ff');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#2a141c', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      crown(ctx, 0, 2, 22, 14, '#f6d77a', 'rgba(0,0,0,0.35)');
      dot(0, 3, 3.2, '#56d68b');
      dot(-7, 5, 1.6, '#ff5a5f');
      dot(7, 5, 1.6, '#ff5a5f');
    });
  },
};

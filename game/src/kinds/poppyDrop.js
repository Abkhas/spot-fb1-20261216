import { dialBase, motif, petal, dot } from './kindPaint.js';

export default {
  id: 'poppy-drop',
  name: 'Poppy Drop',
  abbr: 'PD',
  category: 'Botanical',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#2a1414', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      for (let i = 0; i < 4; i++) petal(ctx, 0, 0, (i / 4) * Math.PI * 2 + 0.4, 11, 5.6, '#ff5a4f', 'rgba(0,0,0,0.25)');
      dot(0, 0, 3.2, '#1a1014');
      dot(0, 0, 1.4, '#f6d77a');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#2a1414', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      for (let i = 0; i < 3; i++) petal(ctx, 0, 0, (i / 3) * Math.PI * 2 + 0.4, 11, 5.6, '#ff5a4f', 'rgba(0,0,0,0.25)');
      dot(0, 0, 3.2, '#1a1014');
      dot(0, 0, 1.4, '#5fd6ff');
    });
  },
};

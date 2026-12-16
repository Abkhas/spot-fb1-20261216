import { dialBase, motif, dot, line } from './kindPaint.js';

function rays(ctx, count, color, inner, outer, width) {
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    line(ctx, Math.cos(a) * inner, Math.sin(a) * inner, Math.cos(a) * outer, Math.sin(a) * outer, color, width);
  }
}

export default {
  id: 'sunburst-rays',
  name: 'Sunburst Rays',
  abbr: 'SR',
  category: 'Celestial',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#3a2410', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      rays(ctx, 8, '#ffd66b', 5.5, 11.5, 2.2);
      dot(0, 0, 4.4, '#ff8a5b');
      dot(0, 0, 2.2, '#ffe9a8');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#3a2410', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      rays(ctx, 5, '#ffd66b', 5.5, 11.5, 2.2);
      dot(0, 0, 4.4, '#5fd6ff');
      dot(0, 0, 2.2, '#e8fbff');
    });
  },
};

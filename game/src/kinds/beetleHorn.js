import { dialBase, motif, dot, line, poly } from './kindPaint.js';

function beetle(ctx, hornUp, shell) {
  ctx.beginPath();
  ctx.ellipse(0, 3, 7, 9, 0, 0, Math.PI * 2);
  ctx.fillStyle = shell;
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  line(0, -5, 0, 10, '#12202a', 1.3);
  dot(0, -7, 3, '#12202a');
  if (hornUp) {
    poly(ctx, [[-2, -9], [0, -16], [2, -9]], '#f6d77a');
  } else {
    poly(ctx, [[-2, -8], [0, -2], [2, -8]], '#f6d77a');
  }
  dot(-3.2, 2, 1.8, '#f6d77a');
  dot(3.2, 2, 1.8, '#f6d77a');
}

export default {
  id: 'beetle-horn',
  name: 'Beetle Horn',
  abbr: 'BH',
  category: 'Creature',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#14231c', rim: pal.trim });
    motif(ctx, x, y, r, () => beetle(ctx, true, '#3f9f6f'));
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#14231c', rim: pal.trim });
    motif(ctx, x, y, r, () => beetle(ctx, false, '#7a5bd6'));
  },
};

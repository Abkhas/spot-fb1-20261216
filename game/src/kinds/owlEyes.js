import { dialBase, motif, dot, line, poly } from './kindPaint.js';

function owl(ctx, leftEye, rightEye, iris) {
  poly(ctx, [[-10, -6], [-4, -11], [0, -6], [4, -11], [10, -6], [8, 8], [0, 12], [-8, 8]], '#6b4a2f', 'rgba(0,0,0,0.35)', 1.2);
  dot(-4.5, -1, 4.4, '#f6d77a');
  dot(4.5, -1, 4.4, '#f6d77a');
  if (leftEye === 'open') dot(-4.5, -1, 2.1, iris);
  else line(-7, -1, -2, -1, '#2a1a12', 2);
  if (rightEye === 'open') dot(4.5, -1, 2.1, iris);
  else line(2, -1, 7, -1, '#2a1a12', 2);
  poly(ctx, [[0, 3], [2.6, 7], [-2.6, 7]], '#ffb347');
}

export default {
  id: 'owl-eyes',
  name: 'Owl Eyes',
  abbr: 'OE',
  category: 'Creature',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#2b1d12', rim: pal.trim });
    motif(ctx, x, y, r, () => owl(ctx, 'open', 'open', '#1a1016'));
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#2b1d12', rim: pal.trim });
    motif(ctx, x, y, r, () => owl(ctx, 'open', 'closed', '#1a1016'));
  },
};

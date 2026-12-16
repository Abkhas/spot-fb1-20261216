import { dialBase, motif, dot, line } from './kindPaint.js';

function serpent(ctx, dir, body, tongue) {
  ctx.save();
  ctx.scale(dir, 1);
  ctx.beginPath();
  ctx.moveTo(-9, 8);
  ctx.bezierCurveTo(-2, 8, -8, 0, 0, 0);
  ctx.bezierCurveTo(8, 0, 2, -8, 9, -8);
  ctx.strokeStyle = body;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.stroke();
  dot(9, -8, 3.2, body);
  dot(10.2, -9, 1, '#101018');
  line(12, -8, 15, -10, tongue, 1.4);
  line(12, -8, 15, -6, tongue, 1.4);
  ctx.restore();
}

export default {
  id: 'serpent-coil',
  name: 'Serpent Coil',
  abbr: 'SE',
  category: 'Creature',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#10261f', rim: pal.trim });
    motif(ctx, x, y, r, () => serpent(ctx, 1, '#6ee08a', '#ff5a5f'));
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#10261f', rim: pal.trim });
    motif(ctx, x, y, r, () => serpent(ctx, -1, '#5fd6ff', '#f6d77a'));
  },
};

import { dialBase, motif, dot, line } from './kindPaint.js';

export default {
  id: 'potion-bubble',
  name: 'Potion Bubble',
  abbr: 'PO',
  category: 'Curio',
  base(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1a1430', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      ctx.beginPath();
      ctx.moveTo(-3, -10);
      ctx.lineTo(3, -10);
      ctx.lineTo(3, -4);
      ctx.quadraticCurveTo(10, 2, 7, 9);
      ctx.quadraticCurveTo(0, 14, -7, 9);
      ctx.quadraticCurveTo(-10, 2, -3, -4);
      ctx.closePath();
      ctx.fillStyle = '#b07cff';
      ctx.fill();
      line(-3, -10, 3, -10, '#f6d77a', 2.2);
      dot(-3, 4, 1.8, '#f6d77a');
      dot(3, -3, 1.8, '#f6d77a');
    });
  },
  altered(ctx, x, y, r, pal) {
    dialBase(ctx, x, y, r, { face: '#1a1430', rim: pal.trim });
    motif(ctx, x, y, r, () => {
      ctx.beginPath();
      ctx.moveTo(-3, -10);
      ctx.lineTo(3, -10);
      ctx.lineTo(3, -4);
      ctx.quadraticCurveTo(10, 2, 7, 9);
      ctx.quadraticCurveTo(0, 14, -7, 9);
      ctx.quadraticCurveTo(-10, 2, -3, -4);
      ctx.closePath();
      ctx.fillStyle = '#56d68b';
      ctx.fill();
      line(-3, -10, 3, -10, '#f6d77a', 2.2);
      dot(-4, 5, 1.6, '#f6d77a');
      dot(3, 2, 1.6, '#f6d77a');
      dot(0, -4, 1.6, '#f6d77a');
    });
  },
};

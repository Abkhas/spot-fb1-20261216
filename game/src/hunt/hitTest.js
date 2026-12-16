// Maps global click coordinates to a panel and the nearest dial anchor.
import {
  PANEL_Y, PANEL_H, PANEL_W, PANEL_LEFT_X, PANEL_RIGHT_X, HIT_RADIUS,
} from '../core/constants.js';

export function panelAt(gx, gy) {
  if (gy < PANEL_Y || gy > PANEL_Y + PANEL_H) return null;
  if (gx >= PANEL_LEFT_X && gx <= PANEL_LEFT_X + PANEL_W) {
    return { side: 'left', panelX: PANEL_LEFT_X, localX: gx - PANEL_LEFT_X, localY: gy - PANEL_Y };
  }
  if (gx >= PANEL_RIGHT_X && gx <= PANEL_RIGHT_X + PANEL_W) {
    return { side: 'right', panelX: PANEL_RIGHT_X, localX: gx - PANEL_RIGHT_X, localY: gy - PANEL_Y };
  }
  return null;
}

export function anchorAt(plate, localX, localY) {
  let best = -1;
  let bestDist = HIT_RADIUS;
  for (let i = 0; i < plate.anchors.length; i++) {
    const a = plate.anchors[i];
    const d = Math.hypot(localX - a.x, localY - a.y);
    if (d <= bestDist) {
      bestDist = d;
      best = i;
    }
  }
  return best;
}

export function panelRectForSide(side) {
  return side === 'left'
    ? { x: PANEL_LEFT_X, y: PANEL_Y, w: PANEL_W, h: PANEL_H }
    : { x: PANEL_RIGHT_X, y: PANEL_Y, w: PANEL_W, h: PANEL_H };
}

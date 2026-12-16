// Proves every pair of difference anchors on every plate is at least 52px apart.
import { PLATES } from '../data/plateIndex.js';
import { MIN_SPACING } from '../core/constants.js';

export function validateSpacing() {
  let globalMin = Infinity;
  let worstPlate = 0;
  let badPairs = 0;
  let checkedPairs = 0;
  for (const plate of PLATES) {
    let plateMin = Infinity;
    for (let i = 0; i < plate.anchors.length; i++) {
      for (let j = i + 1; j < plate.anchors.length; j++) {
        const a = plate.anchors[i];
        const b = plate.anchors[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        checkedPairs++;
        if (d < plateMin) plateMin = d;
        if (d < MIN_SPACING) badPairs++;
      }
    }
    if (plateMin < globalMin) {
      globalMin = plateMin;
      worstPlate = plate.number;
    }
  }
  const errors = [];
  if (badPairs > 0) errors.push(`${badPairs} pairs closer than ${MIN_SPACING}px`);
  if (globalMin < MIN_SPACING) errors.push(`global minimum ${globalMin.toFixed(2)}px < ${MIN_SPACING}px`);
  return {
    ok: errors.length === 0,
    errors,
    stats: {
      minSpacing: globalMin,
      worstPlate,
      checkedPairs,
      threshold: MIN_SPACING,
    },
  };
}

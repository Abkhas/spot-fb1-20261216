// Proves every difference is a real base/altered drawing pair, not a placeholder.
import { PLATES } from '../data/plateIndex.js';
import { KINDS } from '../data/kindRegistry.js';
import { PALETTES } from '../data/palettes.js';
import { drawOps } from './mockContext.js';

export function validateNoFillers() {
  const errors = [];
  const combos = new Map();
  let checkedCombos = 0;
  let failedCombos = 0;
  for (const kind of KINDS) {
    for (const pal of PALETTES) {
      const key = `${kind.id}|${pal.id}`;
      if (combos.has(key)) continue;
      checkedCombos++;
      try {
        const baseOps = drawOps(kind, 'base', 100, 100, 18, pal);
        const alteredOps = drawOps(kind, 'altered', 100, 100, 18, pal);
        const baseCount = JSON.parse(baseOps).length;
        const alteredCount = JSON.parse(alteredOps).length;
        const ok = baseCount >= 8 && alteredCount >= 8 && baseOps !== alteredOps;
        if (!ok) {
          failedCombos++;
          errors.push(`filler drawing pair: ${key} (${baseCount} vs ${alteredCount} ops)`);
        }
        combos.set(key, ok);
      } catch (error) {
        failedCombos++;
        errors.push(`draw error on ${key}: ${error.message}`);
        combos.set(key, false);
      }
    }
  }

  let checkedDiffs = 0;
  let missing = 0;
  for (const plate of PLATES) {
    for (const anchor of plate.anchors) {
      checkedDiffs++;
      const key = `${anchor.kindId}|${plate.palette.id}`;
      if (!anchor.kind || !combos.get(key)) {
        missing++;
        if (missing <= 5) errors.push(`plate ${plate.number}: no proven drawing pair for ${key}`);
      }
    }
  }
  if (missing > 5) errors.push(`...and ${missing - 5} more unproven differences`);

  return {
    ok: errors.length === 0,
    errors,
    stats: {
      combosChecked: checkedCombos,
      combosFailed: failedCombos,
      diffsChecked: checkedDiffs,
      fillers: failedCombos + missing,
    },
  };
}

// Proves all 864 plates have distinct visual signatures (palette + kinds + jittered anchors).
import { PLATES } from '../data/plateIndex.js';

export function validateUniqueness() {
  const seen = new Map();
  const duplicates = [];
  for (const plate of PLATES) {
    if (seen.has(plate.signature)) {
      duplicates.push({ a: seen.get(plate.signature), b: plate.number });
    } else {
      seen.set(plate.signature, plate.number);
    }
  }
  const errors = duplicates.length ? [`${duplicates.length} duplicate plate signatures`] : [];
  return {
    ok: errors.length === 0,
    errors,
    stats: { unique: seen.size, total: PLATES.length, duplicates: duplicates.length },
  };
}

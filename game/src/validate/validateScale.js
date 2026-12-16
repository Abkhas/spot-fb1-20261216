// Checks the published scale counts, wing structure, and safe-area bounds.
import { PLATES, TOTAL_PLATES, TOTAL_DIFFS, TOTAL_KINDS, WING_PLATES } from '../data/plateIndex.js';
import { KINDS } from '../data/kindRegistry.js';
import {
  PLATE_COUNT, DIFF_TOTAL, KIND_COUNT, WING_COUNT, PLATES_PER_WING, DIFFS_PER_PLATE,
  SAFE_AREA, RING_RADIUS, PANEL_W, PANEL_H,
} from '../core/constants.js';

export function validateScale() {
  const errors = [];
  if (TOTAL_PLATES !== PLATE_COUNT || TOTAL_PLATES < 864) errors.push(`plates ${TOTAL_PLATES} != ${PLATE_COUNT}`);
  if (TOTAL_DIFFS !== DIFF_TOTAL || TOTAL_DIFFS < 11232) errors.push(`differences ${TOTAL_DIFFS} != ${DIFF_TOTAL}`);
  if (TOTAL_KINDS !== KIND_COUNT || TOTAL_KINDS < 36) errors.push(`kinds ${TOTAL_KINDS} != ${KIND_COUNT}`);
  if (WING_PLATES.length !== WING_COUNT) errors.push(`wings ${WING_PLATES.length} != ${WING_COUNT}`);
  WING_PLATES.forEach((list, i) => {
    if (list.length !== PLATES_PER_WING) errors.push(`wing ${i + 1} has ${list.length} plates`);
  });

  let badCount = 0;
  let badKinds = 0;
  let badSlots = 0;
  let badBounds = 0;
  for (const plate of PLATES) {
    if (plate.number !== plate.index + 1) badCount++;
    if (plate.anchors.length !== DIFFS_PER_PLATE) badCount++;
    const kinds = new Set(plate.anchors.map((a) => a.kindId));
    const slots = new Set(plate.anchors.map((a) => a.slot));
    if (kinds.size !== DIFFS_PER_PLATE) badKinds++;
    if (slots.size !== DIFFS_PER_PLATE) badSlots++;
    for (const a of plate.anchors) {
      if (!KINDS.includes(a.kind)) badKinds++;
      const insideSafe =
        a.x - RING_RADIUS >= 0 && a.x + RING_RADIUS <= PANEL_W &&
        a.y - RING_RADIUS >= 0 && a.y + RING_RADIUS <= PANEL_H;
      const insideLattice =
        a.x >= SAFE_AREA.x && a.x <= SAFE_AREA.x + SAFE_AREA.w &&
        a.y >= SAFE_AREA.y && a.y <= SAFE_AREA.y + SAFE_AREA.h;
      if (!insideSafe || !insideLattice) badBounds++;
    }
  }
  if (badCount) errors.push(`${badCount} plate count/number errors`);
  if (badKinds) errors.push(`${badKinds} duplicate or unknown kind assignments`);
  if (badSlots) errors.push(`${badSlots} duplicate lattice slots`);
  if (badBounds) errors.push(`${badBounds} anchors outside safe bounds`);

  return {
    ok: errors.length === 0,
    errors,
    stats: { plates: TOTAL_PLATES, differences: TOTAL_DIFFS, kinds: TOTAL_KINDS, wings: WING_PLATES.length },
  };
}

// Deterministic plate builder: 13 anchors on a jittered 5x4 lattice, 13 unique kinds.
import { makeRng, shuffle, roundTo } from '../core/random.js';
import {
  SAFE_AREA, GRID_COLS, GRID_ROWS, GRID_JITTER, DIFFS_PER_PLATE,
  DIAL_RADIUS_MIN, DIAL_RADIUS_MAX, WING_COUNT,
} from '../core/constants.js';
import { KINDS, KIND_BY_ID } from './kindRegistry.js';
import { paletteForPlate } from './palettes.js';
import { wingForPlate, wingNumberForPlate, plateInWing } from './wings.js';

const CELL_W = SAFE_AREA.w / GRID_COLS;
const CELL_H = SAFE_AREA.h / GRID_ROWS;

function gridCenter(col, row) {
  return {
    x: SAFE_AREA.x + (col + 0.5) * CELL_W,
    y: SAFE_AREA.y + (row + 0.5) * CELL_H,
  };
}

export function buildPlate(plateIndex) {
  const wing = wingForPlate(plateIndex);
  const wingIndex = Math.floor(plateIndex / 108) % WING_COUNT;
  const palette = paletteForPlate(plateIndex);
  const rng = makeRng('clockwright-plate', plateIndex, wing.id, palette.id);

  const slots = [];
  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) slots.push({ col, row });
  }
  const chosen = shuffle(slots, rng).slice(0, DIFFS_PER_PLATE);
  chosen.sort((a, b) => (a.row - b.row) || (a.col - b.col));

  const kindOrder = shuffle(KINDS.map((k) => k.id), rng).slice(0, DIFFS_PER_PLATE);

  const anchors = chosen.map((slot, i) => {
    const c = gridCenter(slot.col, slot.row);
    const jx = (rng() * 2 - 1) * GRID_JITTER;
    const jy = (rng() * 2 - 1) * GRID_JITTER;
    const radius = roundTo(DIAL_RADIUS_MIN + rng() * (DIAL_RADIUS_MAX - DIAL_RADIUS_MIN), 2);
    const kindId = kindOrder[i];
    return {
      x: roundTo(c.x + jx, 2),
      y: roundTo(c.y + jy, 2),
      r: radius,
      kindId,
      kind: KIND_BY_ID[kindId],
      slot: slot.row * GRID_COLS + slot.col,
    };
  });

  const signature = [
    palette.id,
    anchors.map((a) => `${a.kindId}@${a.x.toFixed(1)},${a.y.toFixed(1)},${a.r.toFixed(1)}`).join('|'),
  ].join('::');

  return {
    index: plateIndex,
    number: plateIndex + 1,
    wing,
    wingIndex,
    wingNumber: wingNumberForPlate(plateIndex),
    plateInWing: plateInWing(plateIndex),
    palette,
    anchors,
    kinds: anchors.map((a) => a.kind),
    signature,
  };
}

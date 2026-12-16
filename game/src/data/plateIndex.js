// Index of all 864 plates, built once and shared by hunt, atlas, codex, and validator.
import { buildPlate } from './plateBuilder.js';
import { PLATE_COUNT, PLATES_PER_WING, WING_COUNT, DIFFS_PER_PLATE, DIFF_TOTAL, KIND_COUNT } from '../core/constants.js';
import { WINGS } from './wings.js';

export const PLATES = Array.from({ length: PLATE_COUNT }, (_, i) => buildPlate(i));

export const TOTAL_PLATES = PLATES.length;
export const TOTAL_DIFFS = PLATES.reduce((sum, p) => sum + p.anchors.length, 0);
export const TOTAL_KINDS = KIND_COUNT;
export const WING_PLATES = WINGS.map((w, wi) => PLATES.filter((p) => p.wingIndex === wi));

export function getPlate(plateIndex) {
  const n = ((plateIndex % PLATE_COUNT) + PLATE_COUNT) % PLATE_COUNT;
  return PLATES[n];
}

export function getPlateByNumber(number) {
  return getPlate((number - 1 + PLATE_COUNT) % PLATE_COUNT);
}

export function plateStats() {
  return {
    plates: TOTAL_PLATES,
    diffsPerPlate: DIFFS_PER_PLATE,
    differences: TOTAL_DIFFS,
    kinds: TOTAL_KINDS,
    wings: WING_COUNT,
    platesPerWing: PLATES_PER_WING,
    expectedDifferences: DIFF_TOTAL,
  };
}

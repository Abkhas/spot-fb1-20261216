// Single source of truth for the published scale claims.
export const SCALE = {
  plates: 864,
  wings: 8,
  platesPerWing: 108,
  diffsPerPlate: 13,
  differences: 11232,
  kinds: 36,
  minSpacing: 52,
};

export function scaleLine() {
  return `${SCALE.plates} PLATES · ${SCALE.differences.toLocaleString('en-US')} DIFFS · ${SCALE.kinds} KINDS`;
}

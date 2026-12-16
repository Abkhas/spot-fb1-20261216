// 32x27 grid layout for all 864 plate thumbnails.
export const ATLAS_LAYOUT = {
  cols: 32,
  rows: 27,
  x: 16.5,
  y: 56,
  cellW: 30,
  cellH: 20,
  gapX: 1,
  gapY: 1,
};

export function atlasCellRect(index) {
  const col = index % ATLAS_LAYOUT.cols;
  const row = Math.floor(index / ATLAS_LAYOUT.cols);
  return {
    x: ATLAS_LAYOUT.x + col * (ATLAS_LAYOUT.cellW + ATLAS_LAYOUT.gapX),
    y: ATLAS_LAYOUT.y + row * (ATLAS_LAYOUT.cellH + ATLAS_LAYOUT.gapY),
    w: ATLAS_LAYOUT.cellW,
    h: ATLAS_LAYOUT.cellH,
  };
}

// 6x6 grid layout for the 36 kind cards.
export const CODEX_LAYOUT = {
  cols: 6,
  rows: 6,
  x: 32,
  y: 62,
  cellW: 155,
  cellH: 91,
  gapX: 6,
  gapY: 5,
};

export function codexCardRect(index) {
  const col = index % CODEX_LAYOUT.cols;
  const row = Math.floor(index / CODEX_LAYOUT.cols);
  return {
    x: CODEX_LAYOUT.x + col * (CODEX_LAYOUT.cellW + CODEX_LAYOUT.gapX),
    y: CODEX_LAYOUT.y + row * (CODEX_LAYOUT.cellH + CODEX_LAYOUT.gapY),
    w: CODEX_LAYOUT.cellW,
    h: CODEX_LAYOUT.cellH,
  };
}

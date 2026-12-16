// Shared geometry and gameplay constants for the 1024x640 cabinet.
export const W = 1024;
export const H = 640;

export const HEADER_H = 58;
export const PANEL_MARGIN = 43;
export const PANEL_GUTTER = 22;
export const PANEL_Y = 64;
export const PANEL_W = 458;
export const PANEL_H = 428;
export const PANEL_LEFT_X = PANEL_MARGIN;
export const PANEL_RIGHT_X = PANEL_MARGIN + PANEL_W + PANEL_GUTTER;
export const PANEL_BOTTOM = PANEL_Y + PANEL_H;
export const FOOTER_Y = 520;

export const RIVAL_BANNER = { x: PANEL_RIGHT_X + 29, y: PANEL_Y + 10, w: 400, h: 60 };

export const SAFE_AREA = { x: 36, y: 134, w: 386, h: 266 };
export const GRID_COLS = 5;
export const GRID_ROWS = 4;
export const GRID_JITTER = 6;

export const DIFFS_PER_PLATE = 13;
export const PLATES_PER_WING = 108;
export const WING_COUNT = 8;
export const PLATE_COUNT = 864;
export const DIFF_TOTAL = 11232;
export const KIND_COUNT = 36;
export const MIN_SPACING = 52;

export const DIAL_RADIUS_MIN = 18;
export const DIAL_RADIUS_MAX = 20;
export const RING_RADIUS = 24;
export const RING_STROKE = 4;
export const HIT_RADIUS = 27;

export const PLATE_SECONDS = 180;
export const RIVAL_SECONDS = 18;
export const WRONG_PENALTY = 4;
export const LAMP_COST = 10;
export const LAMP_SECONDS = 6;
export const MAX_STOLEN = 3;
export const LOUPE_SCALE = 2.2;
export const LOUPE_RADIUS = 76;

export const COLORS = {
  bg: '#07070c',
  bgDeep: '#050508',
  panel: '#0c0e18',
  card: '#111421',
  gold: '#d9a441',
  goldBright: '#f6d77a',
  goldDim: '#8a6a2a',
  cream: '#f4ead2',
  ink: '#0a0a10',
  red: '#e5484d',
  redBright: '#ff5a5f',
  lavender: '#b7a3ff',
  green: '#56d68b',
  muted: '#9b8f78',
};

export const FONT_SERIF = 'Georgia, "Times New Roman", serif';
export const FONT_SANS = '"Segoe UI", "Trebuchet MS", Arial, sans-serif';
export const FONT_MONO = 'Consolas, "Courier New", monospace';

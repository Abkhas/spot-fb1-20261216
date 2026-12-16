// Eight saturated wall palettes, one per wing. Each keeps dark ground and bright enamel accents.
export const PALETTES = [
  { id: 'aviary', groundA: '#0c1220', groundB: '#17243b', wall: '#16233a', trim: '#e0ad4b', accentA: '#ff7a59', accentB: '#4fd6c8', accentC: '#f2c14e', velvet: '#3a1f2b' },
  { id: 'garden', groundA: '#101a16', groundB: '#1c3127', wall: '#1a3025', trim: '#e3b85a', accentA: '#ff5d7a', accentB: '#7bd88f', accentC: '#f6d77a', velvet: '#3b1f2d' },
  { id: 'menagerie', groundA: '#121020', groundB: '#231d3d', wall: '#211b39', trim: '#d9a441', accentA: '#f78c4b', accentB: '#7aa7ff', accentC: '#f4d06f', velvet: '#2d1b3a' },
  { id: 'vault', groundA: '#14110d', groundB: '#2a2118', wall: '#261e15', trim: '#e6b24c', accentA: '#ff6b4a', accentB: '#65c7d9', accentC: '#f2d16b', velvet: '#38221a' },
  { id: 'heraldry', groundA: '#170d13', groundB: '#301a27', wall: '#2c1824', trim: '#e2b04f', accentA: '#e5484d', accentB: '#5b8def', accentC: '#f6d77a', velvet: '#3f1b27' },
  { id: 'curio', groundA: '#0d151c', groundB: '#1a2d3a', wall: '#182a36', trim: '#dfae4f', accentA: '#ff8a5b', accentB: '#8f7bff', accentC: '#f4d06f', velvet: '#2e1d36' },
  { id: 'ivory', groundA: '#14141c', groundB: '#2a2b3c', wall: '#252636', trim: '#e8c477', accentA: '#f08a8a', accentB: '#8ec5ff', accentC: '#f7e2a8', velvet: '#34223a' },
  { id: 'final', groundA: '#160b0b', groundB: '#311515', wall: '#2d1414', trim: '#f0b84d', accentA: '#ff5a4f', accentB: '#59d0c2', accentC: '#ffe08a', velvet: '#3d1620' },
];

export function paletteForPlate(plateIndex) {
  return PALETTES[Math.floor(plateIndex / 108) % PALETTES.length];
}

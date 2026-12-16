// Eight named wings, 108 plates each, with a resident rival horologist.
export const WINGS = [
  { id: 'brass-aviary', name: 'The Brass Aviary', subtitle: 'bird dials and gilded wings', rival: 'Vella Marrow', rivalTitle: 'Rival Horologist' },
  { id: 'enamel-garden', name: 'The Enamel Garden', subtitle: 'roses fired in glass', rival: 'Orsino Quill', rivalTitle: 'Rival Enameller' },
  { id: 'midnight-menagerie', name: 'The Midnight Menagerie', subtitle: 'beasts that keep the hours', rival: 'Madame Tessel', rivalTitle: 'Rival Clockmaker' },
  { id: 'gear-vault', name: 'The Gear Vault', subtitle: 'escapements under glass', rival: 'Corvin Locke', rivalTitle: 'Rival Mechanist' },
  { id: 'heraldry-hall', name: 'The Heraldry Hall', subtitle: 'crowns, anchors, and seals', rival: 'The Brass Widow', rivalTitle: 'Rival Antiquarian' },
  { id: 'curio-cloister', name: 'The Curio Cloister', subtitle: 'candles, dice, and small wonders', rival: 'Lucian Vane', rivalTitle: 'Rival Curator' },
  { id: 'ivory-menagerie', name: 'The Ivory Menagerie', subtitle: 'carved creatures in moonlight', rival: 'Selene Ash', rivalTitle: 'Rival Carver' },
  { id: 'final-bell', name: 'The Final Bell', subtitle: 'the last wall before midnight', rival: 'The Bellkeeper', rivalTitle: 'Keeper of the Bell' },
];

export function wingForPlate(plateIndex) {
  return WINGS[Math.floor(plateIndex / 108) % WINGS.length];
}

export function wingNumberForPlate(plateIndex) {
  return (Math.floor(plateIndex / 108) % WINGS.length) + 1;
}

export function plateInWing(plateIndex) {
  return (plateIndex % 108) + 1;
}

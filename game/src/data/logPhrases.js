// Named log phrasing shared by the footer, steal handler, and lamp tool.
export function findPhrase(order, kindName) {
  const suffix = order === 1 ? 'st' : order === 2 ? 'nd' : order === 3 ? 'rd' : 'th';
  return `FIND ${order}${suffix} · ${kindName.toUpperCase()}`;
}

export function missPhrase() {
  return 'MISS · FALSE BELL AT THE WALL (−4s)';
}

export function lampPhrase(kindName) {
  return `LAMP · REVEALS ${kindName.toUpperCase()} (−10s)`;
}

export function stealPhrase(rivalName, kindName) {
  return `STOLEN · ${kindName.toUpperCase()} BY ${rivalName.toUpperCase()}`;
}

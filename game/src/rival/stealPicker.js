// Picks the unfound difference the rival takes when the 18-second timer fires.
export function pickStealTarget(state) {
  const candidates = [];
  for (let i = 0; i < state.plate.anchors.length; i++) {
    if (!state.found.has(i) && !state.stolen.has(i)) candidates.push(i);
  }
  if (candidates.length === 0) return -1;
  const r = state.rng();
  return candidates[Math.floor(r * candidates.length) % candidates.length];
}

// Streak multiplier and find scoring.
export function multiplierFor(streak) {
  return Math.max(1, streak);
}

export function findPoints(streak) {
  return 100 * multiplierFor(streak);
}

export function formatMultiplier(streak) {
  return `×${multiplierFor(streak)}`;
}

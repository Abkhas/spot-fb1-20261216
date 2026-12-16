// Loupe tool toggle: 2.2x lens follows the pointer over either panel.
export function toggleLoupe(state) {
  if (state.screen !== 'hunt') return false;
  state.loupeOn = !state.loupeOn;
  return state.loupeOn;
}

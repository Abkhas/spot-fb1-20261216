// Formats validator results as a concise, human-readable proof sheet.
export function formatReport(results) {
  const lines = [];
  lines.push('THE CLOCKWRIGHT\'S CABINET — SCALE VALIDATOR');
  for (const [name, result] of Object.entries(results)) {
    lines.push(`${result.ok ? 'PASS' : 'FAIL'}  ${name}${result.ok ? '' : ` — ${result.errors.join('; ')}`}`);
  }
  const scale = results.scale.stats;
  const spacing = results.spacing.stats;
  const unique = results.uniqueness.stats;
  const kinds = results.kinds.stats;
  const fillers = results.noFillers.stats;
  lines.push('');
  lines.push(`plates: ${scale.plates} (${scale.wings} wings × 108)`);
  lines.push(`differences: ${scale.differences} (${scale.plates} × 13)`);
  lines.push(`kinds: ${kinds.kinds} (${kinds.categories} categories × ${kinds.perCategory})`);
  lines.push(`unique plates: ${unique.unique}/${unique.total}`);
  lines.push(`minimum spacing: ${spacing.minSpacing.toFixed(2)}px (threshold ${spacing.threshold}px, worst plate ${spacing.worstPlate}, ${spacing.checkedPairs.toLocaleString('en-US')} pairs checked)`);
  lines.push(`fillers: ${fillers.fillers} (${fillers.combosChecked} kind×palette drawing pairs, ${fillers.diffsChecked.toLocaleString('en-US')} differences checked)`);
  const ok = Object.values(results).every((r) => r.ok);
  lines.push('');
  lines.push(ok ? 'RESULT: PASS — 864 unique plates, 11,232 real differences, 36 kinds, zero fillers.' : 'RESULT: FAIL');
  return { ok, lines };
}

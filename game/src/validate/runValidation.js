// Runs every scale proof and returns the formatted report.
import { validateScale } from './validateScale.js';
import { validateSpacing } from './validateSpacing.js';
import { validateUniqueness } from './validateUniqueness.js';
import { validateKinds } from './validateKinds.js';
import { validateNoFillers } from './validateNoFillers.js';
import { formatReport } from './report.js';

export function runValidation() {
  const results = {
    scale: validateScale(),
    spacing: validateSpacing(),
    uniqueness: validateUniqueness(),
    kinds: validateKinds(),
    noFillers: validateNoFillers(),
  };
  const report = formatReport(results);
  return { ...report, results };
}

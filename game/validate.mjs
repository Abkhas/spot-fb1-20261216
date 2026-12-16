#!/usr/bin/env node
// CLI entry: node game/validate.mjs
import { runValidation } from './src/validate/runValidation.js';

const report = runValidation();
console.log(report.lines.join('\n'));
process.exitCode = report.ok ? 0 : 1;

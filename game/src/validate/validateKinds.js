// Checks the 36-kind registry shape, categories, and distinct base/altered functions.
import { KINDS, KIND_BY_ID, CATEGORIES } from '../data/kindRegistry.js';
import { KIND_COUNT } from '../core/constants.js';

export function validateKinds() {
  const errors = [];
  if (KINDS.length !== KIND_COUNT) errors.push(`registry has ${KINDS.length} kinds, expected ${KIND_COUNT}`);
  const ids = new Set();
  const names = new Set();
  const byCategory = {};
  for (const kind of KINDS) {
    if (!kind.id || ids.has(kind.id)) errors.push(`bad or duplicate id: ${kind.id}`);
    ids.add(kind.id);
    if (!kind.name || names.has(kind.name)) errors.push(`bad or duplicate name: ${kind.name}`);
    names.add(kind.name);
    if (!kind.abbr || kind.abbr.length > 2) errors.push(`bad abbr on ${kind.id}`);
    if (!CATEGORIES.includes(kind.category)) errors.push(`bad category on ${kind.id}`);
    if (typeof kind.base !== 'function' || typeof kind.altered !== 'function') {
      errors.push(`missing drawing pair on ${kind.id}`);
    }
    if (kind.base === kind.altered) errors.push(`identical base/altered on ${kind.id}`);
    if (KIND_BY_ID[kind.id] !== kind) errors.push(`registry lookup mismatch on ${kind.id}`);
    byCategory[kind.category] = (byCategory[kind.category] ?? 0) + 1;
  }
  for (const cat of CATEGORIES) {
    if (byCategory[cat] !== 6) errors.push(`category ${cat} has ${byCategory[cat] ?? 0} kinds, expected 6`);
  }
  return {
    ok: errors.length === 0,
    errors,
    stats: { kinds: KINDS.length, categories: CATEGORIES.length, perCategory: 6 },
  };
}

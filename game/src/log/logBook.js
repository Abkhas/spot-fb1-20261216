// Named log book: every find, miss, steal, and lamp reveal is recorded with its kind name.
import { findPhrase, missPhrase, lampPhrase, stealPhrase } from '../data/logPhrases.js';

export function createLog() {
  return [];
}

export function pushLog(state, text, strike = false, type = 'info') {
  state.log.push({ text, strike, type, at: state.clock });
  if (state.log.length > 60) state.log.shift();
}

export function logFind(state, order, kindName) {
  pushLog(state, findPhrase(order, kindName), false, 'find');
}

export function logMiss(state) {
  pushLog(state, missPhrase(), true, 'miss');
}

export function logLamp(state, kindName) {
  pushLog(state, lampPhrase(kindName), false, 'lamp');
}

export function logSteal(state, rivalName, kindName) {
  pushLog(state, stealPhrase(rivalName, kindName), true, 'steal');
}

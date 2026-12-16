// Per-run and per-plate state for the hunt.
import { PLATE_SECONDS, RIVAL_SECONDS, DIFFS_PER_PLATE } from '../core/constants.js';
import { makeRng } from '../core/random.js';
import { getPlate } from '../data/plateIndex.js';

export function createHuntState() {
  const state = {
    screen: 'hunt',
    plateIndex: 0,
    plate: getPlate(0),
    timeLeft: PLATE_SECONDS,
    rivalLeft: RIVAL_SECONDS,
    elapsed: 0,
    found: new Set(),
    stolen: new Set(),
    foundOrder: new Map(),
    streak: 0,
    bestStreak: 0,
    misses: 0,
    score: 0,
    plateStartScore: 0,
    lampLeft: 0,
    lampTarget: null,
    loupeOn: false,
    log: [],
    fx: [],
    result: null,
    clock: 0,
    frozen: false,
    mouse: { x: 0, y: 0, panel: null },
    runSeed: 1,
    rng: makeRng('hunt', 0, 1),
  };
  return state;
}

export function resetPlateState(state, plateIndex, keepScore = true) {
  state.plateIndex = ((plateIndex % 864) + 864) % 864;
  state.plate = getPlate(state.plateIndex);
  state.timeLeft = PLATE_SECONDS;
  state.rivalLeft = RIVAL_SECONDS;
  state.elapsed = 0;
  state.found = new Set();
  state.stolen = new Set();
  state.foundOrder = new Map();
  state.streak = 0;
  state.misses = 0;
  state.lampLeft = 0;
  state.lampTarget = null;
  state.loupeOn = false;
  state.log = [];
  state.fx = [];
  state.result = null;
  state.screen = 'hunt';
  if (!keepScore) state.score = 0;
  state.plateStartScore = state.score;
  state.rng = makeRng('hunt', state.plateIndex, state.runSeed);
  return state;
}

export function startRun(state, plateIndex = 0) {
  state.runSeed += 1;
  state.score = 0;
  state.bestStreak = 0;
  resetPlateState(state, plateIndex, false);
}

export function nextPlate(state) {
  resetPlateState(state, state.plateIndex + 1, true);
}

export function retryPlate(state) {
  state.score = state.plateStartScore;
  resetPlateState(state, state.plateIndex, true);
}

export function differencesLeft(state) {
  return DIFFS_PER_PLATE - state.found.size - state.stolen.size;
}

// Rival identity helpers kept separate so the banner and log share one name.
import { wingForPlate } from './wings.js';

export function rivalForPlate(plateIndex) {
  const wing = wingForPlate(plateIndex);
  return { name: wing.rival, title: wing.rivalTitle };
}

export function rivalStealLine(name, kindName) {
  return `STOLEN · ${kindName.toUpperCase()} BY ${name.toUpperCase()}`;
}

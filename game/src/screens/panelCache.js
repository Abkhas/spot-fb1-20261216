// Caches the two painted panel scenes for the current plate.
import { renderPanelScene } from '../scene/panelScene.js';

export function createPanelCache() {
  return { plateIndex: -1, left: null, right: null };
}

export function ensurePanelCache(cache, plate) {
  if (cache.plateIndex === plate.index && cache.left && cache.right) return cache;
  cache.plateIndex = plate.index;
  cache.left = renderPanelScene(plate, 'left');
  cache.right = renderPanelScene(plate, 'right');
  return cache;
}

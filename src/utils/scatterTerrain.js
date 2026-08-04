import { TERRAIN } from './grid.js';

// Lays down a handful of short random walks of sand and water so the
// weighted-terrain contrast (Dijkstra/A* routing around it, BFS/Greedy
// walking straight through it) has something to show off. Blob-shaped
// patches read as terrain; per-cell random noise reads as static.
export function scatterTerrain(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const patches = Math.max(4, Math.round((rows * cols) / 90));

  for (let p = 0; p < patches; p++) {
    const terrain = Math.random() < 0.55 ? TERRAIN.SAND : TERRAIN.WATER;
    let r = Math.floor(Math.random() * rows);
    let c = Math.floor(Math.random() * cols);
    const steps = 10 + Math.floor(Math.random() * 18);

    for (let s = 0; s < steps; s++) {
      const node = grid[r]?.[c];
      if (node && node.terrain === TERRAIN.EMPTY && !node.isStart && !node.isEnd) {
        node.terrain = terrain;
      }
      const dir = Math.floor(Math.random() * 4);
      if (dir === 0) r += 1;
      else if (dir === 1) r -= 1;
      else if (dir === 2) c += 1;
      else c -= 1;
      r = Math.max(0, Math.min(rows - 1, r));
      c = Math.max(0, Math.min(cols - 1, c));
    }
  }
  return grid;
}

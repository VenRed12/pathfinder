import { TERRAIN } from '../utils/grid.js';

//run a 0-1 BFS
//from start to end where stepping onto open ground costs 0 and  stepping onto a wall costs 1 (meaning "this wall would need to be
//carved"), then carve exactly the walls on that cheapest path. This  guarantees every generated maze is solvable while changing as little
//of the generated layout as possible.
export function ensureSolvable(grid, start, end) {
  const rows = grid.length;
  const cols = grid[0].length;
  const dist = Array.from({ length: rows }, () => new Array(cols).fill(Infinity));
  const prev = Array.from({ length: rows }, () => new Array(cols).fill(null));
  const deque = [];

  dist[start.row][start.col] = 0;
  deque.push([start.row, start.col]);

  const DIRECTIONS = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  while (deque.length > 0) {
    const [r, c] = deque.shift();
    const d = dist[r][c];

    for (const [dr, dc] of DIRECTIONS) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      const cost = grid[nr][nc].terrain === TERRAIN.WALL ? 1 : 0;
      const nd = d + cost;
      if (nd < dist[nr][nc]) {
        dist[nr][nc] = nd;
        prev[nr][nc] = [r, c];
        if (cost === 0) deque.unshift([nr, nc]);
        else deque.push([nr, nc]);
      }
    }
  }

  // Walk back from end to start, carving any wall cell on the way.
  let cursor = [end.row, end.col];
  while (cursor) {
    const [r, c] = cursor;
    if (grid[r][c].terrain === TERRAIN.WALL) grid[r][c].terrain = TERRAIN.EMPTY;
    cursor = prev[r][c];
  }

  return grid;
}

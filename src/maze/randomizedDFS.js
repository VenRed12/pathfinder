import { TERRAIN } from '../utils/grid.js';

// Randomized DFS: it starts completely walled off and then carves a path by picking a random
// unvisited direction, tunneling to it, and backtracking when it paints
// itself into a corner.
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Clears a straight L-shaped corridor between two arbitrary points so
// the start/end markers are always connected into the maze.
function carveLine(grid, r0, c0, r1, c1) {
  let r = r0;
  let c = c0;
  grid[r][c].terrain = TERRAIN.EMPTY;
  while (c !== c1) {
    c += c1 > c ? 1 : -1;
    grid[r][c].terrain = TERRAIN.EMPTY;
  }
  while (r !== r1) {
    r += r1 > r ? 1 : -1;
    grid[r][c].terrain = TERRAIN.EMPTY;
  }
}

export function generateRandomizedDFSMaze(grid, startNode, endNode) {
  const rows = grid.length;
  const cols = grid[0].length;
  const carveOrder = [];

  for (const row of grid) for (const node of row) node.terrain = TERRAIN.WALL;

  const isRoom = (r, c) => r >= 0 && c >= 0 && r < rows && c < cols && r % 2 === 0 && c % 2 === 0;
  const visited = new Set();
  const key = (r, c) => r * cols + c;

  const carve = (r, c) => {
    grid[r][c].terrain = TERRAIN.EMPTY;
    carveOrder.push(grid[r][c]);
    visited.add(key(r, c));
  };

  const stack = [[0, 0]];
  carve(0, 0);

  while (stack.length > 0) {
    const [r, c] = stack[stack.length - 1];
    const candidates = shuffle([
      [r - 2, c],
      [r + 2, c],
      [r, c - 2],
      [r, c + 2],
    ]).filter(([nr, nc]) => isRoom(nr, nc) && !visited.has(key(nr, nc)));

    if (candidates.length === 0) {
      stack.pop();
      continue;
    }

    const [nr, nc] = candidates[0];
    const wallR = (r + nr) / 2;
    const wallC = (c + nc) / 2;
    grid[wallR][wallC].terrain = TERRAIN.EMPTY;
    carveOrder.push(grid[wallR][wallC]);
    carve(nr, nc);
    stack.push([nr, nc]);
  }

  // Guarantee the start and end markers are actually reachable, even if
  // they don't sit on the even/even room lattice the carve used.
  const nearestRoom = (r, c) => [r - (r % 2), c - (c % 2)];
  const [sr, sc] = nearestRoom(startNode.row, startNode.col);
  const [er, ec] = nearestRoom(endNode.row, endNode.col);
  carveLine(grid, startNode.row, startNode.col, sr, sc);
  carveLine(grid, endNode.row, endNode.col, er, ec);
  grid[startNode.row][startNode.col].terrain = TERRAIN.EMPTY;
  grid[endNode.row][endNode.col].terrain = TERRAIN.EMPTY;

  return carveOrder;
}

// Grid data model shared by every algorithm and maze generator.
// A "survey" is just a 2D array of Node objects. Keeping the shape here
// means the algorithms package and the UI never disagree about what a
// node looks like.

export const TERRAIN = {
  EMPTY: 'empty',
  WALL: 'wall',
  SAND: 'sand',
  WATER: 'water',
};

// Movement cost of stepping ONTO a cell of a given terrain type.
// Weighted algorithms (Dijkstra / A*) add this to the running cost.
// Unweighted algorithms (BFS / DFS / Bidirectional) ignore it entirely,
// which is exactly the contrast the comparison view is built to show.
export const TERRAIN_COST = {
  [TERRAIN.EMPTY]: 1,
  [TERRAIN.SAND]: 5,
  [TERRAIN.WATER]: 12,
  [TERRAIN.WALL]: Infinity,
};

export function makeNode(row, col) {
  return {
    row,
    col,
    terrain: TERRAIN.EMPTY,
    isStart: false,
    isEnd: false,
    // transient algorithm state - wiped by resetSearchState between runs
    isVisited: false,
    isFrontier: false,
    isPath: false,
    distance: Infinity,
    gScore: Infinity,
    fScore: Infinity,
    previousNode: null,
  };
}

export function createGrid(rows, cols, startCoord, endCoord) {
  const grid = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      row.push(makeNode(r, c));
    }
    grid.push(row);
  }
  grid[startCoord.row][startCoord.col].isStart = true;
  grid[endCoord.row][endCoord.col].isEnd = true;
  return grid;
}

// Deep clone so a comparison run (or an animated run) can mutate freely
// without disturbing the grid the person is looking at / editing.
export function cloneGrid(grid) {
  return grid.map((row) => row.map((node) => ({ ...node })));
}

// Clear only the fields an algorithm writes to, leaving terrain/start/end
// untouched. Used before every single run, animated or not.
export function resetSearchState(grid) {
  for (const row of grid) {
    for (const node of row) {
      node.isVisited = false;
      node.isFrontier = false;
      node.isPath = false;
      node.distance = Infinity;
      node.gScore = Infinity;
      node.fScore = Infinity;
      node.previousNode = null;
    }
  }
  return grid;
}

export function findStart(grid) {
  for (const row of grid) for (const node of row) if (node.isStart) return node;
  return null;
}

export function findEnd(grid) {
  for (const row of grid) for (const node of row) if (node.isEnd) return node;
  return null;
}

const DIRECTIONS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

export function getNeighbors(grid, node) {
  const rows = grid.length;
  const cols = grid[0].length;
  const out = [];
  for (const [dr, dc] of DIRECTIONS) {
    const nr = node.row + dr;
    const nc = node.col + dc;
    if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
    const neighbor = grid[nr][nc];
    if (neighbor.terrain === TERRAIN.WALL) continue;
    out.push(neighbor);
  }
  return out;
}

export function manhattan(a, b) {
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
}

// Walks previousNode links from end back to start once a search finishes.
export function reconstructPath(endNode) {
  const path = [];
  let curr = endNode;
  while (curr !== null) {
    path.push(curr);
    curr = curr.previousNode;
  }
  path.reverse();
  return path;
}

export function pathWeightedCost(path) {
  let cost = 0;
  for (let i = 1; i < path.length; i++) {
    cost += TERRAIN_COST[path[i].terrain];
  }
  return cost;
}

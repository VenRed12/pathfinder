import { TERRAIN } from '../utils/grid.js';

// Recursive Division: start with an open room, split it in half with a
// wall that has exactly one gap, then recurse into each half. 
function chooseOrientation(width, height) {
  if (width < height) return 'horizontal';
  if (height < width) return 'vertical';
  return Math.random() < 0.5 ? 'horizontal' : 'vertical';
}

function randInt(min, maxInclusive) {
  return min + Math.floor(Math.random() * (maxInclusive - min + 1));
}

export function generateRecursiveDivisionMaze(grid, startNode, endNode) {
  const rows = grid.length;
  const cols = grid[0].length;
  const wallOrder = [];

  const isProtected = (r, c) =>
    (r === startNode.row && c === startNode.col) || (r === endNode.row && c === endNode.col);

  const addWall = (r, c) => {
    if (isProtected(r, c)) return;
    grid[r][c].terrain = TERRAIN.WALL;
    wallOrder.push(grid[r][c]);
  };

  function divide(x, y, width, height) {
    if (width < 3 || height < 3) return;

    const horizontal = chooseOrientation(width, height) === 'horizontal';

    if (horizontal) {
      const wallRow = randInt(y, y + height - 3) + 1; // keep off outer edges
      const gapCol = randInt(x, x + width - 1);
      for (let c = x; c < x + width; c++) {
        if (c !== gapCol) addWall(wallRow, c);
      }
      divide(x, y, width, wallRow - y);
      divide(x, wallRow + 1, width, y + height - wallRow - 1);
    } else {
      const wallCol = randInt(x, x + width - 3) + 1;
      const gapRow = randInt(y, y + height - 1);
      for (let r = y; r < y + height; r++) {
        if (r !== gapRow) addWall(r, wallCol);
      }
      divide(x, y, wallCol - x, height);
      divide(wallCol + 1, y, x + width - wallCol - 1, height);
    }
  }

  // A one-cell-thick border keeps the maze visually contained.
  for (let c = 0; c < cols; c++) {
    addWall(0, c);
    addWall(rows - 1, c);
  }
  for (let r = 0; r < rows; r++) {
    addWall(r, 0);
    addWall(r, cols - 1);
  }

  divide(1, 1, cols - 2, rows - 2);

  return wallOrder;
}

import { getNeighbors, reconstructPath } from '../utils/grid.js';

export function runBFS(grid, start, end) {
  const visitedInOrder = [];
  const queue = [start];
  start.isVisited = true;
  start.distance = 0;

  while (queue.length > 0) {
    const current = queue.shift();
    visitedInOrder.push(current);

    if (current === end) {
      return { visitedInOrder, path: reconstructPath(end), found: true };
    }

    for (const neighbor of getNeighbors(grid, current)) {
      if (neighbor.isVisited) continue;
      neighbor.isVisited = true;
      neighbor.distance = current.distance + 1;
      neighbor.previousNode = current;
      queue.push(neighbor);
    }
  }

  return { visitedInOrder, path: [], found: false };
}

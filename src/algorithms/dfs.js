import { getNeighbors, reconstructPath } from '../utils/grid.js';

// Depth-First Search: commits to one direction and follows it until it runs out of room n backtracks. 
export function runDFS(grid, start, end) {
  const visitedInOrder = [];
  const stack = [start];
  const seen = new Set([start]);

  while (stack.length > 0) {
    const current = stack.pop();
    if (current.isVisited) continue;
    current.isVisited = true;
    visitedInOrder.push(current);

    if (current === end) {
      return { visitedInOrder, path: reconstructPath(end), found: true };
    }

    for (const neighbor of getNeighbors(grid, current)) {
      if (seen.has(neighbor)) continue;
      seen.add(neighbor);
      neighbor.previousNode = current;
      stack.push(neighbor);
    }
  }

  return { visitedInOrder, path: [], found: false };
}

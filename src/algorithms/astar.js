import { getNeighbors, reconstructPath, manhattan, TERRAIN_COST } from '../utils/grid.js';
import PriorityQueue from '../utils/priorityQueue.js';


export function runAStar(grid, start, end) {
  const visitedInOrder = [];
  const pq = new PriorityQueue((a, b) => a.fScore - b.fScore);

  start.gScore = 0;
  start.fScore = manhattan(start, end);
  pq.push(start);

  while (!pq.isEmpty()) {
    const current = pq.pop();
    if (current.isVisited) continue;
    current.isVisited = true;
    visitedInOrder.push(current);

    if (current === end) {
      return { visitedInOrder, path: reconstructPath(end), found: true };
    }

    for (const neighbor of getNeighbors(grid, current)) {
      if (neighbor.isVisited) continue;
      const tentativeG = current.gScore + TERRAIN_COST[neighbor.terrain];
      if (tentativeG < neighbor.gScore) {
        neighbor.gScore = tentativeG;
        neighbor.fScore = tentativeG + manhattan(neighbor, end);
        neighbor.previousNode = current;
        pq.push(neighbor);
      }
    }
  }

  return { visitedInOrder, path: [], found: false };
}

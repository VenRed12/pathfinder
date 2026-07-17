import { getNeighbors, reconstructPath, TERRAIN_COST } from '../utils/grid.js';
import PriorityQueue from '../utils/priorityQueue.js';

// Dijkstra: always expands the cheapest known node next
export function runDijkstra(grid, start, end) {
  const visitedInOrder = [];
  const pq = new PriorityQueue((a, b) => a.distance - b.distance);

  start.distance = 0;
  pq.push(start);

  while (!pq.isEmpty()) {
    const current = pq.pop();
    if (current.isVisited) continue; // stale entry, see PriorityQueue notes
    current.isVisited = true;
    visitedInOrder.push(current);

    if (current === end) {
      return { visitedInOrder, path: reconstructPath(end), found: true };
    }

    for (const neighbor of getNeighbors(grid, current)) {
      if (neighbor.isVisited) continue;
      const candidate = current.distance + TERRAIN_COST[neighbor.terrain];
      if (candidate < neighbor.distance) {
        neighbor.distance = candidate;
        neighbor.previousNode = current;
        pq.push(neighbor);
      }
    }
  }

  return { visitedInOrder, path: [], found: false };
}

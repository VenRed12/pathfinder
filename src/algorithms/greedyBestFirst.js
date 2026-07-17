import { getNeighbors, reconstructPath, manhattan } from '../utils/grid.js';
import PriorityQueue from '../utils/priorityQueue.js';

// Greedy BestFirst: always chases whichever frontier node LOOKS closest to the goal in a straight line regarless of terrain cost 
export function runGreedyBestFirst(grid, start, end) {
  const visitedInOrder = [];
  const pq = new PriorityQueue((a, b) => manhattan(a, end) - manhattan(b, end));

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
      if (neighbor.isVisited || neighbor.previousNode) continue;
      neighbor.previousNode = current;
      pq.push(neighbor);
    }
  }

  return { visitedInOrder, path: [], found: false };
}

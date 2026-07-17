import { runBFS } from './bfs.js';
import { runDFS } from './dfs.js';
import { runDijkstra } from './dijkstra.js';
import { runAStar } from './astar.js';
import { runGreedyBestFirst } from './greedyBestFirst.js';
import { runBidirectional } from './bidirectional.js';

export const ALGORITHMS = [
  {
    id: 'bfs',
    label: 'Breadth-First Search',
    short: 'BFS',
    run: runBFS,
    respectsWeight: false,
    guaranteesShortest: true,
    blurb: 'Fewest steps. Blind to terrain cost.',
  },
  {
    id: 'dfs',
    label: 'Depth-First Search',
    short: 'DFS',
    run: runDFS,
    respectsWeight: false,
    guaranteesShortest: false,
    blurb: 'Finds a route, not the best one.',
  },
  {
    id: 'dijkstra',
    label: "Dijkstra's Algorithm",
    short: 'Dijkstra',
    run: runDijkstra,
    respectsWeight: true,
    guaranteesShortest: true,
    blurb: 'Cheapest route, terrain and all.',
  },
  {
    id: 'astar',
    label: 'A* Search',
    short: 'A*',
    run: runAStar,
    respectsWeight: true,
    guaranteesShortest: true,
    blurb: 'Cheapest route, found faster.',
  },
  {
    id: 'greedy',
    label: 'Greedy Best-First Search',
    short: 'Greedy',
    run: runGreedyBestFirst,
    respectsWeight: false,
    guaranteesShortest: false,
    blurb: 'Chases the goal, ignores the cost.',
  },
  {
    id: 'bidirectional',
    label: 'Bidirectional Search',
    short: 'Bidirectional',
    run: runBidirectional,
    respectsWeight: false,
    guaranteesShortest: true,
    blurb: 'Searches from both ends at once.',
  },
];

export function getAlgorithm(id) {
  return ALGORITHMS.find((a) => a.id === id);
}

import { generateRecursiveDivisionMaze } from './recursiveDivision.js';
import { generateRandomizedDFSMaze } from './randomizedDFS.js';
import { ensureSolvable } from './ensureSolvable.js';

function withSolvabilityGuarantee(generate) {
  return (grid, start, end) => {
    const order = generate(grid, start, end);
    ensureSolvable(grid, start, end);
    return order;
  };
}

export const MAZES = [
  { id: 'division', label: 'Recursive Division', generate: withSolvabilityGuarantee(generateRecursiveDivisionMaze) },
  { id: 'backtracker', label: 'Randomized DFS Carve', generate: withSolvabilityGuarantee(generateRandomizedDFSMaze) },
];

export function getMaze(id) {
  return MAZES.find((m) => m.id === id);
}

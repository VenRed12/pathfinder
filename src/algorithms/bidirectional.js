import { getNeighbors } from '../utils/grid.js';

// Bidirectional Search: runs BFS outward from the start AND backward
// from the end at the same time
export function runBidirectional(grid, start, end) {
  const visitedInOrder = [];

  const startSeen = new Map([[start, null]]); // node -> previous (start side)
  const endSeen = new Map([[end, null]]); // node -> previous (end side)
  let startFrontier = [start];
  let endFrontier = [end];

  const buildMeetingPath = (meetNode) => {
    const fromStart = [];
    let curr = meetNode;
    while (curr !== null) {
      fromStart.push(curr);
      curr = startSeen.get(curr);
    }
    fromStart.reverse();

    const fromEnd = [];
    curr = endSeen.get(meetNode);
    while (curr !== null) {
      fromEnd.push(curr);
      curr = endSeen.get(curr);
    }
    return [...fromStart, ...fromEnd];
  };

  while (startFrontier.length > 0 && endFrontier.length > 0) {
    // Expand whichever frontier is smaller
    const expandStartSide = startFrontier.length <= endFrontier.length;
    const frontier = expandStartSide ? startFrontier : endFrontier;
    const seenHere = expandStartSide ? startSeen : endSeen;
    const seenOther = expandStartSide ? endSeen : startSeen;
    const nextFrontier = [];

    for (const node of frontier) {
      if (!node.isVisited) {
        node.isVisited = true;
        visitedInOrder.push(node);
      }

      if (seenOther.has(node)) {
        return { visitedInOrder, path: buildMeetingPath(node), found: true };
      }

      for (const neighbor of getNeighbors(grid, node)) {
        if (seenHere.has(neighbor)) continue;
        seenHere.set(neighbor, node);
        nextFrontier.push(neighbor);

        if (seenOther.has(neighbor)) {
          if (!neighbor.isVisited) {
            neighbor.isVisited = true;
            visitedInOrder.push(neighbor);
          }
          return { visitedInOrder, path: buildMeetingPath(neighbor), found: true };
        }
      }
    }

    if (expandStartSide) startFrontier = nextFrontier;
    else endFrontier = nextFrontier;
  }

  return { visitedInOrder, path: [], found: false };
}

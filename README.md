# Field Survey — Pathfinding Visualizer

An interactive visualizer for comparing six pathfinding algorithms on the same
terrain: paint walls and weighted ground, drop in a generated maze, then watch
**Breadth-First Search**, **Depth-First Search**, **Dijkstra's Algorithm**,
**A\* Search**, **Greedy Best-First Search**, and **Bidirectional Search** each
find their own way from the start marker to the target — or compare all six
at once in a side-by-side field report.

## Running it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (typically `http://localhost:5173`).

```bash
npm run build    # production build, output in dist/
npm run preview  # serve the production build locally
```

## What makes this more than a walls-only visualizer

- **Weighted terrain.** Beyond walls, you can paint **sand** (costs 5 to
  cross) and **water** (costs 12 to cross). Dijkstra and A* route around
  expensive ground; BFS, DFS, and Greedy Best-First ignore cost entirely and
  will walk straight through it — the comparison view is built specifically
  to make that difference visible.
- **Maze generation.** Two generators — **Recursive Division** (carves a room
  by adding walls with a single doorway, recursively) and **Randomized DFS /
  recursive backtracker** (starts fully walled and tunnels a path via
  backtracking) — each with a very different visual character. Both run
  through a connectivity-repair pass (see below) that guarantees the result
  is always solvable.
- **Compare mode.** Runs all six algorithms once against the current board
  and reports cells swept, path length, weighted cost, and compute time for
  each, with the cheapest route flagged.

## Project structure

```
src/
  algorithms/       one file per search algorithm + a registry (index.js)
  maze/             two maze generators + a solvability-repair pass
  components/       Grid, Toolbar, StatsReadout, CompareTable, Legend
  utils/            grid data model, priority queue, animation batching
  styles/           design tokens (tokens.css) + component styles (App.css)
  App.jsx           state and orchestration
```

Every algorithm has the same signature — `run(grid, start, end) => { visitedInOrder, path, found }`
— which is what makes the comparison table possible: the UI doesn't know or
care how each one works internally, it just runs all six through the same
interface and tabulates the results.

## A bug worth mentioning

The first version of the Recursive Division generator produced a maze that
was disconnected from the target roughly 80% of the time. The cause: a
child chamber's own dividing wall is free to overwrite the one cell that a
parent wall's doorway depends on to connect its two sides. It's a known
subtlety in adapting that algorithm to a full-cell grid (the usual textbook
fix constrains walls and doorways to alternating rows/columns, which is easy
to get subtly wrong). Rather than trying to prove the generator can never do
this, `maze/ensureSolvable.js` runs a 0-1 BFS from start to end after
generation (stepping onto open ground costs 0, stepping onto a wall costs 1)
and carves open exactly the walls on that cheapest path — guaranteeing every
generated maze is solvable while changing as little of the generated layout
as possible. Both generators are wrapped with this repair pass in
`maze/index.js`.

## Design notes

The visual language ("Field Survey") treats the grid as a terrain chart
being surveyed rather than a plain puzzle board: brass marks the start
position, a flare-red marker marks the objective, and a teal sweep expands
outward as each algorithm explores — like sonar returns filling in a chart.
Row/column tick marks along the grid edges reinforce the survey framing.
Colors and type live in `src/styles/tokens.css` if you want to re-theme it.

## Known limitations

- The grid (18×38 by default, set in `App.jsx`) is fixed rather than
  responsive to window size — cell count stays constant and cells simply
  scale down on narrow screens. On phone-sized viewports this means small
  touch targets; painting terrain is comfortable on desktop and awkward on
  a small phone screen.
- Greedy Best-First and DFS intentionally do not guarantee a shortest or
  cheapest path — that's realistic algorithm behavior, not a bug.

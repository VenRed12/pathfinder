import { useCallback, useRef, useState } from 'react';
import Grid from './components/Grid.jsx';
import Toolbar from './components/Toolbar.jsx';
import StatsReadout from './components/StatsReadout.jsx';
import CompareTable from './components/CompareTable.jsx';
import Legend from './components/Legend.jsx';
import {
  createGrid,
  cloneGrid,
  resetSearchState,
  findStart,
  findEnd,
  pathWeightedCost,
  TERRAIN,
} from './utils/grid.js';
import { ALGORITHMS, getAlgorithm } from './algorithms/index.js';
import { getMaze } from './maze/index.js';
import { scatterTerrain } from './utils/scatterTerrain.js';
import { revealOverFrames, SPEED_PRESETS } from './utils/animate.js';
import './styles/App.css';

const ROWS = 18;
const COLS = 38;
const START_COORD = { row: Math.floor(ROWS / 2), col: Math.floor(COLS * 0.18) };
const END_COORD = { row: Math.floor(ROWS / 2), col: Math.floor(COLS * 0.82) };

const cellKey = (r, c) => `${r},${c}`;

function makeInitialGrid() {
  return createGrid(ROWS, COLS, START_COORD, END_COORD);
}

export default function App() {
  const [grid, setGrid] = useState(makeInitialGrid);
  const [brush, setBrush] = useState('wall');
  const [algorithmId, setAlgorithmId] = useState('astar');
  const [mazeId, setMazeId] = useState('division');
  const [speedId, setSpeedId] = useState('medium');

  const [visited, setVisited] = useState(() => new Set());
  const [path, setPath] = useState(() => new Set());
  const [status, setStatus] = useState('idle');
  const [runStats, setRunStats] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [compareResults, setCompareResults] = useState(null);

  const cancelledRef = useRef(false);

  const clearSweep = useCallback(() => {
    cancelledRef.current = true;
    setVisited(new Set());
    setPath(new Set());
    setStatus('idle');
    setRunStats(null);
    setIsRunning(false);
  }, []);

  const mutateGrid = useCallback(
    (mutator) => {
      clearSweep();
      setGrid((prev) => {
        const next = cloneGrid(prev);
        mutator(next);
        return next;
      });
    },
    [clearSweep]
  );

  const handlePaintCell = useCallback(
    (r, c, brushId) => {
      mutateGrid((next) => {
        const node = next[r][c];
        if (node.isStart || node.isEnd) return;
        node.terrain = brushId === 'erase' ? TERRAIN.EMPTY : TERRAIN[brushId.toUpperCase()];
      });
    },
    [mutateGrid]
  );

  const handleDragMarker = useCallback(
    (kind, r, c) => {
      mutateGrid((next) => {
        const target = next[r][c];
        if (kind === 'start' && target.isEnd) return;
        if (kind === 'end' && target.isStart) return;

        for (const row of next) {
          for (const node of row) {
            if (kind === 'start' && node.isStart) node.isStart = false;
            if (kind === 'end' && node.isEnd) node.isEnd = false;
          }
        }
        target.terrain = TERRAIN.EMPTY;
        if (kind === 'start') target.isStart = true;
        else target.isEnd = true;
      });
    },
    [mutateGrid]
  );

  const handleGenerateMaze = useCallback(() => {
    mutateGrid((next) => {
      const start = findStart(next);
      const end = findEnd(next);
      getMaze(mazeId).generate(next, start, end);
    });
  }, [mutateGrid, mazeId]);

  const handleRandomizeTerrain = useCallback(() => {
    mutateGrid((next) => {
      scatterTerrain(next);
    });
  }, [mutateGrid]);

  const handleClearBoard = useCallback(() => {
    clearSweep();
    setGrid(makeInitialGrid());
  }, [clearSweep]);

  const runOne = useCallback((algoId, sourceGrid) => {
    const working = cloneGrid(sourceGrid);
    resetSearchState(working);
    const start = findStart(working);
    const end = findEnd(working);
    const algo = getAlgorithm(algoId);
    const t0 = performance.now();
    const result = algo.run(working, start, end);
    const elapsedMs = performance.now() - t0;
    return { ...result, elapsedMs };
  }, []);

  const handleRun = useCallback(() => {
    if (isRunning) return;
    cancelledRef.current = false;
    setCompareResults(null);
    setVisited(new Set());
    setPath(new Set());
    setRunStats(null);
    setIsRunning(true);
    setStatus('visiting');

    const { visitedInOrder, path: foundPath, found, elapsedMs } = runOne(algorithmId, grid);
    const visitedCoords = visitedInOrder.map((n) => cellKey(n.row, n.col));
    const pathCoords = foundPath.map((n) => cellKey(n.row, n.col));
    const cost = found ? pathWeightedCost(foundPath) : 0;
    const preset = SPEED_PRESETS.find((s) => s.id === speedId);

    revealOverFrames(
      visitedCoords,
      preset.visitFrames,
      (batch) => {
        setVisited((prev) => {
          const next = new Set(prev);
          for (const k of batch) next.add(k);
          return next;
        });
      },
      () => {
        setRunStats({ elapsedMs, cost, pathLength: pathCoords.length, found });
        if (cancelledRef.current) return;
        if (found) {
          setStatus('tracing');
          revealOverFrames(
            pathCoords,
            preset.pathFrames,
            (batch) => {
              setPath((prev) => {
                const next = new Set(prev);
                for (const k of batch) next.add(k);
                return next;
              });
            },
            () => {
              if (cancelledRef.current) return;
              setStatus('found');
              setIsRunning(false);
            },
            cancelledRef
          );
        } else {
          setStatus('unreachable');
          setIsRunning(false);
        }
      },
      cancelledRef
    );
  }, [isRunning, runOne, algorithmId, grid, speedId]);

  const handleCompare = useCallback(() => {
    if (isRunning) return;
    clearSweep();
    const results = ALGORITHMS.map((algo) => {
      const { visitedInOrder, path: foundPath, found, elapsedMs } = runOne(algo.id, grid);
      return {
        id: algo.id,
        label: algo.label,
        visitedCount: visitedInOrder.length,
        pathLength: foundPath.length,
        cost: found ? pathWeightedCost(foundPath) : 0,
        elapsedMs,
        found,
      };
    });
    setCompareResults(results);
  }, [isRunning, clearSweep, runOne, grid]);

  const activeAlgo = getAlgorithm(algorithmId);

  return (
    <div className="app">
      <header className="app__header">
        <p className="eyebrow">Field Survey — pathfinding visualizer</p>
        <h1>Six ways to cross the same ground</h1>
        <p className="tagline">
          Paint walls and terrain, drop a maze, then watch Breadth-First, Depth-First, Dijkstra,
          A*, Greedy Best-First, and Bidirectional Search each find their own way from the brass
          marker to the flare.
        </p>
      </header>

      <main className="app__body">
        <section className="stage">
          <Grid
            grid={grid}
            visited={visited}
            path={path}
            brush={brush}
            disabled={isRunning}
            onPaintCell={handlePaintCell}
            onDragMarker={handleDragMarker}
          />
          <StatsReadout
            algorithmLabel={activeAlgo.label}
            status={status}
            visitedCount={visited.size}
            pathLength={runStats?.found ? runStats.pathLength : status === 'unreachable' ? 0 : null}
            cost={runStats?.found ? runStats.cost : null}
            elapsedMs={runStats?.elapsedMs}
          />
          <Legend />
          {compareResults && <CompareTable results={compareResults} onClose={() => setCompareResults(null)} />}
        </section>

        <Toolbar
          brush={brush}
          onBrushChange={setBrush}
          algorithmId={algorithmId}
          onAlgorithmChange={setAlgorithmId}
          mazeId={mazeId}
          onMazeChange={setMazeId}
          onGenerateMaze={handleGenerateMaze}
          onRandomizeTerrain={handleRandomizeTerrain}
          onClearBoard={handleClearBoard}
          onClearSearch={clearSweep}
          speedId={speedId}
          onSpeedChange={setSpeedId}
          onRun={handleRun}
          onCompare={handleCompare}
          disabled={isRunning}
        />
      </main>
    </div>
  );
}

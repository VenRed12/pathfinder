import { useCallback, useRef } from 'react';
import { TERRAIN } from '../utils/grid.js';

const key = (r, c) => `${r},${c}`;

export default function Grid({
  grid,
  visited,
  path,
  brush,
  disabled,
  onPaintCell,
  onDragMarker,
}) {
  const pointerState = useRef({ down: false, action: null }); // action: 'paint' | 'drag-start' | 'drag-end'

  const rows = grid.length;
  const cols = grid[0].length;

  const cellAction = useCallback(
    (node, isInitialPress) => {
      if (disabled) return;
      if (node.isStart) {
        pointerState.current = { down: true, action: 'drag-start' };
        return;
      }
      if (node.isEnd) {
        pointerState.current = { down: true, action: 'drag-end' };
        return;
      }
      if (isInitialPress) {
        pointerState.current = { down: true, action: 'paint' };
      }
      const { action } = pointerState.current;
      if (action === 'drag-start') onDragMarker('start', node.row, node.col);
      else if (action === 'drag-end') onDragMarker('end', node.row, node.col);
      else onPaintCell(node.row, node.col, brush);
    },
    [disabled, brush, onPaintCell, onDragMarker]
  );

  const handleMouseDown = (node) => (e) => {
    e.preventDefault();
    cellAction(node, true);
  };
  const handleMouseEnter = (node) => () => {
    if (pointerState.current.down) cellAction(node, false);
  };
  const handleMouseUp = () => {
    pointerState.current = { down: false, action: null };
  };

  return (
    <div className="survey" onMouseLeave={handleMouseUp}>
      <div className="survey__ruler survey__ruler--top">
        {Array.from({ length: cols }).map((_, c) => (
          <span key={c}>{c % 5 === 0 ? c : ''}</span>
        ))}
      </div>
      <div className="survey__body">
        <div className="survey__ruler survey__ruler--side">
          {Array.from({ length: rows }).map((_, r) => (
            <span key={r}>{r % 5 === 0 ? r : ''}</span>
          ))}
        </div>
        <div
          className="survey__grid"
          style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
          onMouseUp={handleMouseUp}
          role="grid"
          aria-label="Terrain survey grid"
        >
          {grid.map((row) =>
            row.map((node) => {
              const k = key(node.row, node.col);
              const isPath = path.has(k);
              const isVisited = !isPath && visited.has(k);
              const classes = ['cell'];
              if (node.terrain !== TERRAIN.EMPTY) classes.push(`cell--${node.terrain}`);
              if (node.isStart) classes.push('cell--start');
              else if (node.isEnd) classes.push('cell--end');
              else if (isPath) classes.push('cell--path');
              else if (isVisited) classes.push('cell--visited');

              return (
                <div
                  key={k}
                  className={classes.join(' ')}
                  onMouseDown={handleMouseDown(node)}
                  onMouseEnter={handleMouseEnter(node)}
                  role="gridcell"
                  aria-label={
                    node.isStart ? 'Start' : node.isEnd ? 'End' : `row ${node.row} column ${node.col}`
                  }
                />
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

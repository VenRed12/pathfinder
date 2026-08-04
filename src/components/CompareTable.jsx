export default function CompareTable({ results, onClose }) {
  const maxVisited = Math.max(1, ...results.map((r) => r.visitedCount));
  const cheapest = Math.min(...results.filter((r) => r.found).map((r) => r.cost));

  return (
    <div className="compare" role="region" aria-label="Algorithm comparison">
      <div className="compare__head">
        <div>
          <h2 className="panel__title">Field report — all six strategies, same ground</h2>
          <p className="panel__note">
            Every algorithm ran once against the current terrain, start, and target. Lower cost
            and fewer cells swept both indicate a more efficient search.
          </p>
        </div>
        <button type="button" className="btn btn--ghost" onClick={onClose}>
          Close report
        </button>
      </div>

      <div className="compare__table" role="table">
        <div className="compare__row compare__row--head" role="row">
          <span role="columnheader">Strategy</span>
          <span role="columnheader">Cells swept</span>
          <span role="columnheader">Path length</span>
          <span role="columnheader">Weighted cost</span>
          <span role="columnheader">Time</span>
          <span role="columnheader">Result</span>
        </div>
        {results.map((r) => (
          <div className="compare__row" role="row" key={r.id}>
            <span className="compare__strategy" role="cell">
              {r.label}
            </span>
            <span role="cell" className="compare__bar-cell">
              <span className="compare__bar" style={{ width: `${(r.visitedCount / maxVisited) * 100}%` }} />
              <span className="compare__bar-value">{r.visitedCount}</span>
            </span>
            <span role="cell" className="mono">
              {r.found ? r.pathLength : '—'}
            </span>
            <span role="cell" className="mono">
              {r.found ? r.cost : '—'}
              {r.found && r.cost === cheapest && <span className="pill">cheapest</span>}
            </span>
            <span role="cell" className="mono">
              {r.elapsedMs.toFixed(2)}ms
            </span>
            <span role="cell" className={r.found ? 'status--found' : 'status--unreachable'}>
              {r.found ? 'Found' : 'No route'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

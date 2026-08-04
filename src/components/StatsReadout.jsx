export default function StatsReadout({ algorithmLabel, status, visitedCount, pathLength, cost, elapsedMs }) {
  return (
    <div className="readout" role="status">
      <div className="readout__cell readout__cell--wide">
        <span className="readout__label">Strategy</span>
        <span className="readout__value readout__value--text">{algorithmLabel}</span>
      </div>
      <div className="readout__cell">
        <span className="readout__label">Status</span>
        <span className={`readout__value readout__value--text status--${status}`}>
          {status === 'idle' && 'Standing by'}
          {status === 'visiting' && 'Sweeping'}
          {status === 'tracing' && 'Tracing route'}
          {status === 'found' && 'Route found'}
          {status === 'unreachable' && 'No route'}
        </span>
      </div>
      <div className="readout__cell">
        <span className="readout__label">Cells swept</span>
        <span className="readout__value">{visitedCount}</span>
      </div>
      <div className="readout__cell">
        <span className="readout__label">Path length</span>
        <span className="readout__value">{pathLength || '—'}</span>
      </div>
      <div className="readout__cell">
        <span className="readout__label">Weighted cost</span>
        <span className="readout__value">{cost || '—'}</span>
      </div>
      <div className="readout__cell">
        <span className="readout__label">Compute time</span>
        <span className="readout__value">{elapsedMs != null ? `${elapsedMs.toFixed(2)}ms` : '—'}</span>
      </div>
    </div>
  );
}

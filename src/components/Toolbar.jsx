import { ALGORITHMS } from '../algorithms/index.js';
import { MAZES } from '../maze/index.js';
import { SPEED_PRESETS } from '../utils/animate.js';

const BRUSHES = [
  { id: 'wall', label: 'Wall', hint: 'Blocks every route' },
  { id: 'sand', label: 'Sand', hint: 'Costs 5 to cross' },
  { id: 'water', label: 'Water', hint: 'Costs 12 to cross' },
  { id: 'erase', label: 'Erase', hint: 'Back to open ground' },
];

export default function Toolbar({
  brush,
  onBrushChange,
  algorithmId,
  onAlgorithmChange,
  mazeId,
  onMazeChange,
  onGenerateMaze,
  onRandomizeTerrain,
  onClearBoard,
  onClearSearch,
  speedId,
  onSpeedChange,
  onRun,
  onCompare,
  disabled,
}) {
  const activeAlgo = ALGORITHMS.find((a) => a.id === algorithmId);

  return (
    <div className="rail" aria-label="Controls">
      <section className="panel">
        <h2 className="panel__title">01 / Terrain brush</h2>
        <div className="brush-grid">
          {BRUSHES.map((b) => (
            <button
              key={b.id}
              type="button"
              className={`brush ${brush === b.id ? 'is-active' : ''}`}
              onClick={() => onBrushChange(b.id)}
              disabled={disabled}
            >
              <span className={`brush__swatch brush__swatch--${b.id}`} />
              <span className="brush__label">{b.label}</span>
              <span className="brush__hint">{b.hint}</span>
            </button>
          ))}
        </div>
        <p className="panel__note">Drag the brass and flare markers to move the start and target.</p>
      </section>

      <section className="panel">
        <h2 className="panel__title">02 / Generate ground</h2>
        <div className="field-row">
          <select
            className="select"
            value={mazeId}
            onChange={(e) => onMazeChange(e.target.value)}
            disabled={disabled}
          >
            {MAZES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
          <button type="button" className="btn btn--ghost" onClick={onGenerateMaze} disabled={disabled}>
            Generate
          </button>
        </div>
        <div className="field-row">
          <button type="button" className="btn btn--ghost" onClick={onRandomizeTerrain} disabled={disabled}>
            Scatter terrain
          </button>
          <button type="button" className="btn btn--ghost" onClick={onClearBoard} disabled={disabled}>
            Clear board
          </button>
        </div>
      </section>

      <section className="panel">
        <h2 className="panel__title">03 / Strategy</h2>
        <select
          className="select"
          value={algorithmId}
          onChange={(e) => onAlgorithmChange(e.target.value)}
          disabled={disabled}
        >
          {ALGORITHMS.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label}
            </option>
          ))}
        </select>
        {activeAlgo && <p className="panel__note">{activeAlgo.blurb}</p>}
      </section>

      <section className="panel">
        <h2 className="panel__title">04 / Sweep speed</h2>
        <div className="speed-row" role="radiogroup" aria-label="Animation speed">
          {SPEED_PRESETS.map((s) => (
            <button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={speedId === s.id}
              className={`speed-toggle ${speedId === s.id ? 'is-active' : ''}`}
              onClick={() => onSpeedChange(s.id)}
              disabled={disabled}
            >
              {s.label}
            </button>
          ))}
        </div>
      </section>

      <section className="panel panel--actions">
        <button type="button" className="btn btn--primary" onClick={onRun} disabled={disabled}>
          Run survey
        </button>
        <button type="button" className="btn btn--secondary" onClick={onCompare} disabled={disabled}>
          Compare all six
        </button>
        <button type="button" className="btn btn--ghost" onClick={onClearSearch} disabled={disabled}>
          Clear sweep
        </button>
      </section>
    </div>
  );
}

const ENTRIES = [
  { swatch: 'start', label: 'Start marker' },
  { swatch: 'end', label: 'Target marker' },
  { swatch: 'wall', label: 'Wall — impassable' },
  { swatch: 'sand', label: 'Sand — cost 5' },
  { swatch: 'water', label: 'Water — cost 12' },
  { swatch: 'visited', label: 'Swept by search' },
  { swatch: 'path', label: 'Final route' },
];

export default function Legend() {
  return (
    <ul className="legend">
      {ENTRIES.map((e) => (
        <li key={e.swatch} className="legend__item">
          <span className={`legend__swatch legend__swatch--${e.swatch}`} />
          {e.label}
        </li>
      ))}
    </ul>
  );
}

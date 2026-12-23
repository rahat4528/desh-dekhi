import { DIVISIONS } from '../data/places';

export function DivisionFilter({ selected, onSelect }) {
  return (
    <div className="filter-group">
      <span className="filter-label" id="division-filter-label">
        Division
      </span>
      <div className="filter-chips" role="group" aria-labelledby="division-filter-label">
        <button
          type="button"
          className={`filter-chip ${selected === '' ? 'is-active' : ''}`}
          aria-pressed={selected === ''}
          onClick={() => onSelect('')}
        >
          All
        </button>
        {DIVISIONS.map((division) => (
          <button
            key={division.name}
            type="button"
            className={`filter-chip ${selected === division.name ? 'is-active' : ''}`}
            aria-pressed={selected === division.name}
            onClick={() => onSelect(division.name)}
          >
            {division.name}
          </button>
        ))}
      </div>
    </div>
  );
}

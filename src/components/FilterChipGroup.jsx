export function FilterChipGroup({ label, labelId, options, selected, onSelect }) {
  return (
    <div className="filter-group">
      <span className="filter-label" id={labelId}>
        {label}
      </span>
      <div className="filter-chips" role="group" aria-labelledby={labelId}>
        <button
          type="button"
          className={`filter-chip ${selected === '' ? 'is-active' : ''}`}
          aria-pressed={selected === ''}
          onClick={() => onSelect('')}
        >
          All
        </button>
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={`filter-chip ${selected === option ? 'is-active' : ''}`}
            aria-pressed={selected === option}
            onClick={() => onSelect(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

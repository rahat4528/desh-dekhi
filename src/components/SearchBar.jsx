export function SearchBar({ value, onChange, id = 'places-search', label = 'Search places' }) {
  return (
    <div className="search-field">
      <label htmlFor={id} className="filter-label">
        {label}
      </label>
      <div className="search-input-wrap">
        <input
          id={id}
          type="search"
          className="search-input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search by English/Bangla name, district, or division..."
        />
        {value && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => onChange('')}
            aria-label="Clear search text"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

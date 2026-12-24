import { useRef } from 'react';

export function SearchBar({ value, onChange, id = 'places-search', label = 'Search places' }) {
  const isComposingRef = useRef(false);

  function handleChange(event) {
    onChange(event.target.value, { isComposing: isComposingRef.current });
  }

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
          onChange={handleChange}
          onCompositionStart={() => {
            isComposingRef.current = true;
          }}
          onCompositionEnd={(event) => {
            isComposingRef.current = false;
            onChange(event.currentTarget.value, { isComposing: false });
          }}
          placeholder="Search by English/Bangla name, district, or division..."
        />
        {value && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => onChange('', { isComposing: false })}
            aria-label="Clear search text"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

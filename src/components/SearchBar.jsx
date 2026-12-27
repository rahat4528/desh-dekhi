import { useEffect, useRef } from 'react';

export function SearchBar({ value, onChange, id = 'places-search', label = 'Search places' }) {
  const inputRef = useRef(null);
  const isComposingRef = useRef(false);
  // Track query values we emitted to the URL so React Router round-trips never overwrite
  // the live DOM input value and reset cursor position or Bangla IME composition.
  const pendingValuesRef = useRef(new Set());

  useEffect(() => {
    if (pendingValuesRef.current.has(value)) {
      pendingValuesRef.current.delete(value);
      return;
    }
    if (inputRef.current && inputRef.current.value !== value) {
      inputRef.current.value = value;
    }
  }, [value]);

  function emitChange(nextValue) {
    if (pendingValuesRef.current.size > 20) {
      pendingValuesRef.current.clear();
    }
    pendingValuesRef.current.add(nextValue);
    onChange(nextValue);
  }

  function handleChange(event) {
    if (!isComposingRef.current) {
      emitChange(event.target.value);
    }
  }

  function handleClear() {
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.focus();
    }
    emitChange('');
  }

  return (
    <div className="search-field">
      <label htmlFor={id} className="filter-label">
        {label}
      </label>
      <div className="search-input-wrap">
        <input
          ref={inputRef}
          id={id}
          type="search"
          className="search-input"
          defaultValue={value}
          onChange={handleChange}
          onCompositionStart={() => {
            isComposingRef.current = true;
          }}
          onCompositionEnd={(event) => {
            isComposingRef.current = false;
            emitChange(event.currentTarget.value);
          }}
          placeholder="Search by English/Bangla name, district, or division..."
        />
        {Boolean(value) && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={handleClear}
            aria-label="Clear search text"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

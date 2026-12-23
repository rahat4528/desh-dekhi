import { CATEGORIES } from '../data/places';

export function CategoryFilter({ selected, onSelect }) {
  return (
    <div className="filter-group">
      <span className="filter-label" id="category-filter-label">
        Category
      </span>
      <div className="filter-chips" role="group" aria-labelledby="category-filter-label">
        <button
          type="button"
          className={`filter-chip ${selected === '' ? 'is-active' : ''}`}
          aria-pressed={selected === ''}
          onClick={() => onSelect('')}
        >
          All
        </button>
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-chip ${selected === category ? 'is-active' : ''}`}
            aria-pressed={selected === category}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

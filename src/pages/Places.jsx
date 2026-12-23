import { useSearchParams } from 'react-router-dom';
import { PLACES } from '../data/places';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { filterPlaces, parsePlaceFilters } from '../utils/filterPlaces';
import { getCurrentMonthNumber } from '../utils/season';
import { SearchBar } from '../components/SearchBar';
import { DivisionFilter } from '../components/DivisionFilter';
import { CategoryFilter } from '../components/CategoryFilter';
import { MonthSelect } from '../components/MonthSelect';
import { PlaceGrid } from '../components/PlaceGrid';
import { EmptyState } from '../components/EmptyState';

export default function Places() {
  useDocumentTitle('All Places');
  const [searchParams, setSearchParams] = useSearchParams();

  // Keep URL query params as the single source of truth so links are shareable
  const filters = parsePlaceFilters(searchParams);
  const currentMonth = getCurrentMonthNumber();

  // Derive filtered results during render instead of duplicating them into state
  const filteredPlaces = filterPlaces(PLACES, filters, currentMonth);

  function updateFilter(key, value) {
    const next = new URLSearchParams(searchParams);
    const isDefaultSort = key === 'sort' && value === 'featured';

    if (!value || isDefaultSort) {
      next.delete(key);
    } else {
      next.set(key, value);
    }

    // Use replace mode so typing or rapid filter adjustments do not flood browser history
    setSearchParams(next, { replace: true });
  }

  function clearFilters() {
    setSearchParams({}, { replace: true });
  }

  const hasActiveFilters = Boolean(
    filters.q || filters.division || filters.category || filters.month || filters.sort !== 'featured'
  );

  const countText = `Showing ${filteredPlaces.length} ${
    filteredPlaces.length === 1 ? 'place' : 'places'
  }`;

  return (
    <main id="main-content" className="container page-content" tabIndex={-1}>
      <header className="page-header">
        <h1>Explore Bangladesh</h1>
        <p className="page-lead">
          Filter all {PLACES.length} destinations by division, category, or travel month.
        </p>
      </header>

      <section className="filters-panel" aria-label="Search and filter destinations">
        <div className="filters-top-row">
          <SearchBar
            value={filters.q}
            onChange={(value) => updateFilter('q', value)}
          />
          <MonthSelect
            value={filters.month}
            onChange={(value) => updateFilter('month', value)}
          />
          <div className="select-field">
            <label htmlFor="sort-select" className="filter-label">
              Sort by
            </label>
            <select
              id="sort-select"
              className="select-input"
              value={filters.sort}
              onChange={(event) => updateFilter('sort', event.target.value)}
            >
              <option value="featured">Featured first</option>
              <option value="az">A to Z</option>
              <option value="season">In season first</option>
            </select>
          </div>
        </div>

        <DivisionFilter
          selected={filters.division}
          onSelect={(value) => updateFilter('division', value)}
        />
        <CategoryFilter
          selected={filters.category}
          onSelect={(value) => updateFilter('category', value)}
        />
      </section>

      <div className="results-toolbar">
        <p className="result-count" aria-live="polite">
          {countText}
        </p>
        {hasActiveFilters && (
          <button type="button" className="btn-link" onClick={clearFilters}>
            Clear search and filters
          </button>
        )}
      </div>

      {filteredPlaces.length > 0 ? (
        <PlaceGrid places={filteredPlaces} />
      ) : (
        <EmptyState onAction={clearFilters} />
      )}
    </main>
  );
}

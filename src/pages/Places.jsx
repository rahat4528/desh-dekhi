import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PLACES } from '../data/places';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { filterPlaces, parsePlaceFilters } from '../utils/filterPlaces';
import { getCurrentMonthNumber } from '../utils/season';
import { SearchBar } from '../components/SearchBar';
import { DivisionFilter } from '../components/DivisionFilter';
import { CategoryFilter } from '../components/CategoryFilter';
import { MonthSelect } from '../components/MonthSelect';
import { SortSelect } from '../components/SortSelect';
import { PlaceGrid } from '../components/PlaceGrid';
import { EmptyState } from '../components/EmptyState';

export default function Places() {
  useDocumentTitle('All Places');
  const [searchParams, setSearchParams] = useSearchParams();

  // Keep URL query params as the single source of truth so filter links are shareable
  const filters = parsePlaceFilters(searchParams);
  const currentMonth = getCurrentMonthNumber();

  // Keep a local draft of the search box so cursor position & Bangla IME composition
  // never jump during URL updates, syncing back whenever the URL changes externally (e.g. Back/Home).
  const [searchDraft, setSearchDraft] = useState(filters.q);
  const [prevUrlQ, setPrevUrlQ] = useState(filters.q);

  if (filters.q !== prevUrlQ) {
    setPrevUrlQ(filters.q);
    setSearchDraft(filters.q);
  }

  // Derive filtered results during render instead of copying them into state with useEffect
  const filteredPlaces = filterPlaces(
    PLACES,
    { ...filters, q: searchDraft },
    currentMonth
  );

  function updateFilter(key, value) {
    const next = new URLSearchParams(searchParams);
    const isDefaultSort = key === 'sort' && value === 'featured';

    if (!value || isDefaultSort) {
      next.delete(key);
    } else {
      next.set(key, value);
    }

    // Use replace mode only while typing so keystrokes do not clutter browser history,
    // while discrete filter selections remain navigable via Back/Forward.
    setSearchParams(next, { replace: key === 'q' });
  }

  function handleSearchChange(nextValue, { isComposing } = {}) {
    setSearchDraft(nextValue);
    if (!isComposing) {
      setPrevUrlQ(nextValue);
      updateFilter('q', nextValue);
    }
  }

  function clearFilters() {
    setSearchDraft('');
    setPrevUrlQ('');
    const next = new URLSearchParams();
    // Reset search, division, category, and month while preserving the user's chosen sort order
    if (filters.sort && filters.sort !== 'featured') {
      next.set('sort', filters.sort);
    }
    setSearchParams(next, { replace: false });
  }

  const hasActiveFilters = Boolean(
    searchDraft || filters.division || filters.category || filters.month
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
          <SearchBar value={searchDraft} onChange={handleSearchChange} />
          <MonthSelect
            value={filters.month}
            onChange={(value) => updateFilter('month', value)}
          />
          <SortSelect
            value={filters.sort}
            onChange={(value) => updateFilter('sort', value)}
          />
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
        {hasActiveFilters && filteredPlaces.length > 0 && (
          <button type="button" className="btn-link" onClick={clearFilters}>
            Clear search and filters
          </button>
        )}
      </div>

      {filteredPlaces.length > 0 ? (
        <PlaceGrid places={filteredPlaces} headingLevel="h2" />
      ) : (
        <EmptyState onAction={clearFilters} />
      )}
    </main>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, DIVISIONS, PLACES } from '../data/places';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { MONTHS, getCurrentMonthNumber, getInSeasonPlaces, getMonthName } from '../utils/season';
import { Hero } from '../components/Hero';
import { PlaceGrid } from '../components/PlaceGrid';
import { DivisionCard } from '../components/DivisionCard';

export default function Home() {
  useDocumentTitle('');

  const [selectedMonth, setSelectedMonth] = useState(() => getCurrentMonthNumber());
  const selectedMonthName = getMonthName(selectedMonth);
  const inSeasonPlaces = getInSeasonPlaces(PLACES, selectedMonth, 6);
  const inSeasonIds = new Set(inSeasonPlaces.map((p) => p.id));

  // Avoid repeating cards already shown in "Good to visit" above:
  // pick up to 6 remaining places across diverse divisions (featured first, then alphabetical)
  const moreHighlights = [];
  const usedDivisions = new Set();
  const remaining = PLACES.filter((p) => !inSeasonIds.has(p.id)).sort(
    (a, b) => Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name)
  );
  for (const place of remaining) {
    if (!usedDivisions.has(place.division)) {
      usedDivisions.add(place.division);
      moreHighlights.push(place);
      if (moreHighlights.length === 6) break;
    }
  }
  if (moreHighlights.length < 6) {
    for (const place of remaining) {
      if (!moreHighlights.includes(place)) {
        moreHighlights.push(place);
        if (moreHighlights.length === 6) break;
      }
    }
  }

  const divisionCounts = DIVISIONS.map((division) => ({
    ...division,
    count: PLACES.filter((place) => place.division === division.name).length,
  }));

  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />

      <section className="stats-strip" aria-label="Collection summary">
        <div className="container stats-grid">
          <div className="stat-card">
            <span className="stat-value">{PLACES.length}</span>
            <span className="stat-label">Tourist Places</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{DIVISIONS.length}</span>
            <span className="stat-label">Divisions</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{CATEGORIES.length}</span>
            <span className="stat-label">Categories</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Good to visit in {selectedMonthName}</h2>
              <p className="section-subtitle">
                Destinations in their recommended travel season, featured picks first.
              </p>
            </div>
            <div className="section-controls">
              <div className="inline-select">
                <label htmlFor="home-month-preview" className="inline-select-label">
                  Preview month
                </label>
                <select
                  id="home-month-preview"
                  className="select-input"
                  value={selectedMonth}
                  onChange={(event) => setSelectedMonth(Number(event.target.value))}
                >
                  {MONTHS.map((month) => (
                    <option key={month.number} value={month.number}>
                      {month.name}
                    </option>
                  ))}
                </select>
              </div>
              <Link to={`/places?month=${selectedMonth}`} className="section-link">
                See all →
              </Link>
            </div>
          </div>

          {inSeasonPlaces.length > 0 ? (
            <PlaceGrid places={inSeasonPlaces} />
          ) : (
            <div className="empty-state">
              <p>
                None of our places is at its best in {selectedMonthName}. Pick another month or
                browse all places.
              </p>
              <Link to="/places" className="btn btn-primary">
                Browse all places
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>More places across Bangladesh</h2>
              <p className="section-subtitle">
                Diverse heritage, coastal, and nature picks from across the divisions.
              </p>
            </div>
            <Link to="/places" className="section-link">
              Explore all {PLACES.length} places →
            </Link>
          </div>
          <PlaceGrid places={moreHighlights} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Explore by division</h2>
              <p className="section-subtitle">
                Browse destinations across all eight administrative divisions of Bangladesh.
              </p>
            </div>
          </div>

          <div className="division-grid">
            {divisionCounts.map((division) => (
              <DivisionCard
                key={division.name}
                division={division}
                count={division.count}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

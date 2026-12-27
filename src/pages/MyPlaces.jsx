import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { DIVISIONS, PLACES } from '../data/places';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useSavedPlaces } from '../hooks/useSavedPlaces';
import { PlaceGrid } from '../components/PlaceGrid';

const PLACE_BY_ID = new Map(PLACES.map((place) => [place.id, place]));

export default function MyPlaces() {
  useDocumentTitle('My Places');
  const [activeTab, setActiveTab] = useState('wishlist');
  const { wishlistIds, visitedIds } = useSavedPlaces();
  const wishlistTabRef = useRef(null);
  const visitedTabRef = useRef(null);

  // Render in the user's saved order rather than raw dataset order
  const wishlistPlaces = wishlistIds.map((id) => PLACE_BY_ID.get(id)).filter(Boolean);
  const visitedPlaces = visitedIds.map((id) => PLACE_BY_ID.get(id)).filter(Boolean);

  const visitedDivisions = new Set(visitedPlaces.map((place) => place.division)).size;
  const totalPlaces = PLACES.length;
  const totalDivisions = DIVISIONS.length;
  const progressPercent = totalPlaces > 0 ? Math.round((visitedPlaces.length / totalPlaces) * 100) : 0;

  function selectAndFocusTab(nextTab) {
    setActiveTab(nextTab);
    if (nextTab === 'wishlist') {
      wishlistTabRef.current?.focus();
    } else {
      visitedTabRef.current?.focus();
    }
  }

  function handleTabKeyDown(event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      selectAndFocusTab(activeTab === 'wishlist' ? 'visited' : 'wishlist');
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectAndFocusTab('wishlist');
    } else if (event.key === 'End') {
      event.preventDefault();
      selectAndFocusTab('visited');
    }
  }

  const showingPlaces = activeTab === 'wishlist' ? wishlistPlaces : visitedPlaces;

  return (
    <main id="main-content" className="container page-content" tabIndex={-1}>
      <header className="page-header">
        <h1>My Places</h1>
        <p className="page-lead">
          Keep track of destinations you want to visit and places you have already explored.
        </p>
      </header>

      <section className="progress-card" aria-label="Travel progress">
        <div className="progress-card-top">
          <p className="progress-summary">
            You have visited <strong>{visitedPlaces.length}</strong> of {totalPlaces}{' '}
            {totalPlaces === 1 ? 'place' : 'places'} in <strong>{visitedDivisions}</strong> of{' '}
            {totalDivisions} divisions
          </p>
          <span className="progress-percent">{progressPercent}%</span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-label="Visited places progress"
          aria-valuemin={0}
          aria-valuemax={totalPlaces}
          aria-valuenow={visitedPlaces.length}
        >
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </section>

      <div className="tabs-bar" role="tablist" aria-label="Saved destination lists">
        <button
          ref={wishlistTabRef}
          id="tab-wishlist"
          type="button"
          role="tab"
          aria-selected={activeTab === 'wishlist'}
          aria-controls="panel-saved-places"
          tabIndex={activeTab === 'wishlist' ? 0 : -1}
          className={`tab-btn ${activeTab === 'wishlist' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('wishlist')}
          onKeyDown={handleTabKeyDown}
        >
          Wishlist ({wishlistPlaces.length})
        </button>
        <button
          ref={visitedTabRef}
          id="tab-visited"
          type="button"
          role="tab"
          aria-selected={activeTab === 'visited'}
          aria-controls="panel-saved-places"
          tabIndex={activeTab === 'visited' ? 0 : -1}
          className={`tab-btn ${activeTab === 'visited' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('visited')}
          onKeyDown={handleTabKeyDown}
        >
          Visited ({visitedPlaces.length})
        </button>
      </div>

      <section
        id="panel-saved-places"
        role="tabpanel"
        aria-labelledby={activeTab === 'wishlist' ? 'tab-wishlist' : 'tab-visited'}
        className="tab-panel"
      >
        {showingPlaces.length > 0 ? (
          <PlaceGrid places={showingPlaces} headingLevel="h2" />
        ) : (
          <div className="empty-state">
            <h2>
              {activeTab === 'wishlist'
                ? 'Your wishlist is empty'
                : 'No visited places marked yet'}
            </h2>
            <p>
              {activeTab === 'wishlist'
                ? 'Open any destination page or click Wishlist on a card to save places for your next trip.'
                : 'Once you visit a destination, mark it as Visited to track your progress across Bangladesh.'}
            </p>
            <Link to="/places" className="btn btn-primary">
              Explore all places
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

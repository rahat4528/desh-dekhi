import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CATEGORY_COLORS, PLACES } from '../data/places';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useSavedPlaces } from '../hooks/useSavedPlaces';
import { getRelatedPlaces } from '../utils/related';
import { getCurrentMonthNumber, isInSeason } from '../utils/season';
import { MonthStrip } from '../components/MonthStrip';
import { PlaceCard } from '../components/PlaceCard';
import NotFound from './NotFound';

export default function PlaceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const place = PLACES.find((item) => item.id === id);

  useDocumentTitle(place ? place.name : 'Page Not Found');

  const { isWishlisted, isVisited, toggleWishlist, toggleVisited } = useSavedPlaces();
  const [shareState, setShareState] = useState({ id: '', message: '' });
  const [failedImageId, setFailedImageId] = useState('');

  if (!place) {
    return <NotFound />;
  }

  const shareStatus = shareState.id === place.id ? shareState.message : '';
  const imageError = failedImageId === place.id;
  const inSeason = isInSeason(place, getCurrentMonthNumber());
  const wishlisted = isWishlisted(place.id);
  const visited = isVisited(place.id);
  const relatedPlaces = getRelatedPlaces(PLACES, place);
  const headerColor = CATEGORY_COLORS[place.category] ?? '#006A4E';

  function handleBack() {
    // Only navigate back in history when the user actually arrived from another in-app route
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate('/places');
    }
  }

  async function handleShare() {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${place.name} — Desh Dekhi`,
          text: place.shortDescription,
          url: shareUrl,
        });
        setShareState({ id: place.id, message: 'Shared' });
        return;
      } catch (error) {
        if (error && error.name === 'AbortError') {
          return;
        }
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setShareState({ id: place.id, message: 'Link copied' });
        return;
      } catch {
        /* Fall through to text fallback below */
      }
    }

    setShareState({ id: place.id, message: `Copy this link: ${shareUrl}` });
  }

  return (
    <main id="main-content" className="container page-content" tabIndex={-1}>
      <div className="details-topbar">
        <button type="button" className="btn btn-outline" onClick={handleBack}>
          ← Back
        </button>
        <div className="details-actions">
          <button
            type="button"
            className={`btn ${wishlisted ? 'btn-primary' : 'btn-outline'}`}
            aria-pressed={wishlisted}
            onClick={() => toggleWishlist(place.id)}
          >
            {wishlisted ? 'In wishlist ✓' : 'Add to wishlist'}
          </button>
          <button
            type="button"
            className={`btn ${visited ? 'btn-primary' : 'btn-outline'}`}
            aria-pressed={visited}
            onClick={() => toggleVisited(place.id)}
          >
            {visited ? 'Visited ✓' : 'Mark as visited'}
          </button>
          <button type="button" className="btn btn-outline" onClick={handleShare}>
            Share
          </button>
        </div>
      </div>

      {shareStatus && (
        <p className="share-feedback" role="status" aria-live="polite">
          {shareStatus}
        </p>
      )}

      <article className="details-article">
        <header
          className="details-hero"
          style={{ backgroundColor: headerColor }}
        >
          <div className="details-hero-badges">
            <span className="category-pill">{place.category}</span>
            {inSeason && <span className="good-now-badge">Good now</span>}
          </div>
          <h1>{place.name}</h1>
          <p className="details-hero-bn" lang="bn">
            {place.nameBn}
          </p>
          <p className="details-hero-location">
            {place.district} •{' '}
            <Link to={`/places?division=${encodeURIComponent(place.division)}`}>
              {place.division} Division
            </Link>
          </p>
        </header>

        {place.image && !imageError && (
          <figure className="details-photo-wrap">
            <img
              src={place.image}
              alt={`${place.name} in ${place.district}`}
              loading="eager"
              onError={() => setFailedImageId(place.id)}
            />
            {place.imageCredit && (
              <figcaption className="place-image-credit">{place.imageCredit}</figcaption>
            )}
          </figure>
        )}

        <section className="details-season-box" aria-labelledby="best-time-heading">
          <h2 id="best-time-heading">Best time to visit</h2>
          <p className="season-summary">
            <strong>{place.bestSeason}</strong>
            <span className="season-months-text"> ({place.bestMonths})</span>
          </p>
          <MonthStrip monthNumbers={place.monthNumbers} />
        </section>

        {place.travelNote && (
          <aside className="travel-note" aria-label="Important travel note">
            <h2>Travel note</h2>
            <p>{place.travelNote}</p>
          </aside>
        )}

        <div className="details-columns">
          <section className="details-section">
            <h2>Overview</h2>
            <p>{place.fullDescription}</p>
          </section>

          <div className="details-side-stack">
            <section className="details-section">
              <h2>Highlights</h2>
              <ul className="highlights-list">
                {place.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="details-section">
              <h2>How to reach</h2>
              <p>{place.howToReach}</p>
            </section>
          </div>
        </div>
      </article>

      <section className="section related-section" aria-labelledby="related-heading">
        <h2 id="related-heading">You may also like</h2>
        <div className="place-grid">
          {relatedPlaces.map(({ place: relatedPlace, reason }) => (
            <PlaceCard key={relatedPlace.id} place={relatedPlace} reason={reason} />
          ))}
        </div>
      </section>
    </main>
  );
}

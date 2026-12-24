import { Link } from 'react-router-dom';
import { PlaceImage } from './PlaceImage';
import { getCurrentMonthNumber, isInSeason } from '../utils/season';
import { useSavedPlaces } from '../hooks/useSavedPlaces';

export function PlaceCard({ place, reason = '' }) {
  const inSeason = isInSeason(place, getCurrentMonthNumber());
  const { isWishlisted, isVisited } = useSavedPlaces();
  const wishlisted = isWishlisted(place.id);
  const visited = isVisited(place.id);

  return (
    <article className="place-card">
      <Link to={`/places/${place.id}`} className="place-card-link">
        <PlaceImage
          place={place}
          variant="card"
          badgeText={inSeason ? 'Good now' : ''}
        />
        <div className="place-card-body">
          {reason && <p className="place-card-reason">{reason}</p>}
          <h3 className="place-card-title">{place.name}</h3>
          <p className="place-card-bn" lang="bn">
            {place.nameBn}
          </p>
          <p className="place-card-meta">
            {place.district} • {place.division} Division
          </p>
          <p className="place-card-desc">{place.shortDescription}</p>
          <div className="place-card-footer">
            <span className="place-card-season">{place.bestSeason}</span>
            {(wishlisted || visited) && (
              <span className="place-card-saved-tags">
                {wishlisted && <span className="saved-tag">Wishlist</span>}
                {visited && <span className="saved-tag saved-tag-visited">Visited</span>}
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}

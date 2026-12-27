import { Link } from 'react-router-dom';
import { PlaceImage } from './PlaceImage';
import { SaveButtons } from './SaveButtons';
import { getCurrentMonthNumber, isInSeason } from '../utils/season';

export function PlaceCard({ place, reason = '', headingLevel = 'h3' }) {
  const inSeason = isInSeason(place, getCurrentMonthNumber());
  const Heading = headingLevel === 'h2' ? 'h2' : 'h3';

  return (
    <article className="place-card">
      {/* Keep SaveButtons outside the Link so buttons are never nested inside an anchor */}
      <Link
        to={`/places/${place.id}`}
        className="place-card-link"
        aria-label={`View ${place.name}`}
      >
        <PlaceImage
          place={place}
          variant="card"
          badgeText={inSeason ? 'Good now' : ''}
        />
        <div className="place-card-body">
          {reason && <p className="place-card-reason">{reason}</p>}
          <Heading className="place-card-title">{place.name}</Heading>
          <p className="place-card-bn" lang="bn">
            {place.nameBn}
          </p>
          <p className="place-card-meta">
            {place.district} • {place.division} Division
          </p>
          <p className="place-card-desc">{place.shortDescription}</p>
          <p className="place-card-season">{place.bestSeason}</p>
        </div>
      </Link>
      <div className="place-card-actions">
        <SaveButtons placeId={place.id} placeName={place.name} compact />
      </div>
    </article>
  );
}

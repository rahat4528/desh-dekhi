import { useState } from 'react';
import { CATEGORY_COLORS } from '../data/places';

const CATEGORY_SYMBOLS = {
  Heritage: '🏛',
  Religious: '🕌',
  Museum: '🏺',
  Beach: '🌊',
  Hills: '⛰',
  Nature: '🌿',
  Water: '⛵',
};

export function PlaceImage({ place, variant = 'card', badgeText = '' }) {
  // Store the URL that failed so changing places resets error state without an effect
  const [failedSrc, setFailedSrc] = useState('');
  const bgColor = CATEGORY_COLORS[place.category] ?? '#006A4E';
  const showPhoto = Boolean(place.image) && failedSrc !== place.image;

  if (showPhoto) {
    return (
      <figure className={`place-media place-media-${variant}`}>
        <img
          src={place.image}
          alt={`${place.name} in ${place.district}, ${place.division} Division`}
          loading={variant === 'details' ? 'eager' : 'lazy'}
          onError={() => setFailedSrc(place.image)}
        />
        {badgeText && <span className="good-now-badge">{badgeText}</span>}
        {place.imageCredit && (
          <figcaption className="place-image-credit">{place.imageCredit}</figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      className={`place-color-header place-color-header-${variant}`}
      style={{ backgroundColor: bgColor }}
    >
      <div className="place-color-header-top">
        <span className="category-pill">{place.category}</span>
        {badgeText && <span className="good-now-badge">{badgeText}</span>}
      </div>
      <div className="place-color-header-emblem" aria-hidden="true">
        <span className="emblem-symbol">{CATEGORY_SYMBOLS[place.category] ?? '📍'}</span>
        <span className="emblem-division">{place.division}</span>
      </div>
    </div>
  );
}

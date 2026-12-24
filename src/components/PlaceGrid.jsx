import { PlaceCard } from './PlaceCard';

export function PlaceGrid({ places, headingLevel = 'h3' }) {
  return (
    <div className="place-grid">
      {places.map((place) => (
        <PlaceCard key={place.id} place={place} headingLevel={headingLevel} />
      ))}
    </div>
  );
}

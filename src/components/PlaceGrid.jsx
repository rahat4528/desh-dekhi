import { PlaceCard } from './PlaceCard';

export function PlaceGrid({ places }) {
  return (
    <div className="place-grid">
      {places.map((place) => (
        <PlaceCard key={place.id} place={place} />
      ))}
    </div>
  );
}

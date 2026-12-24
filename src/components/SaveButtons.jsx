import { useSavedPlaces } from '../hooks/useSavedPlaces';

export function SaveButtons({ placeId, placeName = 'this place', compact = false }) {
  const { isWishlisted, isVisited, toggleWishlist, toggleVisited } = useSavedPlaces();
  const wishlisted = isWishlisted(placeId);
  const visited = isVisited(placeId);

  return (
    <div className={`save-buttons ${compact ? 'save-buttons-compact' : ''}`}>
      <button
        type="button"
        className={`btn ${compact ? 'btn-sm' : ''} ${wishlisted ? 'btn-primary' : 'btn-outline'}`}
        aria-pressed={wishlisted}
        aria-label={
          wishlisted
            ? `Remove ${placeName} from wishlist`
            : `Add ${placeName} to wishlist`
        }
        onClick={() => toggleWishlist(placeId)}
      >
        {wishlisted ? 'Wishlisted ✓' : compact ? 'Wishlist' : 'Add to wishlist'}
      </button>
      <button
        type="button"
        className={`btn ${compact ? 'btn-sm' : ''} ${visited ? 'btn-primary' : 'btn-outline'}`}
        aria-pressed={visited}
        aria-label={
          visited
            ? `Unmark ${placeName} as visited`
            : `Mark ${placeName} as visited`
        }
        onClick={() => toggleVisited(placeId)}
      >
        {visited ? 'Visited ✓' : compact ? 'Visited' : 'Mark as visited'}
      </button>
    </div>
  );
}

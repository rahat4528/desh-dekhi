import { createContext, useCallback, useEffect, useState } from 'react';
import { PLACES } from '../data/places';

const WISHLIST_KEY = 'dd_wishlist';
const VISITED_KEY = 'dd_visited';
const LEGACY_WISHLIST_KEY = 'jk_wishlist';
const LEGACY_VISITED_KEY = 'jk_visited';
const VALID_PLACE_IDS = new Set(PLACES.map((place) => place.id));

// eslint-disable-next-line react-refresh/only-export-components
export const SavedPlacesContext = createContext(null);

function parseIdList(raw) {
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) return [];
  const uniqueValid = [];
  const seen = new Set();
  for (const item of parsed) {
    if (typeof item === 'string' && VALID_PLACE_IDS.has(item) && !seen.has(item)) {
      seen.add(item);
      uniqueValid.push(item);
    }
  }
  return uniqueValid;
}

/**
 * Safely reads saved IDs from localStorage, migrating legacy jk_* keys once if present.
 * Corrupted JSON, non-array values, and unknown IDs are ignored so bad storage never crashes.
 */
function readSavedIds(storageKey, legacyKey) {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (raw !== null) {
      return parseIdList(raw);
    }
    if (legacyKey) {
      const legacyRaw = window.localStorage.getItem(legacyKey);
      if (legacyRaw !== null) {
        const migrated = parseIdList(legacyRaw);
        window.localStorage.setItem(storageKey, JSON.stringify(migrated));
        window.localStorage.removeItem(legacyKey);
        return migrated;
      }
    }
    return [];
  } catch {
    return [];
  }
}

function writeSavedIds(storageKey, ids) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(ids));
  } catch {
    /* Storage may be unavailable in restricted browsing modes */
  }
}

export function SavedPlacesProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useState(() =>
    readSavedIds(WISHLIST_KEY, LEGACY_WISHLIST_KEY)
  );
  const [visitedIds, setVisitedIds] = useState(() =>
    readSavedIds(VISITED_KEY, LEGACY_VISITED_KEY)
  );

  useEffect(() => {
    writeSavedIds(WISHLIST_KEY, wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    writeSavedIds(VISITED_KEY, visitedIds);
  }, [visitedIds]);

  // Keep state synced if another browser tab updates localStorage
  useEffect(() => {
    function handleStorage(event) {
      if (event.key === WISHLIST_KEY) {
        setWishlistIds(readSavedIds(WISHLIST_KEY));
      } else if (event.key === VISITED_KEY) {
        setVisitedIds(readSavedIds(VISITED_KEY));
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const toggleWishlist = useCallback((placeId) => {
    if (!VALID_PLACE_IDS.has(placeId)) return;
    setWishlistIds((prev) =>
      prev.includes(placeId) ? prev.filter((id) => id !== placeId) : [...prev, placeId]
    );
  }, []);

  const toggleVisited = useCallback((placeId) => {
    if (!VALID_PLACE_IDS.has(placeId)) return;
    setVisitedIds((prev) => {
      const adding = !prev.includes(placeId);
      if (adding) {
        // Once a destination is marked visited, remove it from the wishlist to prevent overlap
        setWishlistIds((wishPrev) => wishPrev.filter((id) => id !== placeId));
        return [...prev, placeId];
      }
      return prev.filter((id) => id !== placeId);
    });
  }, []);

  const isWishlisted = useCallback(
    (placeId) => wishlistIds.includes(placeId),
    [wishlistIds]
  );

  const isVisited = useCallback(
    (placeId) => visitedIds.includes(placeId),
    [visitedIds]
  );

  return (
    <SavedPlacesContext.Provider
      value={{
        wishlistIds,
        visitedIds,
        toggleWishlist,
        toggleVisited,
        isWishlisted,
        isVisited,
      }}
    >
      {children}
    </SavedPlacesContext.Provider>
  );
}

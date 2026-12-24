/**
 * Returns 3 related places for a destination:
 * - the other 2 places from the same division
 * - plus 1 place from a different division with the same category (featured preferred, else first in data order)
 * Each entry includes a human-readable reason explaining why it is shown.
 */
export function getRelatedPlaces(places, currentPlace) {
  if (!currentPlace) return [];

  const sameDivisionOthers = places
    .filter((p) => p.division === currentPlace.division && p.id !== currentPlace.id)
    .slice(0, 2)
    .map((place) => ({
      place,
      reason: `Same division (${currentPlace.division})`,
    }));

  const usedIds = new Set([currentPlace.id, ...sameDivisionOthers.map((item) => item.place.id)]);

  const sameCategoryPool = places.filter(
    (p) =>
      !usedIds.has(p.id) &&
      p.division !== currentPlace.division &&
      p.category === currentPlace.category
  );

  const crossDivisionMatch =
    sameCategoryPool.find((p) => p.featured) ??
    sameCategoryPool[0] ??
    places.find((p) => !usedIds.has(p.id) && p.division !== currentPlace.division);

  if (crossDivisionMatch) {
    const reason =
      crossDivisionMatch.category === currentPlace.category
        ? `Same category (${currentPlace.category})`
        : 'Another division to explore';
    return [...sameDivisionOthers, { place: crossDivisionMatch, reason }];
  }

  return sameDivisionOthers;
}

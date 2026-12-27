import { getCurrentMonthNumber, isInSeason } from './season';

function compareBySeasonAndFeatured(a, b, monthNumber) {
  const seasonDiff = Number(isInSeason(b, monthNumber)) - Number(isInSeason(a, monthNumber));
  if (seasonDiff !== 0) return seasonDiff;
  return Number(b.featured) - Number(a.featured);
}

/**
 * Returns 3 related places for a destination:
 * - the other 2 places from the same division (preferring in-season, then featured)
 * - plus 1 place from a different division with the same category (preferring in-season, then featured)
 */
export function getRelatedPlaces(
  places,
  currentPlace,
  monthNumber = getCurrentMonthNumber()
) {
  if (!currentPlace) return [];

  const sameDivisionOthers = places
    .filter((p) => p.division === currentPlace.division && p.id !== currentPlace.id)
    .sort((a, b) => compareBySeasonAndFeatured(a, b, monthNumber))
    .slice(0, 2)
    .map((place) => ({
      place,
      reason: `Same division (${currentPlace.division})`,
    }));

  const usedIds = new Set([currentPlace.id, ...sameDivisionOthers.map((item) => item.place.id)]);

  const sameCategoryPool = places
    .filter(
      (p) =>
        !usedIds.has(p.id) &&
        p.division !== currentPlace.division &&
        p.category === currentPlace.category
    )
    .sort((a, b) => compareBySeasonAndFeatured(a, b, monthNumber));

  const fallbackPool = places
    .filter((p) => !usedIds.has(p.id) && p.division !== currentPlace.division)
    .sort((a, b) => compareBySeasonAndFeatured(a, b, monthNumber));

  const crossDivisionMatch = sameCategoryPool[0] ?? fallbackPool[0];

  if (crossDivisionMatch) {
    const reason =
      crossDivisionMatch.category === currentPlace.category
        ? `Same category (${currentPlace.category})`
        : 'Another division to explore';
    return [...sameDivisionOthers, { place: crossDivisionMatch, reason }];
  }

  return sameDivisionOthers;
}

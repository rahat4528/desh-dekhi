export const MONTHS = [
  { number: 1, name: 'January', short: 'Jan' },
  { number: 2, name: 'February', short: 'Feb' },
  { number: 3, name: 'March', short: 'Mar' },
  { number: 4, name: 'April', short: 'Apr' },
  { number: 5, name: 'May', short: 'May' },
  { number: 6, name: 'June', short: 'Jun' },
  { number: 7, name: 'July', short: 'Jul' },
  { number: 8, name: 'August', short: 'Aug' },
  { number: 9, name: 'September', short: 'Sep' },
  { number: 10, name: 'October', short: 'Oct' },
  { number: 11, name: 'November', short: 'Nov' },
  { number: 12, name: 'December', short: 'Dec' },
];

/**
 * Returns the current 1-indexed month number (1 = January ... 12 = December).
 * Accepting an optional Date makes season helpers deterministic in tests.
 */
export function getCurrentMonthNumber(date = new Date()) {
  return date.getMonth() + 1;
}

/**
 * Returns the full English name for a 1-indexed month number.
 */
export function getMonthName(monthNumber) {
  const found = MONTHS.find((m) => m.number === monthNumber);
  return found ? found.name : '';
}

/**
 * Checks whether a place is in season for the given 1-indexed month number.
 */
export function isInSeason(place, monthNumber = getCurrentMonthNumber()) {
  if (!place || !Array.isArray(place.monthNumbers)) {
    return false;
  }
  return place.monthNumbers.includes(monthNumber);
}

/**
 * Returns up to `limit` places currently in season, prioritizing featured places first
 * and breaking ties alphabetically for deterministic ordering.
 */
export function getInSeasonPlaces(places, monthNumber = getCurrentMonthNumber(), limit = 6) {
  return places
    .filter((place) => isInSeason(place, monthNumber))
    .sort((a, b) => {
      const featuredDiff = Number(b.featured) - Number(a.featured);
      if (featuredDiff !== 0) return featuredDiff;
      return a.name.localeCompare(b.name);
    })
    .slice(0, limit);
}

/**
 * Picks a random in-season place (or falls back to any place if none are in season).
 * Clamps the computed index so a custom RNG returning 1 never yields undefined.
 */
export function pickSurprisePlace(places, monthNumber = getCurrentMonthNumber(), randomFn = Math.random) {
  if (!places || places.length === 0) return null;
  const inSeason = places.filter((place) => isInSeason(place, monthNumber));
  const pool = inSeason.length > 0 ? inSeason : places;
  const rawIndex = Math.floor(randomFn() * pool.length);
  const clampedIndex = Math.max(0, Math.min(rawIndex, pool.length - 1));
  return pool[clampedIndex];
}

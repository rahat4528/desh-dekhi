import { CATEGORIES, DIVISIONS } from '../data/places';
import { getCurrentMonthNumber, isInSeason } from './season';

const VALID_DIVISION_NAMES = new Set(DIVISIONS.map((d) => d.name));
const VALID_CATEGORIES = new Set(CATEGORIES);
const VALID_SORTS = new Set(['featured', 'az', 'season']);

/**
 * Normalizes text for bilingual (English + Bangla) search comparisons.
 * NFC normalization ensures combined Bangla vowel signs match consistently across keyboards/OSes.
 */
export function normalizeText(value) {
  return String(value ?? '')
    .trim()
    .normalize('NFC')
    .toLowerCase();
}

/**
 * Parses URLSearchParams into validated filter values.
 * Invalid URL values fall back safely to defaults so shared or hand-edited URLs never break the UI.
 */
export function parsePlaceFilters(searchParams) {
  const rawQ = searchParams.get('q') ?? '';
  const rawDivision = searchParams.get('division') ?? '';
  const rawCategory = searchParams.get('category') ?? '';
  const rawMonth = searchParams.get('month') ?? '';
  const rawSort = searchParams.get('sort') ?? '';

  const division = VALID_DIVISION_NAMES.has(rawDivision) ? rawDivision : '';
  const category = VALID_CATEGORIES.has(rawCategory) ? rawCategory : '';

  let month = '';
  if (rawMonth === 'this') {
    month = 'this';
  } else if (rawMonth !== '') {
    const parsed = Number(rawMonth);
    if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 12) {
      month = String(parsed);
    }
  }

  const sort = VALID_SORTS.has(rawSort) ? rawSort : 'featured';

  return {
    q: rawQ,
    division,
    category,
    month,
    sort,
  };
}

/**
 * Filters and sorts places using AND logic across query, division, category, and month.
 * Accept currentMonth so tests can verify any month deterministically.
 */
export function filterPlaces(
  places,
  { q = '', division = '', category = '', month = '', sort = 'featured' } = {},
  currentMonth = getCurrentMonthNumber()
) {
  const normalizedQuery = normalizeText(q);

  const monthNumber =
    month === 'this'
      ? currentMonth
      : month !== ''
        ? Number(month)
        : null;

  const filtered = places.filter((place) => {
    if (division && place.division !== division) {
      return false;
    }
    if (category && place.category !== category) {
      return false;
    }
    if (monthNumber !== null && !isInSeason(place, monthNumber)) {
      return false;
    }
    if (normalizedQuery) {
      const searchableFields = [
        place.name,
        place.nameBn,
        place.district,
        place.division,
      ];
      const matches = searchableFields.some((field) =>
        normalizeText(field).includes(normalizedQuery)
      );
      if (!matches) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];

  if (sort === 'az') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === 'season') {
    sorted.sort((a, b) => {
      const aInSeason = isInSeason(a, currentMonth) ? 1 : 0;
      const bInSeason = isInSeason(b, currentMonth) ? 1 : 0;
      if (bInSeason !== aInSeason) return bInSeason - aInSeason;
      return Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name);
    });
  } else {
    // Default "featured" sort: featured places first, preserving data order
    sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  return sorted;
}

/**
 * Returns exactly 3 related places:
 * - the other 2 places from the same division
 * - plus 1 place from a different division with the same category (or another division fallback if none shares the category)
 */
export function getRelatedPlaces(places, currentPlace) {
  if (!currentPlace) return [];

  const sameDivisionOthers = places
    .filter((p) => p.division === currentPlace.division && p.id !== currentPlace.id)
    .slice(0, 2);

  const usedIds = new Set([currentPlace.id, ...sameDivisionOthers.map((p) => p.id)]);

  const sameCategoryDifferentDivision = places.find(
    (p) =>
      !usedIds.has(p.id) &&
      p.division !== currentPlace.division &&
      p.category === currentPlace.category
  );

  const fallbackDifferentDivision =
    sameCategoryDifferentDivision ??
    places.find((p) => !usedIds.has(p.id) && p.division !== currentPlace.division);

  if (fallbackDifferentDivision) {
    return [...sameDivisionOthers, fallbackDifferentDivision];
  }

  return sameDivisionOthers;
}

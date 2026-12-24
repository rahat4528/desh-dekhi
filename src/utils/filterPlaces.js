import { CATEGORIES, DIVISIONS } from '../data/places';
import { getCurrentMonthNumber, isInSeason } from './season';

const DIVISION_LOOKUP = new Map(
  DIVISIONS.map((d) => [d.name.toLowerCase(), d.name])
);
const DIVISION_META_BY_NAME = new Map(DIVISIONS.map((d) => [d.name, d]));
const CATEGORY_LOOKUP = new Map(
  CATEGORIES.map((c) => [c.toLowerCase(), c])
);
const VALID_SORTS = new Set(['featured', 'az', 'season']);

/**
 * Normalizes query and destination text for bilingual search:
 * - NFC normalization ensures Bangla composed/decomposed characters match consistently
 * - Lowercasing + stripping spaces, hyphens, dots, and straight/curly apostrophes lets
 *   "Cox's", "Cox’s", and "coxsbazar" match smoothly without building RegExps from user input.
 */
export function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\s\-.'’]/g, '');
}

/**
 * Parses URLSearchParams case-insensitively into validated filter values.
 * Invalid URL values fall back safely to defaults so shared or hand-edited URLs never break.
 */
export function parsePlaceFilters(searchParams) {
  const rawQ = searchParams.get('q') ?? '';
  const rawDivision = (searchParams.get('division') ?? '').trim().toLowerCase();
  const rawCategory = (searchParams.get('category') ?? '').trim().toLowerCase();
  const rawMonth = (searchParams.get('month') ?? '').trim().toLowerCase();
  const rawSort = (searchParams.get('sort') ?? '').trim().toLowerCase();

  const division = DIVISION_LOOKUP.get(rawDivision) ?? '';
  const category = CATEGORY_LOOKUP.get(rawCategory) ?? '';

  let month = '';
  if (rawMonth === 'now') {
    month = 'now';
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
 * Accepting currentMonth keeps season sorting and "now" filtering deterministic in tests.
 */
export function filterPlaces(
  places,
  { q = '', division = '', category = '', month = '', sort = 'featured' } = {},
  currentMonth = getCurrentMonthNumber()
) {
  const normalizedQuery = normalizeText(q);

  const monthNumber =
    month === 'now'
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
      const divisionMeta = DIVISION_META_BY_NAME.get(place.division);
      const searchableFields = [
        place.name,
        place.nameBn,
        place.district,
        place.division,
        divisionMeta?.nameBn ?? '',
        ...(divisionMeta?.aliases ?? []),
        ...(place.keywords ?? []),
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
      return a.name.localeCompare(b.name);
    });
  } else {
    // Default "featured" sort: featured places first, then alphabetically A to Z
    sorted.sort((a, b) => {
      const featuredDiff = Number(b.featured) - Number(a.featured);
      if (featuredDiff !== 0) return featuredDiff;
      return a.name.localeCompare(b.name);
    });
  }

  return sorted;
}

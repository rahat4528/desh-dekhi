import { CATEGORIES, DIVISIONS } from '../data/places';
import { getCurrentMonthNumber, isInSeason } from './season';

const DIVISION_LOOKUP = new Map();
for (const division of DIVISIONS) {
  DIVISION_LOOKUP.set(division.name.toLowerCase(), division.name);
  DIVISION_LOOKUP.set(division.nameBn.normalize('NFC'), division.name);
  for (const alias of division.aliases ?? []) {
    DIVISION_LOOKUP.set(alias.toLowerCase(), division.name);
  }
}

const DIVISION_META_BY_NAME = new Map(DIVISIONS.map((d) => [d.name, d]));
const CATEGORY_LOOKUP = new Map(CATEGORIES.map((c) => [c.toLowerCase(), c]));
const VALID_SORTS = new Set(['featured', 'az', 'season']);
const STRICT_MONTH_RE = /^(now|[1-9]|1[0-2])$/i;

/**
 * Strips apostrophes and dots within a token after NFC normalization and lowercasing.
 */
export function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\s\-.'’]/g, '');
}

function normalizeToken(value) {
  return String(value ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[.'’]/g, '');
}

function tokenizeQuery(query) {
  return String(query ?? '')
    .normalize('NFC')
    .trim()
    .split(/[\s\-/]+/)
    .map(normalizeToken)
    .filter(Boolean);
}

function fieldMatchesToken(fieldValue, token) {
  const normalizedRaw = String(fieldValue ?? '').normalize('NFC').toLowerCase();
  if (!normalizedRaw) return false;

  // Match word prefixes so "sea" matches "Sea Beach" without matching "Research",
  // while collapsed prefixes let "coxsbazar" match "Cox's Bazar".
  const words = normalizedRaw
    .split(/[\s\-/,()]+/)
    .map(normalizeToken)
    .filter(Boolean);

  if (words.some((word) => word.startsWith(token))) {
    return true;
  }

  return normalizeText(normalizedRaw).startsWith(token);
}

/**
 * Parses URLSearchParams case-insensitively into validated filter values.
 * Accepts canonical division names, aliases ("chittagong", "barisal"), and Bangla names.
 */
export function parsePlaceFilters(searchParams) {
  const rawQ = searchParams.get('q') ?? '';
  const rawDivision = (searchParams.get('division') ?? '').trim().normalize('NFC').toLowerCase();
  const rawCategory = (searchParams.get('category') ?? '').trim().toLowerCase();
  const rawMonth = (searchParams.get('month') ?? '').trim();
  const rawSort = (searchParams.get('sort') ?? '').trim().toLowerCase();

  const division = DIVISION_LOOKUP.get(rawDivision) ?? '';
  const category = CATEGORY_LOOKUP.get(rawCategory) ?? '';

  let month = '';
  if (STRICT_MONTH_RE.test(rawMonth)) {
    month = rawMonth.toLowerCase() === 'now' ? 'now' : String(Number(rawMonth));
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
 * Filters and sorts places using AND logic across tokenised query, division, category, and month.
 * When sort === 'season', sorts by the selected month if chosen, otherwise by currentMonth.
 */
export function filterPlaces(
  places,
  { q = '', division = '', category = '', month = '', sort = 'featured' } = {},
  currentMonth = getCurrentMonthNumber()
) {
  const tokens = tokenizeQuery(q);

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
    if (tokens.length > 0) {
      const divisionMeta = DIVISION_META_BY_NAME.get(place.division);
      const searchableFields = [
        place.name,
        place.nameBn,
        place.district,
        place.division,
        divisionMeta?.nameBn ?? '',
        ...(divisionMeta?.aliases ?? []),
        place.category,
        place.bestSeason,
        ...(place.keywords ?? []),
      ];

      const allTokensMatch = tokens.every((token) =>
        searchableFields.some((field) => fieldMatchesToken(field, token))
      );
      if (!allTokensMatch) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  const sortSeasonMonth = monthNumber ?? currentMonth;

  if (sort === 'az') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === 'season') {
    sorted.sort((a, b) => {
      const aInSeason = isInSeason(a, sortSeasonMonth) ? 1 : 0;
      const bInSeason = isInSeason(b, sortSeasonMonth) ? 1 : 0;
      if (bInSeason !== aInSeason) return bInSeason - aInSeason;
      return a.name.localeCompare(b.name);
    });
  } else {
    sorted.sort((a, b) => {
      const featuredDiff = Number(b.featured) - Number(a.featured);
      if (featuredDiff !== 0) return featuredDiff;
      return a.name.localeCompare(b.name);
    });
  }

  return sorted;
}

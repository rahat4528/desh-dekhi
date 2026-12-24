import { describe, expect, it } from 'vitest';
import { PLACES } from '../data/places';
import { filterPlaces, parsePlaceFilters } from '../utils/filterPlaces';
import { getRelatedPlaces } from '../utils/related';
import { getCurrentMonthNumber, getInSeasonPlaces, isInSeason, pickSurprisePlace } from '../utils/season';

describe('search and filtering', () => {
  it('matches exact search expectations from section 13 without crashing', () => {
    expect(filterPlaces(PLACES, { q: 'Sundarbans' })).toHaveLength(1);
    expect(filterPlaces(PLACES, { q: 'sund' })).toHaveLength(1);
    expect(filterPlaces(PLACES, { q: 'SYLHET' })).toHaveLength(3);
    expect(filterPlaces(PLACES, { q: 'সুন্দর' })).toHaveLength(1);
    expect(filterPlaces(PLACES, { q: 'xyz' })).toHaveLength(0);
    expect(filterPlaces(PLACES, { q: '(' })).toHaveLength(0);

    expect(filterPlaces(PLACES, { q: "cox's" })).toHaveLength(2);
    expect(filterPlaces(PLACES, { q: 'Cox’s' })).toHaveLength(2);
    expect(filterPlaces(PLACES, { q: 'coxsbazar' })).toHaveLength(2);

    expect(filterPlaces(PLACES, { q: 'chittagong' })).toHaveLength(3);
    expect(filterPlaces(PLACES, { q: 'barisal' })).toHaveLength(3);
    expect(filterPlaces(PLACES, { q: 'panam' })).toHaveLength(1);
    expect(filterPlaces(PLACES, { q: 'bagerhat' })).toHaveLength(3);
    expect(filterPlaces(PLACES, { q: '   ' })).toHaveLength(24);
    expect(filterPlaces(PLACES, { q: 'ময়মনসিংহ' })).toHaveLength(3);
  });

  it('combines division and search filters accurately', () => {
    const sylhetLala = filterPlaces(PLACES, { division: 'Sylhet', q: 'lala' });
    expect(sylhetLala).toHaveLength(1);
    expect(sylhetLala[0].id).toBe('lalakhal');

    const barishalSea = filterPlaces(PLACES, { division: 'Barishal', q: 'sea' });
    expect(barishalSea).toHaveLength(1);
    expect(barishalSea[0].id).toBe('kuakata-sea-beach');
  });

  it('parses URL parameters case-insensitively and falls back on invalid values', () => {
    const validCase = parsePlaceFilters(
      new URLSearchParams('division=sylhet&category=water&month=NOW&sort=AZ&q=lala')
    );
    expect(validCase).toEqual({
      q: 'lala',
      division: 'Sylhet',
      category: 'Water',
      month: 'now',
      sort: 'az',
    });

    const invalid = parsePlaceFilters(
      new URLSearchParams('division=Mars&category=Space&month=99&sort=unknown&q=fort')
    );
    expect(invalid).toEqual({
      q: 'fort',
      division: '',
      category: '',
      month: '',
      sort: 'featured',
    });
  });

  it('sorts featured first then A-Z, az by name, and season first then A-Z', () => {
    const fixedMonth = 7; // July
    const bySeason = filterPlaces(PLACES, { sort: 'season' }, fixedMonth);
    expect(isInSeason(bySeason[0], fixedMonth)).toBe(true);

    const byAz = filterPlaces(PLACES, { sort: 'az' }, fixedMonth);
    expect(byAz[0].name.localeCompare(byAz[1].name)).toBeLessThan(0);

    const byFeatured = filterPlaces(PLACES, { sort: 'featured' }, fixedMonth);
    expect(byFeatured.slice(0, 6).every((p) => p.featured)).toBe(true);
  });
});

describe('related places', () => {
  it('returns 3 unique places (2 same division + 1 different division same category) for all 24 places', () => {
    for (const place of PLACES) {
      const related = getRelatedPlaces(PLACES, place);
      expect(related).toHaveLength(3);

      const ids = related.map((item) => item.place.id);
      expect(new Set(ids).size).toBe(3);
      expect(ids).not.toContain(place.id);

      const sameDivCount = related.filter(
        (item) => item.place.division === place.division
      ).length;
      const diffDivSameCatCount = related.filter(
        (item) =>
          item.place.division !== place.division &&
          item.place.category === place.category
      ).length;

      expect(sameDivCount).toBe(2);
      expect(diffDivSameCatCount).toBe(1);
    }
  });
});

describe('season helpers with fixed dates', () => {
  it('identifies Floating Guava Market in July and Coxs Bazar as off-season', () => {
    const julyDate = new Date(2026, 6, 15);
    const julyMonth = getCurrentMonthNumber(julyDate);
    expect(julyMonth).toBe(7);

    const guava = PLACES.find((p) => p.id === 'floating-guava-market');
    const coxsBazar = PLACES.find((p) => p.id === 'coxs-bazar-sea-beach');

    expect(isInSeason(guava, julyMonth)).toBe(true);
    expect(isInSeason(coxsBazar, julyMonth)).toBe(false);
  });

  it('returns up to 6 in-season places with featured first and picks an in-season surprise', () => {
    const decMonth = getCurrentMonthNumber(new Date(2026, 11, 24));
    const decPicks = getInSeasonPlaces(PLACES, decMonth, 6);
    expect(decPicks).toHaveLength(6);
    expect(decPicks[0].featured).toBe(true);

    const julyPick = pickSurprisePlace(PLACES, 7, () => 0);
    expect(julyPick).not.toBeNull();
    expect(isInSeason(julyPick, 7)).toBe(true);
  });
});

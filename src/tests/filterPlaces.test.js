import { describe, expect, it } from 'vitest';
import { PLACES } from '../data/places';
import { filterPlaces, parsePlaceFilters } from '../utils/filterPlaces';
import { getRelatedPlaces } from '../utils/related';
import { getCurrentMonthNumber, getInSeasonPlaces, isInSeason, pickSurprisePlace } from '../utils/season';

describe('search and filtering', () => {
  it('matches exact search expectations including multi-word and sub-place queries without false positives', () => {
    expect(filterPlaces(PLACES, { q: 'Sundarbans' })).toHaveLength(1);
    expect(filterPlaces(PLACES, { q: 'sund' })).toHaveLength(1);
    expect(filterPlaces(PLACES, { q: 'SYLHET' })).toHaveLength(3);
    expect(filterPlaces(PLACES, { q: 'সুন্দর' })).toHaveLength(1);
    expect(filterPlaces(PLACES, { q: 'xyz' })).toHaveLength(0);
    expect(filterPlaces(PLACES, { q: '(' })).toHaveLength(0);

    expect(filterPlaces(PLACES, { q: "cox's" })).toHaveLength(2);
    expect(filterPlaces(PLACES, { q: 'Cox’s' })).toHaveLength(2);
    expect(filterPlaces(PLACES, { q: 'coxsbazar' })).toHaveLength(2);
    expect(filterPlaces(PLACES, { q: 'cox bazar' })).toHaveLength(2);
    expect(filterPlaces(PLACES, { q: 'Cox-Bazar' })).toHaveLength(2);

    expect(filterPlaces(PLACES, { q: 'dhaka fort' }).map((p) => p.id)).toEqual(['lalbagh-fort']);
    expect(filterPlaces(PLACES, { q: 'beach' })).toHaveLength(3);

    const seaMatches = filterPlaces(PLACES, { q: 'sea' }).map((p) => p.id);
    expect(seaMatches).toContain('coxs-bazar-sea-beach');
    expect(seaMatches).toContain('kuakata-sea-beach');
    expect(seaMatches).not.toContain('varendra-research-museum');

    expect(filterPlaces(PLACES, { q: 'bhimruli' }).map((p) => p.id)).toEqual(['floating-guava-market']);
    expect(filterPlaces(PLACES, { q: 'pirojpur' }).map((p) => p.id)).toEqual(['floating-guava-market']);
    expect(filterPlaces(PLACES, { q: 'khagrachhari' }).map((p) => p.id)).toEqual(['sajek-valley']);
    expect(filterPlaces(PLACES, { q: 'satkhira' }).map((p) => p.id)).toEqual(['sundarbans']);
    expect(filterPlaces(PLACES, { q: 'inani' }).map((p) => p.id)).toEqual(['coxs-bazar-sea-beach']);
    expect(filterPlaces(PLACES, { q: 'cheradip' }).map((p) => p.id)).toEqual(['saint-martin-island']);

    expect(filterPlaces(PLACES, { q: 'chittagong' })).toHaveLength(3);
    expect(filterPlaces(PLACES, { q: 'barisal' })).toHaveLength(3);
    expect(filterPlaces(PLACES, { q: 'panam' })).toHaveLength(1);
    expect(filterPlaces(PLACES, { q: 'bagerhat' })).toHaveLength(3);
    expect(filterPlaces(PLACES, { q: '   ' })).toHaveLength(24);
    expect(filterPlaces(PLACES, { q: 'ময়মনসিংহ' })).toHaveLength(3);
    expect(filterPlaces(PLACES, { q: 'ম\u09AF\u09BCমনসিংহ' })).toHaveLength(3);
  });

  it('combines division and search filters accurately', () => {
    const sylhetLala = filterPlaces(PLACES, { division: 'Sylhet', q: 'lala' });
    expect(sylhetLala).toHaveLength(1);
    expect(sylhetLala[0].id).toBe('lalakhal');

    const barishalSea = filterPlaces(PLACES, { division: 'Barishal', q: 'sea' });
    expect(barishalSea).toHaveLength(1);
    expect(barishalSea[0].id).toBe('kuakata-sea-beach');
  });

  it('parses URL parameters case-insensitively including division aliases and validates month strictly', () => {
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

    expect(parsePlaceFilters(new URLSearchParams('division=chittagong')).division).toBe('Chattogram');
    expect(parsePlaceFilters(new URLSearchParams('division=barisal')).division).toBe('Barishal');
    expect(parsePlaceFilters(new URLSearchParams('division=ঢাকা')).division).toBe('Dhaka');

    const invalid = parsePlaceFilters(
      new URLSearchParams('division=Mars&category=Space&month=1e1&sort=unknown&q=fort')
    );
    expect(invalid).toEqual({
      q: 'fort',
      division: '',
      category: '',
      month: '',
      sort: 'featured',
    });
    expect(parsePlaceFilters(new URLSearchParams('month=%2B1')).month).toBe('');
  });

  it('sorts featured first then A-Z, az by name, and season by selected month', () => {
    const bySeasonJuly = filterPlaces(PLACES, { month: '7', sort: 'season' }, 12);
    expect(bySeasonJuly.every((p) => isInSeason(p, 7))).toBe(true);

    const bySeasonFromAll = filterPlaces(PLACES, { sort: 'season' }, 7);
    expect(isInSeason(bySeasonFromAll[0], 7)).toBe(true);

    const byAz = filterPlaces(PLACES, { sort: 'az' }, 12);
    expect(byAz[0].name.localeCompare(byAz[1].name)).toBeLessThan(0);

    const byFeatured = filterPlaces(PLACES, { sort: 'featured' }, 12);
    expect(byFeatured.slice(0, 6).every((p) => p.featured)).toBe(true);
  });
});

describe('related places', () => {
  it('returns 3 unique places (2 same division + 1 different division same category) for all 24 places', () => {
    for (const place of PLACES) {
      const related = getRelatedPlaces(PLACES, place, 12);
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
  it('identifies Floating Guava Market in July and Saint Martin Island in March', () => {
    const julyMonth = getCurrentMonthNumber(new Date(2026, 6, 15));
    expect(julyMonth).toBe(7);

    const guava = PLACES.find((p) => p.id === 'floating-guava-market');
    const coxsBazar = PLACES.find((p) => p.id === 'coxs-bazar-sea-beach');
    const saintMartin = PLACES.find((p) => p.id === 'saint-martin-island');

    expect(isInSeason(guava, julyMonth)).toBe(true);
    expect(isInSeason(coxsBazar, julyMonth)).toBe(false);
    expect(isInSeason(saintMartin, 3)).toBe(true);
  });

  it('returns up to 6 in-season places with featured first and clamps pickSurprisePlace index', () => {
    const decMonth = getCurrentMonthNumber(new Date(2026, 11, 24));
    const decPicks = getInSeasonPlaces(PLACES, decMonth, 6);
    expect(decPicks).toHaveLength(6);
    expect(decPicks[0].featured).toBe(true);

    const julyPick = pickSurprisePlace(PLACES, 7, () => 0);
    expect(julyPick).not.toBeNull();
    expect(isInSeason(julyPick, 7)).toBe(true);

    const edgePick = pickSurprisePlace(PLACES, 7, () => 1);
    expect(edgePick).toBeDefined();
    expect(isInSeason(edgePick, 7)).toBe(true);
  });
});

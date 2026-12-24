import { describe, expect, it } from 'vitest';
import { CATEGORIES, DIVISIONS, PLACES } from '../data/places';
import { filterPlaces, parsePlaceFilters } from '../utils/filterPlaces';
import { getRelatedPlaces } from '../utils/related';
import { getInSeasonPlaces, isInSeason, pickSurprisePlace } from '../utils/season';

describe('places dataset integrity', () => {
  it('contains exactly 24 places with unique ids', () => {
    expect(PLACES).toHaveLength(24);
    const ids = new Set(PLACES.map((place) => place.id));
    expect(ids.size).toBe(24);
  });

  it('has exactly 3 places in each of the 8 divisions', () => {
    expect(DIVISIONS).toHaveLength(8);
    for (const division of DIVISIONS) {
      const count = PLACES.filter((place) => place.division === division.name).length;
      expect(count).toBe(3);
    }
  });

  it('has exactly 6 featured places', () => {
    const featured = PLACES.filter((place) => place.featured);
    expect(featured).toHaveLength(6);
  });

  it('has valid categories, monthNumbers (1-12), 3 or 4 highlights, and 80-150 word descriptions', () => {
    const validCategories = new Set(CATEGORIES);

    for (const place of PLACES) {
      expect(validCategories.has(place.category)).toBe(true);
      expect(Array.isArray(place.monthNumbers)).toBe(true);
      expect(place.monthNumbers.length).toBeGreaterThan(0);

      for (const month of place.monthNumbers) {
        expect(Number.isInteger(month)).toBe(true);
        expect(month).toBeGreaterThanOrEqual(1);
        expect(month).toBeLessThanOrEqual(12);
      }

      expect(place.highlights.length).toBeGreaterThanOrEqual(3);
      expect(place.highlights.length).toBeLessThanOrEqual(4);

      const wordCount = place.fullDescription.trim().split(/\s+/).length;
      expect(wordCount).toBeGreaterThanOrEqual(80);
      expect(wordCount).toBeLessThanOrEqual(150);
    }
  });
});

describe('search and filtering', () => {
  it('matches full name, partial name, capital letters, Bangla text, and returns empty on no match', () => {
    const full = filterPlaces(PLACES, { q: 'Sundarbans' });
    expect(full.map((p) => p.id)).toContain('sundarbans');

    const partial = filterPlaces(PLACES, { q: 'sund' });
    expect(partial.map((p) => p.id)).toContain('sundarbans');

    const caps = filterPlaces(PLACES, { q: 'SYLHET' });
    expect(caps.map((p) => p.id)).toEqual(
      expect.arrayContaining(['ratargul-swamp-forest', 'jaflong', 'lalakhal'])
    );
    expect(caps).toHaveLength(3);

    const bangla = filterPlaces(PLACES, { q: 'সুন্দর' });
    expect(bangla.map((p) => p.id)).toContain('sundarbans');

    const none = filterPlaces(PLACES, { q: 'xyz' });
    expect(none).toHaveLength(0);
  });

  it('combines search query and division filter with AND logic', () => {
    const results = filterPlaces(PLACES, { division: 'Sylhet', q: 'lala' });
    expect(results).toHaveLength(1);
    expect(results[0].id).toBe('lalakhal');
  });

  it('falls back to safe defaults for invalid URL parameters', () => {
    const params = new URLSearchParams('division=Mars&category=Space&month=99&sort=unknown&q=fort');
    const parsed = parsePlaceFilters(params);
    expect(parsed).toEqual({
      q: 'fort',
      division: '',
      category: '',
      month: '',
      sort: 'featured',
    });
  });
});

describe('related places', () => {
  it('always returns 3 unique places and never includes the current place', () => {
    for (const place of PLACES) {
      const related = getRelatedPlaces(PLACES, place);
      expect(related).toHaveLength(3);
      const ids = related.map((item) => item.place.id);
      expect(new Set(ids).size).toBe(3);
      expect(ids).not.toContain(place.id);
    }
  });
});

describe('season helpers', () => {
  it('identifies Floating Guava Market as in season in July (7) and Coxs Bazar as not', () => {
    const guava = PLACES.find((p) => p.id === 'floating-guava-market');
    const coxsBazar = PLACES.find((p) => p.id === 'coxs-bazar-sea-beach');

    expect(isInSeason(guava, 7)).toBe(true);
    expect(isInSeason(coxsBazar, 7)).toBe(false);
  });

  it('returns up to 6 in-season places with featured places first', () => {
    const decemberPicks = getInSeasonPlaces(PLACES, 12, 6);
    expect(decemberPicks.length).toBeLessThanOrEqual(6);
    expect(decemberPicks.length).toBeGreaterThan(0);
    expect(decemberPicks[0].featured).toBe(true);
  });

  it('picks an in-season place for Surprise me when available', () => {
    const julyPick = pickSurprisePlace(PLACES, 7, () => 0);
    expect(julyPick).not.toBeNull();
    expect(isInSeason(julyPick, 7)).toBe(true);
  });
});

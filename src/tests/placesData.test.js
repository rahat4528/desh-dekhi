import { describe, expect, it } from 'vitest';
import { CATEGORIES, DIVISIONS, PLACES } from '../data/places';
import { MONTHS, isInSeason } from '../utils/season';

describe('places dataset (Phase 2)', () => {
  it('contains 24 places with unique ids and 3 per division', () => {
    expect(PLACES).toHaveLength(24);
    expect(new Set(PLACES.map((p) => p.id)).size).toBe(24);

    expect(DIVISIONS).toHaveLength(8);
    for (const division of DIVISIONS) {
      expect(Array.isArray(division.aliases)).toBe(true);
      const count = PLACES.filter((p) => p.division === division.name).length;
      expect(count).toBe(3);
    }
  });

  it('has exactly 6 featured places and matches exact category counts', () => {
    expect(PLACES.filter((p) => p.featured)).toHaveLength(6);

    const expectedCounts = {
      Heritage: 4,
      Religious: 4,
      Museum: 2,
      Beach: 3,
      Hills: 2,
      Nature: 4,
      Water: 5,
    };

    for (const category of CATEGORIES) {
      const count = PLACES.filter((p) => p.category === category).length;
      expect(count).toBe(expectedCounts[category]);
    }
  });

  it('matches exact month counts from January to December', () => {
    const expectedMonthCounts = [22, 22, 3, 0, 0, 1, 3, 3, 2, 4, 22, 22];
    const actualCounts = MONTHS.map(
      (m) => PLACES.filter((p) => isInSeason(p, m.number)).length
    );
    expect(actualCounts).toEqual(expectedMonthCounts);
  });

  it('satisfies all required fields, highlights, keywords, and description limits', () => {
    for (const place of PLACES) {
      expect(place.id.length).toBeGreaterThan(0);
      expect(place.name.length).toBeGreaterThan(0);
      expect(place.nameBn.length).toBeGreaterThan(0);
      expect(place.district.length).toBeGreaterThan(0);
      expect(place.bestSeason.length).toBeGreaterThan(0);
      expect(place.bestMonths.length).toBeGreaterThan(0);
      expect(place.howToReach.length).toBeGreaterThan(0);
      expect(Array.isArray(place.keywords)).toBe(true);
      expect(typeof place.travelNote).toBe('string');
      expect(typeof place.image).toBe('string');
      expect(typeof place.imageCredit).toBe('string');

      expect(place.shortDescription.length).toBeLessThanOrEqual(140);
      const wordCount = place.fullDescription.trim().split(/\s+/).length;
      expect(wordCount).toBeGreaterThanOrEqual(80);
      expect(wordCount).toBeLessThanOrEqual(150);

      expect(place.highlights.length).toBeGreaterThanOrEqual(3);
      expect(place.highlights.length).toBeLessThanOrEqual(4);
      for (const month of place.monthNumbers) {
        expect(Number.isInteger(month)).toBe(true);
        expect(month).toBeGreaterThanOrEqual(1);
        expect(month).toBeLessThanOrEqual(12);
      }
    }
  });
});

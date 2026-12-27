import { describe, expect, it } from 'vitest';
import { CATEGORIES, DIVISIONS, PLACES } from '../data/places';
import { MONTHS, isInSeason } from '../utils/season';

describe('places dataset invariants', () => {
  it('contains 24 places with unique ids and names, and 3 per division', () => {
    expect(PLACES).toHaveLength(24);
    expect(new Set(PLACES.map((p) => p.id)).size).toBe(24);
    expect(new Set(PLACES.map((p) => p.name)).size).toBe(24);

    expect(DIVISIONS).toHaveLength(8);
    for (const division of DIVISIONS) {
      expect(Array.isArray(division.aliases)).toBe(true);
      const count = PLACES.filter((p) => p.division === division.name).length;
      expect(count).toBe(3);
    }
  });

  it('has exactly 6 featured places and every category represented', () => {
    expect(PLACES.filter((p) => p.featured)).toHaveLength(6);

    const validCategories = new Set(CATEGORIES);
    for (const place of PLACES) {
      expect(validCategories.has(place.category)).toBe(true);
    }
    for (const category of CATEGORIES) {
      expect(PLACES.some((p) => p.category === category)).toBe(true);
    }
  });

  it('provides at least 1 in-season destination in every month (Jan–Dec)', () => {
    for (const month of MONTHS) {
      const inSeasonCount = PLACES.filter((p) => isInSeason(p, month.number)).length;
      expect(inSeasonCount).toBeGreaterThanOrEqual(1);
    }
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
      expect(place.monthNumbers.length).toBeGreaterThan(0);
      expect(new Set(place.monthNumbers).size).toBe(place.monthNumbers.length);
      for (const month of place.monthNumbers) {
        expect(Number.isInteger(month)).toBe(true);
        expect(month).toBeGreaterThanOrEqual(1);
        expect(month).toBeLessThanOrEqual(12);
      }
    }
  });
});

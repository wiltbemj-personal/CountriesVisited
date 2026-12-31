import { describe, expect, it } from 'vitest';
import worldAtlas from 'world-atlas/countries-50m.json';
import {
  CONTINENTS,
  COUNTRIES,
  COUNTRY_BY_ISO3,
  resolveAtlasFeature,
  resolveCountry,
} from './countries';

describe('countries catalog', () => {
  it('contains unique 3-letter uppercase ISO3 codes and valid metadata', () => {
    const seenIso3 = new Set<string>();
    const seenIso2 = new Set<string>();
    const seenNumeric = new Set<string>();

    for (const c of COUNTRIES) {
      expect(c.iso3).toMatch(/^[A-Z]{3}$/);
      expect(c.iso2).toMatch(/^[A-Z]{2}$/);
      expect(seenIso3.has(c.iso3)).toBe(false);
      expect(seenIso2.has(c.iso2)).toBe(false);
      seenIso3.add(c.iso3);
      seenIso2.add(c.iso2);

      if (c.isoNumeric) {
        expect(c.isoNumeric).toMatch(/^\d{3}$/);
        expect(seenNumeric.has(c.isoNumeric)).toBe(false);
        seenNumeric.add(c.isoNumeric);
      }

      expect(CONTINENTS).toContain(c.continent);
      expect(c.centroid).toHaveLength(2);
      expect(c.centroid[0]).toBeGreaterThanOrEqual(-180);
      expect(c.centroid[0]).toBeLessThanOrEqual(180);
      expect(c.centroid[1]).toBeGreaterThanOrEqual(-90);
      expect(c.centroid[1]).toBeLessThanOrEqual(90);
    }

    const sovereignCount = COUNTRIES.filter((c) => !c.territory).length;
    expect(sovereignCount).toBe(197);
    expect(COUNTRY_BY_ISO3.size).toBe(COUNTRIES.length);
  });

  it('resolves common country aliases and ISO codes', () => {
    expect(resolveCountry('USA')?.iso3).toBe('USA');
    expect(resolveCountry('United States of America')?.iso3).toBe('USA');
    expect(resolveCountry('uk')?.iso3).toBe('GBR');
    expect(resolveCountry('Czech Republic')?.iso3).toBe('CZE');
    expect(resolveCountry('jp')?.iso3).toBe('JPN');
    expect(resolveCountry('Kosovo')?.iso3).toBe('XKX');
    expect(resolveCountry('Atlantis')).toBeUndefined();
  });

  it('matches world-atlas 50m features cleanly', () => {
    const geoms = (
      worldAtlas as {
        objects: {
          countries: {
            geometries: Array<{ id?: string; properties?: { name?: string } }>;
          };
        };
      }
    ).objects.countries.geometries;

    let matched = 0;
    for (const g of geoms) {
      if (resolveAtlasFeature(g.id, g.properties?.name)) {
        matched += 1;
      }
    }
    // Over 200 world-atlas geometries should map cleanly to our catalog
    expect(matched).toBeGreaterThan(200);
    expect(resolveAtlasFeature(undefined, 'Kosovo')?.iso3).toBe('XKX');
    expect(resolveAtlasFeature('840', 'United States of America')?.iso3).toBe('USA');
  });
});

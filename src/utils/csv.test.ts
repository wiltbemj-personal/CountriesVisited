import { describe, expect, it } from 'vitest';
import type { CountryVisit } from '../types/travel';
import {
  exportVisitsToCsv,
  exportVisitsToJson,
  parseCsvImport,
  parseJsonImport,
} from './csv';

describe('CSV and JSON import/export', () => {
  const sampleVisits: Record<string, CountryVisit> = {
    JPN: {
      code: 'JPN',
      name: 'Japan',
      mikeVisited: true,
      hollyVisited: true,
      years: '2019, 2024',
      notes: 'Loved Kyoto, "ramen spots",\nand cherry blossoms!',
    },
    CAN: {
      code: 'CAN',
      name: 'Canada',
      mikeVisited: true,
      hollyVisited: false,
      years: '2015',
      notes: 'Banff trip',
    },
    ESP: {
      code: 'ESP',
      name: 'Spain',
      mikeVisited: false,
      hollyVisited: true,
      years: '2021',
      notes: 'Barcelona & Seville',
    },
  };

  it('round-trips CSV with commas, quotes, and newlines in notes', () => {
    const csv = exportVisitsToCsv(sampleVisits);
    const parsed = parseCsvImport(csv);

    expect(parsed.warnings).toEqual([]);
    expect(parsed.visits).toHaveLength(3);

    const byCode = Object.fromEntries(parsed.visits.map((v) => [v.code, v]));
    expect(byCode.JPN).toEqual({
      code: 'JPN',
      name: 'Japan',
      mikeVisited: true,
      hollyVisited: true,
      years: '2019, 2024',
      notes: 'Loved Kyoto, "ramen spots",\nand cherry blossoms!',
    });
    expect(byCode.CAN.mikeVisited).toBe(true);
    expect(byCode.CAN.hollyVisited).toBe(false);
    expect(byCode.ESP.mikeVisited).toBe(false);
    expect(byCode.ESP.hollyVisited).toBe(true);
  });

  it('imports user-authored CSV using country aliases and status column', () => {
    const customCsv = [
      'Country,Status,Years,Notes',
      'UK,Both,2020,"London, Edinburgh"',
      'United States of America,Mike,2010-2025,Home',
      'Narnia,Holly,2022,Imaginary',
    ].join('\n');

    const parsed = parseCsvImport(customCsv);
    expect(parsed.visits).toHaveLength(2);
    expect(parsed.warnings).toHaveLength(1);
    expect(parsed.warnings[0]).toContain('Narnia');

    const gbr = parsed.visits.find((v) => v.code === 'GBR')!;
    expect(gbr.mikeVisited).toBe(true);
    expect(gbr.hollyVisited).toBe(true);
    expect(gbr.notes).toBe('London, Edinburgh');

    const usa = parsed.visits.find((v) => v.code === 'USA')!;
    expect(usa.mikeVisited).toBe(true);
    expect(usa.hollyVisited).toBe(false);
  });

  it('round-trips JSON backup including custom color palette', () => {
    const colors = { mike: '#0284C7', holly: '#EA580C', both: '#0D9488' };
    const json = exportVisitsToJson(sampleVisits, colors);
    const parsed = parseJsonImport(json);

    expect(parsed.warnings).toEqual([]);
    expect(parsed.visits).toHaveLength(3);
    expect(parsed.colors).toEqual(colors);
  });
});

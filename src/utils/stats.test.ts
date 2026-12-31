import { describe, expect, it } from 'vitest';
import type { CountryVisit } from '../types/travel';
import {
  computeTravelStats,
  getStatusBadge,
  getVisitStatus,
  matchesStatusFilter,
} from './stats';

describe('travel stats utilities', () => {
  it('derives visit statuses and accessible badges accurately', () => {
    expect(getVisitStatus(undefined)).toBe('none');
    expect(
      getVisitStatus({
        code: 'JPN',
        name: 'Japan',
        mikeVisited: true,
        hollyVisited: false,
        years: '',
        notes: '',
      })
    ).toBe('mike');
    expect(
      getVisitStatus({
        code: 'ITA',
        name: 'Italy',
        mikeVisited: false,
        hollyVisited: true,
        years: '',
        notes: '',
      })
    ).toBe('holly');
    expect(
      getVisitStatus({
        code: 'FRA',
        name: 'France',
        mikeVisited: true,
        hollyVisited: true,
        years: '2022',
        notes: 'Paris',
      })
    ).toBe('both');

    expect(getStatusBadge('both')).toBe('M+H');
    expect(getStatusBadge('mike')).toBe('M');
    expect(getStatusBadge('holly')).toBe('H');
    expect(getStatusBadge('none')).toBe('');
  });

  it('aggregates world totals, traveler totals, territories, and continent stats', () => {
    const visits: Record<string, CountryVisit> = {
      FRA: { code: 'FRA', name: 'France', mikeVisited: true, hollyVisited: true, years: '2022', notes: '' },
      ITA: { code: 'ITA', name: 'Italy', mikeVisited: true, hollyVisited: false, years: '2018', notes: '' },
      JPN: { code: 'JPN', name: 'Japan', mikeVisited: false, hollyVisited: true, years: '2019', notes: '' },
      USA: { code: 'USA', name: 'United States', mikeVisited: true, hollyVisited: true, years: '', notes: '' },
      PRI: { code: 'PRI', name: 'Puerto Rico', mikeVisited: true, hollyVisited: true, years: '2023', notes: '' },
    };

    const stats = computeTravelStats(visits);
    expect(stats.totalCountries).toBe(197);
    expect(stats.visitedAny).toBe(4);
    expect(stats.both).toBe(2);
    expect(stats.mikeOnly).toBe(1);
    expect(stats.hollyOnly).toBe(1);
    expect(stats.mikeTotal).toBe(3);
    expect(stats.hollyTotal).toBe(3);
    expect(stats.territoriesVisited).toBe(1);
    expect(stats.percentWorld).toBe(2);

    const europe = stats.byContinent.find((c) => c.continent === 'Europe')!;
    expect(europe.visitedAny).toBe(2);
    expect(europe.both).toBe(1);
    expect(europe.mikeOnly).toBe(1);
    expect(europe.hollyOnly).toBe(0);

    const asia = stats.byContinent.find((c) => c.continent === 'Asia')!;
    expect(asia.visitedAny).toBe(1);
    expect(asia.hollyOnly).toBe(1);

    const statsWithTerritories = computeTravelStats(visits, {
      includeTerritories: true,
    });
    expect(statsWithTerritories.totalCountries).toBe(211);
    expect(statsWithTerritories.visitedAny).toBe(5);
    expect(statsWithTerritories.both).toBe(3);
    expect(statsWithTerritories.mikeTotal).toBe(4);
    expect(statsWithTerritories.hollyTotal).toBe(4);
    expect(statsWithTerritories.territoriesVisited).toBe(1);
    const naWithTerritories = statsWithTerritories.byContinent.find(
      (c) => c.continent === 'North America'
    )!;
    expect(naWithTerritories.visitedAny).toBe(2);
    expect(naWithTerritories.both).toBe(2);
  });

  it('includes countries visited by both in individual Mike and Holly filter lists', () => {
    const bothVisit: CountryVisit = {
      code: 'FRA',
      name: 'France',
      mikeVisited: true,
      hollyVisited: true,
      years: '2022',
      notes: '',
    };
    const mikeOnlyVisit: CountryVisit = {
      code: 'JPN',
      name: 'Japan',
      mikeVisited: true,
      hollyVisited: false,
      years: '',
      notes: '',
    };
    const hollyOnlyVisit: CountryVisit = {
      code: 'ESP',
      name: 'Spain',
      mikeVisited: false,
      hollyVisited: true,
      years: '',
      notes: '',
    };

    expect(matchesStatusFilter(bothVisit, 'mike')).toBe(true);
    expect(matchesStatusFilter(bothVisit, 'holly')).toBe(true);
    expect(matchesStatusFilter(bothVisit, 'both')).toBe(true);
    expect(matchesStatusFilter(bothVisit, 'visited')).toBe(true);
    expect(matchesStatusFilter(bothVisit, 'none')).toBe(false);

    expect(matchesStatusFilter(mikeOnlyVisit, 'mike')).toBe(true);
    expect(matchesStatusFilter(mikeOnlyVisit, 'holly')).toBe(false);
    expect(matchesStatusFilter(mikeOnlyVisit, 'both')).toBe(false);

    expect(matchesStatusFilter(hollyOnlyVisit, 'holly')).toBe(true);
    expect(matchesStatusFilter(hollyOnlyVisit, 'mike')).toBe(false);
    expect(matchesStatusFilter(hollyOnlyVisit, 'both')).toBe(false);

    expect(matchesStatusFilter(undefined, 'none')).toBe(true);
    expect(matchesStatusFilter(undefined, 'mike')).toBe(false);
    expect(matchesStatusFilter(undefined, 'holly')).toBe(false);
  });
});

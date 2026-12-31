import { CONTINENTS, COUNTRIES } from '../data/countries';
import type {
  Continent,
  ContinentStats,
  CountryVisit,
  TravelStats,
  VisitStatus,
} from '../types/travel';

export type StatusFilter = 'all' | 'visited' | VisitStatus;

export function matchesStatusFilter(
  visit: CountryVisit | undefined,
  filter: StatusFilter
): boolean {
  const status = getVisitStatus(visit);
  switch (filter) {
    case 'all':
      return true;
    case 'visited':
      return status !== 'none';
    case 'both':
      return status === 'both';
    case 'mike':
      return status === 'mike' || status === 'both';
    case 'holly':
      return status === 'holly' || status === 'both';
    case 'none':
      return status === 'none';
  }
}

export function getVisitStatus(visit: CountryVisit | undefined): VisitStatus {
  if (!visit) return 'none';
  if (visit.mikeVisited && visit.hollyVisited) return 'both';
  if (visit.mikeVisited) return 'mike';
  if (visit.hollyVisited) return 'holly';
  return 'none';
}

export function getStatusLabel(status: VisitStatus): string {
  switch (status) {
    case 'both':
      return 'Both (Mike & Holly)';
    case 'mike':
      return 'Mike';
    case 'holly':
      return 'Holly';
    case 'none':
      return 'Not visited';
  }
}

export function getStatusBadge(status: VisitStatus): string {
  switch (status) {
    case 'both':
      return 'M+H';
    case 'mike':
      return 'M';
    case 'holly':
      return 'H';
    case 'none':
      return '';
  }
}

export function computeTravelStats(
  visits: Record<string, CountryVisit>,
  options: { includeTerritories?: boolean } = {}
): TravelStats {
  const { includeTerritories = false } = options;
  const continentMap = new Map<Continent, ContinentStats>();
  for (const continent of CONTINENTS) {
    continentMap.set(continent, {
      continent,
      totalCountries: 0,
      visitedAny: 0,
      both: 0,
      mikeOnly: 0,
      hollyOnly: 0,
      mikeTotal: 0,
      hollyTotal: 0,
    });
  }

  let totalCountries = 0;
  let visitedAny = 0;
  let both = 0;
  let mikeOnly = 0;
  let hollyOnly = 0;
  let territoriesVisited = 0;

  for (const country of COUNTRIES) {
    const status = getVisitStatus(visits[country.iso3]);

    if (country.territory) {
      if (status !== 'none') territoriesVisited += 1;
      if (!includeTerritories) continue;
    }

    totalCountries += 1;
    const cStats = continentMap.get(country.continent)!;
    cStats.totalCountries += 1;

    if (status === 'both') {
      visitedAny += 1;
      both += 1;
      cStats.visitedAny += 1;
      cStats.both += 1;
      cStats.mikeTotal += 1;
      cStats.hollyTotal += 1;
    } else if (status === 'mike') {
      visitedAny += 1;
      mikeOnly += 1;
      cStats.visitedAny += 1;
      cStats.mikeOnly += 1;
      cStats.mikeTotal += 1;
    } else if (status === 'holly') {
      visitedAny += 1;
      hollyOnly += 1;
      cStats.visitedAny += 1;
      cStats.hollyOnly += 1;
      cStats.hollyTotal += 1;
    }
  }

  const mikeTotal = both + mikeOnly;
  const hollyTotal = both + hollyOnly;
  const percentWorld =
    totalCountries > 0
      ? Math.round((visitedAny / totalCountries) * 1000) / 10
      : 0;

  return {
    totalCountries,
    visitedAny,
    percentWorld,
    both,
    mikeOnly,
    hollyOnly,
    mikeTotal,
    hollyTotal,
    territoriesVisited,
    byContinent: CONTINENTS.map((c) => continentMap.get(c)!),
  };
}

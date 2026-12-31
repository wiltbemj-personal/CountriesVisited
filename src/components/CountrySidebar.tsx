import { useMemo, useState } from 'react';
import { FileText, MapPin, Search } from 'lucide-react';
import { CONTINENTS, COUNTRIES } from '../data/countries';
import type { Continent, CountryVisit } from '../types/travel';
import {
  getVisitStatus,
  matchesStatusFilter,
  type StatusFilter,
} from '../utils/stats';

interface CountrySidebarProps {
  open: boolean;
  visits: Record<string, CountryVisit>;
  includeTerritories: boolean;
  onSelectCountry: (code: string) => void;
  onFocusCountry: (code: string) => void;
  onHighlightCountry: (code: string | null) => void;
  onToggleTraveler: (code: string, traveler: 'mike' | 'holly') => void;
}

const STATUS_FILTERS: Array<{ id: StatusFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'visited', label: 'Visited' },
  { id: 'both', label: 'Both' },
  { id: 'mike', label: 'Mike' },
  { id: 'holly', label: 'Holly' },
  { id: 'none', label: 'Unvisited' },
];

export function CountrySidebar({
  open,
  visits,
  includeTerritories,
  onSelectCountry,
  onFocusCountry,
  onHighlightCountry,
  onToggleTraveler,
}: CountrySidebarProps) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [continentFilter, setContinentFilter] = useState<Continent | 'all'>(
    'all'
  );

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COUNTRIES.filter((c) => {
      if (!includeTerritories && c.territory) {
        return false;
      }
      if (continentFilter !== 'all' && c.continent !== continentFilter) {
        return false;
      }

      if (!matchesStatusFilter(visits[c.iso3], statusFilter)) {
        return false;
      }

      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.iso3.toLowerCase().includes(q) ||
        c.iso2.toLowerCase().includes(q) ||
        Boolean(c.aliases?.some((a) => a.toLowerCase().includes(q)))
      );
    });
  }, [query, statusFilter, continentFilter, includeTerritories, visits]);

  return (
    <aside
      className={`sidebar ${open ? '' : 'sidebar--closed'}`}
      aria-label="Country directory"
      aria-hidden={!open}
    >
      <div className="sidebar-controls">
        <div className="search-field">
          <Search size={15} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            className="search-input"
            placeholder="Search countries or islands..."
            aria-label="Search countries"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="filter-row" role="group" aria-label="Filter by status">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className="filter-chip"
              aria-pressed={statusFilter === f.id}
              onClick={() => setStatusFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <select
          className="select-input"
          aria-label="Filter by continent"
          value={continentFilter}
          onChange={(e) =>
            setContinentFilter(e.target.value as Continent | 'all')
          }
        >
          <option value="all">All Continents ({filteredCountries.length})</option>
          {CONTINENTS.map((continent) => (
            <option key={continent} value={continent}>
              {continent}
            </option>
          ))}
        </select>
      </div>

      <ul className="country-list">
        {filteredCountries.length === 0 ? (
          <li
            style={{
              padding: '24px 12px',
              textAlign: 'center',
              color: 'var(--text-muted)',
              fontSize: '0.875rem',
            }}
          >
            No matching countries found.
          </li>
        ) : (
          filteredCountries.map((country) => {
            const visit = visits[country.iso3];
            const status = getVisitStatus(visit);
            const hasDetails = Boolean(visit?.years || visit?.notes);

            return (
              <li
                key={country.iso3}
                className="country-row"
                onMouseEnter={() => onHighlightCountry(country.iso3)}
                onMouseLeave={() => onHighlightCountry(null)}
              >
                <button
                  type="button"
                  className="country-row-main"
                  onClick={() => {
                    onFocusCountry(country.iso3);
                    onSelectCountry(country.iso3);
                  }}
                >
                  <span
                    className={`color-dot color-dot--${status}`}
                    aria-hidden="true"
                  />
                  <div style={{ minWidth: 0 }}>
                    <div className="country-row-name">{country.name}</div>
                    <div className="country-row-meta">
                      <span>{country.continent}</span>
                      {country.territory && <span>• Territory</span>}
                      {visit?.years && <span>• {visit.years}</span>}
                      {hasDetails && (
                        <FileText
                          size={11}
                          aria-label="Has notes or years"
                        />
                      )}
                    </div>
                  </div>
                </button>

                <div className="traveler-toggles">
                  <button
                    type="button"
                    className="icon-btn"
                    style={{ width: 26, height: 26 }}
                    title={`Zoom map to ${country.name}`}
                    aria-label={`Locate ${country.name} on map`}
                    onClick={() => onFocusCountry(country.iso3)}
                  >
                    <MapPin size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className={`mini-toggle ${
                      status === 'both'
                        ? 'mini-toggle--both'
                        : 'mini-toggle--mike'
                    }`}
                    aria-pressed={Boolean(visit?.mikeVisited)}
                    aria-label={`Toggle Mike visited ${country.name}`}
                    title={`Mike visited ${country.name}`}
                    onClick={() => onToggleTraveler(country.iso3, 'mike')}
                  >
                    M
                  </button>
                  <button
                    type="button"
                    className={`mini-toggle ${
                      status === 'both'
                        ? 'mini-toggle--both'
                        : 'mini-toggle--holly'
                    }`}
                    aria-pressed={Boolean(visit?.hollyVisited)}
                    aria-label={`Toggle Holly visited ${country.name}`}
                    title={`Holly visited ${country.name}`}
                    onClick={() => onToggleTraveler(country.iso3, 'holly')}
                  >
                    H
                  </button>
                </div>
              </li>
            );
          })
        )}
      </ul>
    </aside>
  );
}

import { useState } from 'react';
import { BarChart3, ChevronDown, ChevronUp } from 'lucide-react';
import type { ColorPalette, TravelStats } from '../types/travel';

interface StatsBarProps {
  stats: TravelStats;
  colors: ColorPalette;
  includeTerritories: boolean;
  onToggleIncludeTerritories: () => void;
}

export function StatsBar({
  stats,
  colors,
  includeTerritories,
  onToggleIncludeTerritories,
}: StatsBarProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="stats-strip" aria-label="Travel statistics summary">
      <div className="stats-summary-row">
        <div className="kpi-group">
          <div className="kpi-pill">
            <strong>
              {stats.visitedAny} / {stats.totalCountries}
            </strong>
            <span>
              {includeTerritories ? 'countries & territories' : 'countries'} (
              {stats.percentWorld}%)
            </span>
          </div>
          <div className="kpi-pill">
            <span className="color-dot color-dot--both" aria-hidden="true" />
            <strong>{stats.both}</strong>
            <span>Together</span>
          </div>
          <div className="kpi-pill">
            <span className="color-dot color-dot--mike" aria-hidden="true" />
            <strong>{stats.mikeTotal}</strong>
            <span>Mike total</span>
          </div>
          <div className="kpi-pill">
            <span className="color-dot color-dot--holly" aria-hidden="true" />
            <strong>{stats.hollyTotal}</strong>
            <span>Holly total</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn ${includeTerritories ? 'btn-primary' : ''}`}
            aria-pressed={includeTerritories}
            onClick={onToggleIncludeTerritories}
            title="Include or exclude territories across both the stats bar and sidebar list"
          >
            <span>
              Include territories
              {!includeTerritories && stats.territoriesVisited > 0
                ? ` (+${stats.territoriesVisited})`
                : ''}
            </span>
          </button>

          <button
            type="button"
            className="btn"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
          >
            <BarChart3 size={15} aria-hidden="true" />
            <span>By Continent</span>
            {expanded ? (
              <ChevronUp size={15} aria-hidden="true" />
            ) : (
              <ChevronDown size={15} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="continent-grid">
          {stats.byContinent.map((c) => {
            const pctBoth = (c.both / c.totalCountries) * 100;
            const pctMike = (c.mikeOnly / c.totalCountries) * 100;
            const pctHolly = (c.hollyOnly / c.totalCountries) * 100;
            const pctTotal = Math.round((c.visitedAny / c.totalCountries) * 100);

            return (
              <div key={c.continent} className="continent-card">
                <div className="continent-card-head">
                  <strong>{c.continent}</strong>
                  <span>
                    {c.visitedAny}/{c.totalCountries} ({pctTotal}%)
                  </span>
                </div>
                <div
                  className="stacked-bar"
                  aria-label={`${c.continent}: ${c.visitedAny} of ${c.totalCountries} visited`}
                >
                  {c.both > 0 && (
                    <div
                      className="stacked-bar-seg"
                      style={{ width: `${pctBoth}%`, backgroundColor: colors.both }}
                    />
                  )}
                  {c.mikeOnly > 0 && (
                    <div
                      className="stacked-bar-seg"
                      style={{ width: `${pctMike}%`, backgroundColor: colors.mike }}
                    />
                  )}
                  {c.hollyOnly > 0 && (
                    <div
                      className="stacked-bar-seg"
                      style={{ width: `${pctHolly}%`, backgroundColor: colors.holly }}
                    />
                  )}
                </div>
                <div className="continent-mini-legend">
                  <span>Both {c.both}</span>
                  <span>•</span>
                  <span>M {c.mikeTotal}</span>
                  <span>•</span>
                  <span>H {c.hollyTotal}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

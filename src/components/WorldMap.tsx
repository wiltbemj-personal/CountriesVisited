import { useEffect, useMemo, useRef, useState } from 'react';
import {
  geoGraticule10,
  geoNaturalEarth1,
  geoPath,
  type GeoPermissibleObjects,
} from 'd3-geo';
import { select } from 'd3-selection';
import { zoom, zoomIdentity, type ZoomBehavior, type ZoomTransform } from 'd3-zoom';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlasRaw from 'world-atlas/countries-50m.json';
import {
  Eraser,
  Minus,
  MousePointerClick,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { COUNTRIES, resolveAtlasFeature } from '../data/countries';
import type {
  ColorPalette,
  CountryMeta,
  CountryVisit,
  PaintBrush,
  TravelStats,
  VisitStatus,
} from '../types/travel';
import { getStatusBadge, getStatusLabel, getVisitStatus } from '../utils/stats';

interface WorldMapProps {
  visits: Record<string, CountryVisit>;
  colors: ColorPalette;
  stats: TravelStats;
  brush: PaintBrush;
  onBrushChange: (brush: PaintBrush) => void;
  highlightedCode: string | null;
  focusRequest: { code: string; seq: number } | null;
  onSelectCountry: (code: string) => void;
  onPaintCountry: (code: string, brush: Exclude<PaintBrush, 'inspect'>) => void;
}

interface AtlasFeature {
  type: 'Feature';
  id?: string | number;
  properties?: { name?: string };
  geometry: GeoJSON.Geometry;
}

interface TooltipState {
  country: CountryMeta;
  x: number;
  y: number;
}

const VIEW_WIDTH = 1040;
const VIEW_HEIGHT = 560;

export function WorldMap({
  visits,
  colors,
  stats,
  brush,
  onBrushChange,
  highlightedCode,
  focusRequest,
  onSelectCountry,
  onPaintCountry,
}: WorldMapProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const zoomBehaviorRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(
    null
  );
  const [transform, setTransform] = useState<ZoomTransform>(zoomIdentity);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const projection = useMemo(
    () =>
      geoNaturalEarth1()
        .scale(192)
        .translate([VIEW_WIDTH / 2, VIEW_HEIGHT / 2 + 16]),
    []
  );

  const pathGenerator = useMemo(() => geoPath(projection), [projection]);

  const graticulePath = useMemo(
    () => pathGenerator(geoGraticule10()) ?? '',
    [pathGenerator]
  );

  const spherePath = useMemo(
    () => pathGenerator({ type: 'Sphere' }) ?? '',
    [pathGenerator]
  );

  const mapFeatures = useMemo(() => {
    const topology = worldAtlasRaw as unknown as Topology<{
      countries: GeometryCollection<{ name?: string }>;
    }>;
    const fc = feature(topology, topology.objects.countries) as unknown as {
      features: AtlasFeature[];
    };

    return fc.features
      .filter((f) => String(f.id) !== '010') // Exclude Antarctica for cleaner travel view
      .map((f, index) => {
        const meta = resolveAtlasFeature(f.id, f.properties?.name);
        const d = pathGenerator(f as unknown as GeoPermissibleObjects) ?? '';
        return {
          key: `${meta?.iso3 ?? f.id ?? 'feat'}-${index}`,
          d,
          meta,
        };
      })
      .filter((item) => item.d.length > 0);
  }, [pathGenerator]);

  const microstatePins = useMemo(() => {
    return COUNTRIES.filter((c) => c.microstate)
      .map((c) => {
        const projected = projection(c.centroid);
        if (!projected) return null;
        return { country: c, x: projected[0], y: projected[1] };
      })
      .filter((p): p is { country: CountryMeta; x: number; y: number } =>
        Boolean(p)
      );
  }, [projection]);

  // Attach d3-zoom behavior
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const behavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 10])
      .translateExtent([
        [-140, -100],
        [VIEW_WIDTH + 140, VIEW_HEIGHT + 100],
      ])
      .on('zoom', (event) => {
        setTransform(event.transform);
      });

    zoomBehaviorRef.current = behavior;
    select(svgEl).call(behavior);

    return () => {
      select(svgEl).on('.zoom', null);
    };
  }, []);

  // Smooth zoom-to-country when triggered from sidebar
  useEffect(() => {
    if (!focusRequest || !svgRef.current || !zoomBehaviorRef.current) return;
    const target = COUNTRIES.find((c) => c.iso3 === focusRequest.code);
    if (!target) return;
    const coords = projection(target.centroid);
    if (!coords) return;

    const k = target.microstate ? 5 : 3.2;
    const tx = VIEW_WIDTH / 2 - coords[0] * k;
    const ty = VIEW_HEIGHT / 2 - coords[1] * k;
    const nextTransform = zoomIdentity.translate(tx, ty).scale(k);

    select(svgRef.current).call(zoomBehaviorRef.current.transform, nextTransform);
  }, [focusRequest, projection]);

  const handleZoomBy = (factor: number) => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    select(svgRef.current).call(zoomBehaviorRef.current.scaleBy, factor);
  };

  const handleResetZoom = () => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    select(svgRef.current).call(
      zoomBehaviorRef.current.transform,
      zoomIdentity
    );
  };

  const getFillForStatus = (status: VisitStatus): string => {
    switch (status) {
      case 'both':
        return colors.both;
      case 'mike':
        return colors.mike;
      case 'holly':
        return colors.holly;
      case 'none':
        return 'var(--map-unvisited)';
    }
  };

  const handleCountryClick = (meta: CountryMeta) => {
    if (brush === 'inspect') {
      onSelectCountry(meta.iso3);
    } else {
      onPaintCountry(meta.iso3, brush);
    }
  };

  const pinRadius = Math.max(2.2, 4.2 / Math.sqrt(transform.k));

  return (
    <div className="map-stage">
      {/* Mode & Quick-Paint Toolbar */}
      <div
        className="map-toolbar"
        role="toolbar"
        aria-label="Map interaction mode"
      >
        <button
          type="button"
          className="brush-btn"
          aria-pressed={brush === 'inspect'}
          onClick={() => onBrushChange('inspect')}
          title="Click a country to edit travelers, years, and notes"
        >
          <MousePointerClick size={15} aria-hidden="true" />
          <span>Inspect / Edit</span>
        </button>
        <button
          type="button"
          className="brush-btn brush-btn--both"
          aria-pressed={brush === 'both'}
          onClick={() => onBrushChange('both')}
          title="Quick-paint countries visited by both Mike and Holly"
        >
          <span className="color-dot color-dot--both" aria-hidden="true" />
          <span>Paint Both</span>
        </button>
        <button
          type="button"
          className="brush-btn brush-btn--mike"
          aria-pressed={brush === 'mike'}
          onClick={() => onBrushChange('mike')}
          title="Quick-paint countries visited by Mike"
        >
          <span className="color-dot color-dot--mike" aria-hidden="true" />
          <span>Paint Mike</span>
        </button>
        <button
          type="button"
          className="brush-btn brush-btn--holly"
          aria-pressed={brush === 'holly'}
          onClick={() => onBrushChange('holly')}
          title="Quick-paint countries visited by Holly"
        >
          <span className="color-dot color-dot--holly" aria-hidden="true" />
          <span>Paint Holly</span>
        </button>
        <button
          type="button"
          className="brush-btn"
          aria-pressed={brush === 'none'}
          onClick={() => onBrushChange('none')}
          title="Click countries to clear visited status"
        >
          <Eraser size={15} aria-hidden="true" />
          <span>Clear</span>
        </button>
      </div>

      {/* Interactive SVG World Map */}
      <svg
        ref={svgRef}
        className={`map-svg ${brush !== 'inspect' ? 'map-svg--painting' : ''}`}
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        role="img"
        aria-label="Interactive world map of countries visited by Mike and Holly"
      >
        <g transform={transform.toString()}>
          <path d={spherePath} className="map-sphere" />
          <path d={graticulePath} className="map-graticule" />

          {/* Country Polygons */}
          {mapFeatures.map(({ key, d, meta }) => {
            if (!meta) {
              return (
                <path
                  key={key}
                  d={d}
                  className="country-path country-path--unmapped"
                />
              );
            }
            const status = getVisitStatus(visits[meta.iso3]);
            const isHighlighted = highlightedCode === meta.iso3;

            return (
              <path
                key={key}
                d={d}
                fill={getFillForStatus(status)}
                className={`country-path ${
                  isHighlighted ? 'country-path--highlighted' : ''
                }`}
                onClick={() => handleCountryClick(meta)}
                onMouseMove={(e) =>
                  setTooltip({ country: meta, x: e.clientX, y: e.clientY })
                }
                onMouseLeave={() => setTooltip(null)}
              />
            );
          })}

          {/* Interactive Microstate & Small Island Markers */}
          {microstatePins.map(({ country, x, y }) => {
            const status = getVisitStatus(visits[country.iso3]);
            const showPin =
              status !== 'none' ||
              transform.k >= 2.2 ||
              highlightedCode === country.iso3;
            if (!showPin) return null;

            return (
              <circle
                key={`pin-${country.iso3}`}
                cx={x}
                cy={y}
                r={
                  highlightedCode === country.iso3
                    ? pinRadius * 1.45
                    : pinRadius
                }
                fill={getFillForStatus(status)}
                className="microstate-pin"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCountryClick(country);
                }}
                onMouseMove={(e) =>
                  setTooltip({ country, x: e.clientX, y: e.clientY })
                }
                onMouseLeave={() => setTooltip(null)}
              />
            );
          })}
        </g>
      </svg>

      {/* Legend */}
      <div className="map-legend" aria-label="Map color legend">
        <span className="legend-item">
          <span className="color-dot color-dot--both" aria-hidden="true" />
          <span className="legend-badge">M+H</span>
          <span>Both ({stats.both})</span>
        </span>
        <span className="legend-item">
          <span className="color-dot color-dot--mike" aria-hidden="true" />
          <span className="legend-badge">M</span>
          <span>Mike only ({stats.mikeOnly})</span>
        </span>
        <span className="legend-item">
          <span className="color-dot color-dot--holly" aria-hidden="true" />
          <span className="legend-badge">H</span>
          <span>Holly only ({stats.hollyOnly})</span>
        </span>
        <span className="legend-item">
          <span className="color-dot color-dot--none" aria-hidden="true" />
          <span>Unvisited ({stats.totalCountries - stats.visitedAny})</span>
        </span>
      </div>

      {/* Zoom Controls */}
      <div className="map-zoom-controls" aria-label="Map zoom controls">
        <button
          type="button"
          className="icon-btn"
          onClick={() => handleZoomBy(1.45)}
          aria-label="Zoom in"
          title="Zoom in"
        >
          <Plus size={18} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={() => handleZoomBy(1 / 1.45)}
          aria-label="Zoom out"
          title="Zoom out"
        >
          <Minus size={18} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={handleResetZoom}
          aria-label="Reset map zoom"
          title="Reset view"
        >
          <RotateCcw size={16} aria-hidden="true" />
        </button>
      </div>

      {/* Hover Tooltip */}
      {tooltip && (() => {
        const visit = visits[tooltip.country.iso3];
        const status = getVisitStatus(visit);
        const badge = getStatusBadge(status);
        const clampedX = Math.min(tooltip.x, window.innerWidth - 280);
        const clampedY = Math.max(64, Math.min(tooltip.y, window.innerHeight - 100));

        return (
          <div
            className="map-tooltip"
            style={{ left: clampedX, top: clampedY }}
            role="status"
          >
            <div className="tooltip-head">
              <span>{tooltip.country.name}</span>
              {badge && <span className="legend-badge">{badge}</span>}
            </div>
            <div className="tooltip-continent">
              {tooltip.country.continent}
              {tooltip.country.territory ? ' • Territory' : ''}
            </div>
            <div className="tooltip-status">
              <span
                className={`color-dot color-dot--${status}`}
                aria-hidden="true"
              />
              <span>{getStatusLabel(status)}</span>
            </div>
            {visit?.years && (
              <div className="tooltip-note">Years: {visit.years}</div>
            )}
            {visit?.notes && (
              <div className="tooltip-note">{visit.notes}</div>
            )}
          </div>
        );
      })()}
    </div>
  );
}

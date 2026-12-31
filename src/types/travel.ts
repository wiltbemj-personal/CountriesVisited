export type Continent =
  | 'Africa'
  | 'Asia'
  | 'Europe'
  | 'North America'
  | 'Oceania'
  | 'South America';

export type VisitStatus = 'none' | 'mike' | 'holly' | 'both';

export type PaintBrush = 'inspect' | 'both' | 'mike' | 'holly' | 'none';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface CountryMeta {
  /** ISO-3166-1 alpha-3 uppercase code (also Firestore document ID) */
  iso3: string;
  /** ISO-3166-1 alpha-2 uppercase code */
  iso2: string;
  /** ISO-3166-1 numeric code (3-digit zero-padded string) matching world-atlas */
  isoNumeric?: string;
  /** Fallback topology feature name for geometries without numeric ID (e.g. Kosovo) */
  atlasName?: string;
  /** Display name */
  name: string;
  /** Common alternate names for forgiving CSV import */
  aliases?: string[];
  continent: Continent;
  /** [longitude, latitude] for zoom-to-country and microstate pins */
  centroid: [number, number];
  /** True for tiny nations/islands that benefit from a clickable pin marker */
  microstate?: boolean;
  /** Distinguish sovereign countries (used for % of world) from territories */
  territory?: boolean;
}

export interface CountryVisit {
  code: string;
  name: string;
  mikeVisited: boolean;
  hollyVisited: boolean;
  years: string;
  notes: string;
  updatedAt?: Date | null;
  updatedBy?: string;
}

export interface ColorPalette {
  mike: string;
  holly: string;
  both: string;
}

export interface AppPreferences {
  colors: ColorPalette;
  updatedAt?: Date | null;
  updatedBy?: string;
}

export interface ContinentStats {
  continent: Continent;
  totalCountries: number;
  visitedAny: number;
  both: number;
  mikeOnly: number;
  hollyOnly: number;
  mikeTotal: number;
  hollyTotal: number;
}

export interface TravelStats {
  totalCountries: number;
  visitedAny: number;
  percentWorld: number;
  both: number;
  mikeOnly: number;
  hollyOnly: number;
  mikeTotal: number;
  hollyTotal: number;
  territoriesVisited: number;
  byContinent: ContinentStats[];
}

export const DEFAULT_COLORS: ColorPalette = {
  mike: '#2563EB',
  holly: '#E11D48',
  both: '#7C3AED',
};

export interface PalettePreset {
  id: string;
  name: string;
  description: string;
  colors: ColorPalette;
}

export const PALETTE_PRESETS: PalettePreset[] = [
  {
    id: 'classic-atlas',
    name: 'Classic Atlas',
    description: 'Sapphire blue, coral rose, and royal violet',
    colors: { mike: '#2563EB', holly: '#E11D48', both: '#7C3AED' },
  },
  {
    id: 'coastal-botanical',
    name: 'Coastal Botanical',
    description: 'Deep ocean, terracotta sunset, and emerald teal',
    colors: { mike: '#0284C7', holly: '#EA580C', both: '#0D9488' },
  },
  {
    id: 'okabe-ito',
    name: 'Colorblind-Safe',
    description: 'High-contrast Okabe-Ito inspired palette',
    colors: { mike: '#0072B2', holly: '#D55E00', both: '#009E73' },
  },
  {
    id: 'golden-hour',
    name: 'Golden Hour',
    description: 'Indigo slate, magenta plum, and warm amber',
    colors: { mike: '#4F46E5', holly: '#C026D3', both: '#D97706' },
  },
];

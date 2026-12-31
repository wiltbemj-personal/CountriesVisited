import { COUNTRIES, resolveCountry } from '../data/countries';
import type { ColorPalette, CountryVisit } from '../types/travel';
import { getVisitStatus } from './stats';

const CSV_HEADERS = [
  'country',
  'iso_code',
  'continent',
  'status',
  'mike_visited',
  'holly_visited',
  'years',
  'notes',
] as const;

function escapeCsvCell(value: string): string {
  const needsQuotes = /[",\r\n]/.test(value);
  if (!needsQuotes) return value;
  return `"${value.replace(/"/g, '""')}"`;
}

export function exportVisitsToCsv(
  visits: Record<string, CountryVisit>,
  options: { includeUnvisited?: boolean } = {}
): string {
  const { includeUnvisited = false } = options;
  const rows: string[] = [CSV_HEADERS.join(',')];

  for (const country of COUNTRIES) {
    const visit = visits[country.iso3];
    const status = getVisitStatus(visit);
    if (!includeUnvisited && status === 'none') continue;

    const cells = [
      country.name,
      country.iso3,
      country.continent,
      status,
      visit?.mikeVisited ? 'yes' : 'no',
      visit?.hollyVisited ? 'yes' : 'no',
      visit?.years ?? '',
      visit?.notes ?? '',
    ];
    rows.push(cells.map(escapeCsvCell).join(','));
  }

  return rows.join('\r\n');
}

export interface JsonBackupPayload {
  version: 1;
  exportedAt: string;
  colors?: ColorPalette;
  visits: Array<{
    code: string;
    name: string;
    mikeVisited: boolean;
    hollyVisited: boolean;
    years: string;
    notes: string;
  }>;
}

export function exportVisitsToJson(
  visits: Record<string, CountryVisit>,
  colors?: ColorPalette
): string {
  const list = COUNTRIES.filter((c) => {
    const v = visits[c.iso3];
    return v && (v.mikeVisited || v.hollyVisited || v.years || v.notes);
  }).map((c) => {
    const v = visits[c.iso3];
    return {
      code: c.iso3,
      name: c.name,
      mikeVisited: Boolean(v.mikeVisited),
      hollyVisited: Boolean(v.hollyVisited),
      years: v.years ?? '',
      notes: v.notes ?? '',
    };
  });

  const payload: JsonBackupPayload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    ...(colors ? { colors } : {}),
    visits: list,
  };

  return JSON.stringify(payload, null, 2);
}

/**
 * RFC-4180 compliant CSV parser supporting quoted fields, escaped quotes (""),
 * and embedded newlines.
 */
export function parseCsvRows(text: string): string[][] {
  const clean = text.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  let i = 0;

  while (i < clean.length) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"') {
        if (clean[i + 1] === '"') {
          field += '"';
          i += 2;
        } else {
          inQuotes = false;
          i += 1;
        }
      } else {
        field += ch;
        i += 1;
      }
    } else if (ch === '"') {
      inQuotes = true;
      i += 1;
    } else if (ch === ',') {
      row.push(field);
      field = '';
      i += 1;
    } else if (ch === '\r') {
      row.push(field);
      field = '';
      rows.push(row);
      row = [];
      i += clean[i + 1] === '\n' ? 2 : 1;
    } else if (ch === '\n') {
      row.push(field);
      field = '';
      rows.push(row);
      row = [];
      i += 1;
    } else {
      field += ch;
      i += 1;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

function parseBoolFlag(value: string | undefined): boolean | undefined {
  if (value === undefined) return undefined;
  const v = value.trim().toLowerCase();
  if (['yes', 'true', '1', 'y', 'x', '✓'].includes(v)) return true;
  if (['no', 'false', '0', 'n', ''].includes(v)) return false;
  return undefined;
}

export interface ParsedImportResult {
  visits: CountryVisit[];
  colors?: ColorPalette;
  warnings: string[];
}

export function parseCsvImport(text: string): ParsedImportResult {
  const rows = parseCsvRows(text);
  if (rows.length < 2) {
    return { visits: [], warnings: ['CSV file has no data rows.'] };
  }

  const headerMap = new Map<string, number>();
  rows[0].forEach((h, idx) => {
    headerMap.set(h.trim().toLowerCase().replace(/[\s-]+/g, '_'), idx);
  });

  const col = (...names: string[]): number => {
    for (const n of names) {
      const idx = headerMap.get(n);
      if (idx !== undefined) return idx;
    }
    return -1;
  };

  const idxCode = col('iso_code', 'iso3', 'iso', 'code');
  const idxCountry = col('country', 'name', 'country_name');
  const idxStatus = col('status', 'visited_by', 'who');
  const idxMike = col('mike_visited', 'mike');
  const idxHolly = col('holly_visited', 'holly');
  const idxYears = col('years', 'year', 'year_visited', 'years_visited');
  const idxNotes = col('notes', 'note', 'comments');

  if (idxCode === -1 && idxCountry === -1) {
    return {
      visits: [],
      warnings: [
        'CSV must include a "country" or "iso_code" column header.',
      ],
    };
  }

  const visitsMap = new Map<string, CountryVisit>();
  const warnings: string[] = [];

  for (let r = 1; r < rows.length; r += 1) {
    const line = rows[r];
    const codeVal = idxCode >= 0 ? (line[idxCode] ?? '').trim() : '';
    const countryVal = idxCountry >= 0 ? (line[idxCountry] ?? '').trim() : '';

    const meta = resolveCountry(codeVal) ?? resolveCountry(countryVal);
    if (!meta) {
      warnings.push(
        `Row ${r + 1}: Could not recognize country "${countryVal || codeVal}".`
      );
      continue;
    }

    const mikeFlag =
      idxMike >= 0 ? parseBoolFlag(line[idxMike]) : undefined;
    const hollyFlag =
      idxHolly >= 0 ? parseBoolFlag(line[idxHolly]) : undefined;

    let mikeVisited = mikeFlag ?? false;
    let hollyVisited = hollyFlag ?? false;

    if (mikeFlag === undefined && hollyFlag === undefined && idxStatus >= 0) {
      const statusVal = (line[idxStatus] ?? '').trim().toLowerCase();
      if (statusVal === 'both' || statusVal === 'mike & holly' || statusVal === 'm+h') {
        mikeVisited = true;
        hollyVisited = true;
      } else if (statusVal === 'mike' || statusVal === 'm') {
        mikeVisited = true;
      } else if (statusVal === 'holly' || statusVal === 'h') {
        hollyVisited = true;
      }
    }

    const years = (idxYears >= 0 ? line[idxYears] ?? '' : '').trim().slice(0, 100);
    const notes = (idxNotes >= 0 ? line[idxNotes] ?? '' : '').trim().slice(0, 2000);

    if (!mikeVisited && !hollyVisited && !years && !notes) {
      continue;
    }

    visitsMap.set(meta.iso3, {
      code: meta.iso3,
      name: meta.name,
      mikeVisited,
      hollyVisited,
      years,
      notes,
    });
  }

  return {
    visits: Array.from(visitsMap.values()),
    warnings,
  };
}

const HEX_COLOR_RE = /^#[0-9A-Fa-f]{6}$/;

export function parseJsonImport(text: string): ParsedImportResult {
  const warnings: string[] = [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { visits: [], warnings: ['Invalid JSON syntax.'] };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { visits: [], warnings: ['JSON root must be an object or array.'] };
  }

  const rawList = Array.isArray(parsed)
    ? parsed
    : Array.isArray((parsed as { visits?: unknown }).visits)
      ? (parsed as { visits: unknown[] }).visits
      : null;

  if (!rawList) {
    return {
      visits: [],
      warnings: ['JSON file must contain a "visits" array.'],
    };
  }

  const visitsMap = new Map<string, CountryVisit>();
  rawList.forEach((item, idx) => {
    if (!item || typeof item !== 'object') {
      warnings.push(`Entry ${idx + 1}: Invalid record.`);
      return;
    }
    const rec = item as Record<string, unknown>;
    const codeStr = typeof rec.code === 'string' ? rec.code : '';
    const nameStr = typeof rec.name === 'string' ? rec.name : '';
    const meta = resolveCountry(codeStr) ?? resolveCountry(nameStr);
    if (!meta) {
      warnings.push(
        `Entry ${idx + 1}: Unrecognized country "${nameStr || codeStr}".`
      );
      return;
    }
    const mikeVisited = Boolean(rec.mikeVisited);
    const hollyVisited = Boolean(rec.hollyVisited);
    const years =
      typeof rec.years === 'string' ? rec.years.trim().slice(0, 100) : '';
    const notes =
      typeof rec.notes === 'string' ? rec.notes.trim().slice(0, 2000) : '';

    if (!mikeVisited && !hollyVisited && !years && !notes) return;

    visitsMap.set(meta.iso3, {
      code: meta.iso3,
      name: meta.name,
      mikeVisited,
      hollyVisited,
      years,
      notes,
    });
  });

  let colors: ColorPalette | undefined;
  const rawColors = (parsed as { colors?: Record<string, unknown> }).colors;
  if (
    rawColors &&
    typeof rawColors.mike === 'string' &&
    typeof rawColors.holly === 'string' &&
    typeof rawColors.both === 'string' &&
    HEX_COLOR_RE.test(rawColors.mike) &&
    HEX_COLOR_RE.test(rawColors.holly) &&
    HEX_COLOR_RE.test(rawColors.both)
  ) {
    colors = {
      mike: rawColors.mike,
      holly: rawColors.holly,
      both: rawColors.both,
    };
  }

  return {
    visits: Array.from(visitsMap.values()),
    colors,
    warnings,
  };
}

export function triggerFileDownload(
  content: string,
  filename: string,
  mimeType: string
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

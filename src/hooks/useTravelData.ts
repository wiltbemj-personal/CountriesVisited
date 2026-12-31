import { useCallback, useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { COUNTRY_BY_ISO3 } from '../data/countries';
import { db, isLocalhostDemo } from '../firebase/config';
import {
  DEFAULT_COLORS,
  type ColorPalette,
  type CountryVisit,
  type PaintBrush,
} from '../types/travel';
import type { AuthUser } from './useAuth';

const DEMO_VISITS_KEY = 'mh_countries_demo_visits_v1';
const DEMO_COLORS_KEY = 'mh_countries_demo_colors_v1';

export interface SaveVisitInput {
  code: string;
  mikeVisited: boolean;
  hollyVisited: boolean;
  years: string;
  notes: string;
}

export interface UseTravelDataResult {
  visits: Record<string, CountryVisit>;
  colors: ColorPalette;
  loading: boolean;
  syncError: string | null;
  saveVisit: (input: SaveVisitInput) => Promise<void>;
  applyBrush: (code: string, brush: Exclude<PaintBrush, 'inspect'>) => Promise<void>;
  toggleTraveler: (code: string, traveler: 'mike' | 'holly') => Promise<void>;
  importVisits: (
    entries: CountryVisit[],
    mode: 'merge' | 'replace',
    importedColors?: ColorPalette
  ) => Promise<void>;
  saveColors: (nextColors: ColorPalette) => Promise<void>;
}

function loadDemoVisits(): Record<string, CountryVisit> {
  try {
    const raw = localStorage.getItem(DEMO_VISITS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, CountryVisit>;
  } catch {
    return {};
  }
}

function loadDemoColors(): ColorPalette {
  try {
    const raw = localStorage.getItem(DEMO_COLORS_KEY);
    if (!raw) return DEFAULT_COLORS;
    const parsed = JSON.parse(raw) as Partial<ColorPalette>;
    return {
      mike: parsed.mike ?? DEFAULT_COLORS.mike,
      holly: parsed.holly ?? DEFAULT_COLORS.holly,
      both: parsed.both ?? DEFAULT_COLORS.both,
    };
  } catch {
    return DEFAULT_COLORS;
  }
}

export function useTravelData(user: AuthUser | null): UseTravelDataResult {
  const [visits, setVisits] = useState<Record<string, CountryVisit>>(() =>
    isLocalhostDemo ? loadDemoVisits() : {}
  );
  const [colors, setColors] = useState<ColorPalette>(() =>
    isLocalhostDemo ? loadDemoColors() : DEFAULT_COLORS
  );
  const [loading, setLoading] = useState<boolean>(!isLocalhostDemo && Boolean(user));
  const [syncError, setSyncError] = useState<string | null>(null);

  // Real-time Firestore subscriptions (required for live cross-device sync & offline persistence)
  useEffect(() => {
    if (!user) {
      setVisits({});
      setLoading(false);
      return;
    }

    if (isLocalhostDemo) {
      setVisits(loadDemoVisits());
      setColors(loadDemoColors());
      setLoading(false);
      return;
    }

    if (!db) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setSyncError(null);

    const unsubVisits = onSnapshot(
      collection(db, 'visits'),
      (snapshot) => {
        const next: Record<string, CountryVisit> = {};
        snapshot.forEach((docSnap) => {
          const d = docSnap.data();
          const code = typeof d.code === 'string' ? d.code : docSnap.id;
          next[code] = {
            code,
            name:
              typeof d.name === 'string'
                ? d.name
                : (COUNTRY_BY_ISO3.get(code)?.name ?? code),
            mikeVisited: Boolean(d.mikeVisited),
            hollyVisited: Boolean(d.hollyVisited),
            years: typeof d.years === 'string' ? d.years : '',
            notes: typeof d.notes === 'string' ? d.notes : '',
            updatedAt:
              d.updatedAt && typeof d.updatedAt.toDate === 'function'
                ? d.updatedAt.toDate()
                : null,
            updatedBy: typeof d.updatedBy === 'string' ? d.updatedBy : undefined,
          };
        });
        setVisits(next);
        setLoading(false);
      },
      (err) => {
        setSyncError(
          err.code === 'permission-denied'
            ? 'Permission denied by Firestore rules. Verify your signed-in account.'
            : err.message
        );
        setLoading(false);
      }
    );

    const unsubPrefs = onSnapshot(
      doc(db, 'settings', 'preferences'),
      (docSnap) => {
        if (!docSnap.exists()) {
          setColors(DEFAULT_COLORS);
          return;
        }
        const d = docSnap.data();
        if (d.colors && typeof d.colors === 'object') {
          setColors({
            mike:
              typeof d.colors.mike === 'string'
                ? d.colors.mike
                : DEFAULT_COLORS.mike,
            holly:
              typeof d.colors.holly === 'string'
                ? d.colors.holly
                : DEFAULT_COLORS.holly,
            both:
              typeof d.colors.both === 'string'
                ? d.colors.both
                : DEFAULT_COLORS.both,
          });
        }
      },
      (err) => {
        if (err.code !== 'permission-denied') {
          setSyncError(err.message);
        }
      }
    );

    return () => {
      unsubVisits();
      unsubPrefs();
    };
  }, [user]);

  const persistDemoVisits = useCallback((next: Record<string, CountryVisit>) => {
    setVisits(next);
    try {
      localStorage.setItem(DEMO_VISITS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, []);

  const saveVisit = useCallback(
    async (input: SaveVisitInput) => {
      if (!user) return;
      const meta = COUNTRY_BY_ISO3.get(input.code);
      if (!meta) return;

      const years = input.years.trim().slice(0, 100);
      const notes = input.notes.trim().slice(0, 2000);
      const shouldDelete =
        !input.mikeVisited && !input.hollyVisited && !years && !notes;

      if (isLocalhostDemo) {
        const next = { ...visits };
        if (shouldDelete) {
          delete next[meta.iso3];
        } else {
          next[meta.iso3] = {
            code: meta.iso3,
            name: meta.name,
            mikeVisited: input.mikeVisited,
            hollyVisited: input.hollyVisited,
            years,
            notes,
            updatedAt: new Date(),
            updatedBy: user.email,
          };
        }
        persistDemoVisits(next);
        return;
      }

      if (!db) return;
      const ref = doc(db, 'visits', meta.iso3);
      if (shouldDelete) {
        await deleteDoc(ref);
      } else {
        await setDoc(ref, {
          code: meta.iso3,
          name: meta.name,
          mikeVisited: input.mikeVisited,
          hollyVisited: input.hollyVisited,
          years,
          notes,
          updatedAt: serverTimestamp(),
          updatedBy: user.email,
        });
      }
    },
    [user, visits, persistDemoVisits]
  );

  const applyBrush = useCallback(
    async (code: string, brush: Exclude<PaintBrush, 'inspect'>) => {
      const existing = visits[code];
      const nextMike = brush === 'both' || brush === 'mike';
      const nextHolly = brush === 'both' || brush === 'holly';
      await saveVisit({
        code,
        mikeVisited: nextMike,
        hollyVisited: nextHolly,
        years: brush === 'none' ? '' : (existing?.years ?? ''),
        notes: brush === 'none' ? '' : (existing?.notes ?? ''),
      });
    },
    [visits, saveVisit]
  );

  const toggleTraveler = useCallback(
    async (code: string, traveler: 'mike' | 'holly') => {
      const existing = visits[code];
      const mikeVisited =
        traveler === 'mike'
          ? !existing?.mikeVisited
          : Boolean(existing?.mikeVisited);
      const hollyVisited =
        traveler === 'holly'
          ? !existing?.hollyVisited
          : Boolean(existing?.hollyVisited);

      await saveVisit({
        code,
        mikeVisited,
        hollyVisited,
        years: existing?.years ?? '',
        notes: existing?.notes ?? '',
      });
    },
    [visits, saveVisit]
  );

  const saveColors = useCallback(
    async (nextColors: ColorPalette) => {
      if (!user) return;
      if (isLocalhostDemo) {
        setColors(nextColors);
        try {
          localStorage.setItem(DEMO_COLORS_KEY, JSON.stringify(nextColors));
        } catch {
          // ignore
        }
        return;
      }
      if (!db) return;
      await setDoc(doc(db, 'settings', 'preferences'), {
        colors: {
          mike: nextColors.mike,
          holly: nextColors.holly,
          both: nextColors.both,
        },
        updatedAt: serverTimestamp(),
        updatedBy: user.email,
      });
    },
    [user]
  );

  const importVisits = useCallback(
    async (
      entries: CountryVisit[],
      mode: 'merge' | 'replace',
      importedColors?: ColorPalette
    ) => {
      if (!user) return;

      if (isLocalhostDemo) {
        const next: Record<string, CountryVisit> =
          mode === 'replace' ? {} : { ...visits };
        for (const entry of entries) {
          const meta = COUNTRY_BY_ISO3.get(entry.code);
          if (!meta) continue;
          next[meta.iso3] = {
            ...entry,
            name: meta.name,
            updatedAt: new Date(),
            updatedBy: user.email,
          };
        }
        persistDemoVisits(next);
        if (importedColors) {
          await saveColors(importedColors);
        }
        return;
      }

      if (!db) return;
      const incomingCodes = new Set(entries.map((e) => e.code));
      const ops: Array<() => void> = [];
      const batch = writeBatch(db);

      if (mode === 'replace') {
        for (const existingCode of Object.keys(visits)) {
          if (!incomingCodes.has(existingCode)) {
            ops.push(() => batch.delete(doc(db!, 'visits', existingCode)));
          }
        }
      }

      for (const entry of entries) {
        const meta = COUNTRY_BY_ISO3.get(entry.code);
        if (!meta) continue;
        ops.push(() =>
          batch.set(doc(db!, 'visits', meta.iso3), {
            code: meta.iso3,
            name: meta.name,
            mikeVisited: Boolean(entry.mikeVisited),
            hollyVisited: Boolean(entry.hollyVisited),
            years: entry.years.trim().slice(0, 100),
            notes: entry.notes.trim().slice(0, 2000),
            updatedAt: serverTimestamp(),
            updatedBy: user.email,
          })
        );
      }

      if (importedColors) {
        ops.push(() =>
          batch.set(doc(db!, 'settings', 'preferences'), {
            colors: importedColors,
            updatedAt: serverTimestamp(),
            updatedBy: user.email,
          })
        );
      }

      ops.forEach((op) => op());
      await batch.commit();
    },
    [user, visits, persistDemoVisits, saveColors]
  );

  return {
    visits,
    colors,
    loading,
    syncError,
    saveVisit,
    applyBrush,
    toggleTraveler,
    importVisits,
    saveColors,
  };
}

import { useEffect, useMemo, useState } from 'react';
import {
  Download,
  Globe2,
  LogOut,
  Palette,
  PanelRightClose,
  PanelRightOpen,
} from 'lucide-react';
import { AuthGate } from './components/AuthGate';
import { CountryDetailDialog } from './components/CountryDetailDialog';
import { CountrySidebar } from './components/CountrySidebar';
import { ImportExportDialog } from './components/ImportExportDialog';
import { SettingsDialog } from './components/SettingsDialog';
import { StatsBar } from './components/StatsBar';
import { WorldMap } from './components/WorldMap';
import { COUNTRY_BY_ISO3 } from './data/countries';
import { useAuth } from './hooks/useAuth';
import { useTravelData } from './hooks/useTravelData';
import type { PaintBrush, ThemeMode } from './types/travel';
import { computeTravelStats } from './utils/stats';

const THEME_STORAGE_KEY = 'mh_countries_theme_mode';
const TERRITORIES_STORAGE_KEY = 'mh_countries_include_territories';

export function App() {
  const { user, loading: authLoading, unauthorizedEmail, error, signInWithGoogle, signOut } =
    useAuth();
  const {
    visits,
    colors,
    syncError,
    saveVisit,
    applyBrush,
    toggleTraveler,
    importVisits,
    saveColors,
  } = useTravelData(user);

  const [brush, setBrush] = useState<PaintBrush>('inspect');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth > 900 : true
  );
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [highlightedCode, setHighlightedCode] = useState<string | null>(null);
  const [focusRequest, setFocusRequest] = useState<{
    code: string;
    seq: number;
  } | null>(null);
  const [showImportExport, setShowImportExport] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [includeTerritories, setIncludeTerritories] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem(TERRITORIES_STORAGE_KEY);
      if (stored === 'false') return false;
      if (stored === 'true') return true;
    } catch {
      // ignore
    }
    return true;
  });
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === 'light' || stored === 'dark' || stored === 'system') {
        return stored;
      }
    } catch {
      // ignore
    }
    return 'system';
  });

  // Sync custom traveler colors into CSS variables
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-mike', colors.mike);
    root.style.setProperty('--color-holly', colors.holly);
    root.style.setProperty('--color-both', colors.both);
  }, [colors]);

  // Apply light/dark/system theme preference
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', themeMode);
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // ignore
    }
  }, [themeMode]);

  useEffect(() => {
    try {
      localStorage.setItem(
        TERRITORIES_STORAGE_KEY,
        String(includeTerritories)
      );
    } catch {
      // ignore
    }
  }, [includeTerritories]);

  const stats = useMemo(
    () => computeTravelStats(visits, { includeTerritories }),
    [visits, includeTerritories]
  );
  const selectedCountry = selectedCode
    ? (COUNTRY_BY_ISO3.get(selectedCode) ?? null)
    : null;

  if (authLoading || !user) {
    return (
      <AuthGate
        loading={authLoading}
        unauthorizedEmail={unauthorizedEmail}
        error={error}
        onSignIn={signInWithGoogle}
        onSignOut={signOut}
      />
    );
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <Globe2 size={18} />
          </div>
          <div>
            <div className="brand-title">Mike &amp; Holly</div>
            <div className="brand-subtitle">
              {user.isDemo ? 'Local Preview Mode' : 'World Travel Map'}
            </div>
          </div>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn"
            onClick={() => setShowImportExport(true)}
            title="Export CSV / JSON or import data"
          >
            <Download size={15} aria-hidden="true" />
            <span className="hide-sm">CSV / Backup</span>
          </button>

          <button
            type="button"
            className="btn"
            onClick={() => setShowSettings(true)}
            title="Customize traveler colors and theme"
          >
            <Palette size={15} aria-hidden="true" />
            <span className="hide-sm">Colors</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label={sidebarOpen ? 'Hide country list' : 'Show country list'}
            title={sidebarOpen ? 'Hide country list' : 'Show country list'}
          >
            {sidebarOpen ? (
              <PanelRightClose size={18} aria-hidden="true" />
            ) : (
              <PanelRightOpen size={18} aria-hidden="true" />
            )}
          </button>

          <div className="user-chip hide-sm" title={user.email}>
            {user.photoURL && (
              <img
                src={user.photoURL}
                alt=""
                className="user-avatar"
                referrerPolicy="no-referrer"
              />
            )}
            <span>{user.displayName.split(' ')[0]}</span>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={signOut}
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOut size={16} aria-hidden="true" />
          </button>
        </div>
      </header>

      {syncError && (
        <div
          className="alert-box alert-box--error"
          style={{ borderRadius: 0, textAlign: 'center' }}
          role="alert"
        >
          Sync warning: {syncError}
        </div>
      )}

      <StatsBar
        stats={stats}
        colors={colors}
        includeTerritories={includeTerritories}
        onToggleIncludeTerritories={() =>
          setIncludeTerritories((prev) => !prev)
        }
      />

      <main className="workspace-body">
        <WorldMap
          visits={visits}
          colors={colors}
          stats={stats}
          brush={brush}
          onBrushChange={setBrush}
          highlightedCode={highlightedCode}
          focusRequest={focusRequest}
          onSelectCountry={(code) => setSelectedCode(code)}
          onPaintCountry={(code, activeBrush) => {
            void applyBrush(code, activeBrush);
          }}
        />

        <CountrySidebar
          open={sidebarOpen}
          visits={visits}
          includeTerritories={includeTerritories}
          onSelectCountry={(code) => setSelectedCode(code)}
          onFocusCountry={(code) =>
            setFocusRequest((prev) => ({ code, seq: (prev?.seq ?? 0) + 1 }))
          }
          onHighlightCountry={setHighlightedCode}
          onToggleTraveler={(code, traveler) => {
            void toggleTraveler(code, traveler);
          }}
        />
      </main>

      <CountryDetailDialog
        country={selectedCountry}
        visit={selectedCode ? visits[selectedCode] : undefined}
        onClose={() => setSelectedCode(null)}
        onSave={saveVisit}
      />

      <ImportExportDialog
        open={showImportExport}
        onClose={() => setShowImportExport(false)}
        visits={visits}
        colors={colors}
        onImport={importVisits}
      />

      <SettingsDialog
        open={showSettings}
        onClose={() => setShowSettings(false)}
        colors={colors}
        onSaveColors={saveColors}
        themeMode={themeMode}
        onThemeModeChange={setThemeMode}
      />
    </div>
  );
}

export default App;

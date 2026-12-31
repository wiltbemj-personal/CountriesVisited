import { useEffect, useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import {
  PALETTE_PRESETS,
  type ColorPalette,
  type ThemeMode,
} from '../types/travel';
import { ModalDialog } from './ModalDialog';

interface SettingsDialogProps {
  open: boolean;
  onClose: () => void;
  colors: ColorPalette;
  onSaveColors: (next: ColorPalette) => Promise<void>;
  themeMode: ThemeMode;
  onThemeModeChange: (mode: ThemeMode) => void;
}

export function SettingsDialog({
  open,
  onClose,
  colors,
  onSaveColors,
  themeMode,
  onThemeModeChange,
}: SettingsDialogProps) {
  const [draft, setDraft] = useState<ColorPalette>(colors);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) setDraft(colors);
  }, [open, colors]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSaveColors(draft);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title="Map Colors & Appearance"
      subtitle="Color changes sync across both Mike's and Holly's devices."
    >
      <div className="field-group">
        <span className="field-label">Curated Palettes</span>
        <div className="preset-grid">
          {PALETTE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="preset-btn"
              onClick={() => setDraft({ ...preset.colors })}
            >
              <div className="preset-swatches" aria-hidden="true">
                <span
                  className="preset-swatch"
                  style={{ backgroundColor: preset.colors.mike }}
                />
                <span
                  className="preset-swatch"
                  style={{ backgroundColor: preset.colors.holly }}
                />
                <span
                  className="preset-swatch"
                  style={{ backgroundColor: preset.colors.both }}
                />
              </div>
              <strong style={{ fontSize: '0.85rem' }}>{preset.name}</strong>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                {preset.description}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="field-group">
        <span className="field-label">Custom Traveler Colors</span>
        <div className="color-picker-row">
          <label className="color-picker-card">
            <span>Mike</span>
            <input
              type="color"
              className="color-picker-input"
              value={draft.mike}
              onChange={(e) => setDraft({ ...draft, mike: e.target.value })}
            />
            <code style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {draft.mike.toUpperCase()}
            </code>
          </label>

          <label className="color-picker-card">
            <span>Holly</span>
            <input
              type="color"
              className="color-picker-input"
              value={draft.holly}
              onChange={(e) => setDraft({ ...draft, holly: e.target.value })}
            />
            <code style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {draft.holly.toUpperCase()}
            </code>
          </label>

          <label className="color-picker-card">
            <span>Both</span>
            <input
              type="color"
              className="color-picker-input"
              value={draft.both}
              onChange={(e) => setDraft({ ...draft, both: e.target.value })}
            />
            <code style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {draft.both.toUpperCase()}
            </code>
          </label>
        </div>
      </div>

      <div className="field-group">
        <span className="field-label">Theme (this device)</span>
        <div style={{ display: 'flex', gap: 8 }}>
          {(
            [
              { id: 'system', label: 'System', Icon: Monitor },
              { id: 'light', label: 'Light', Icon: Sun },
              { id: 'dark', label: 'Dark', Icon: Moon },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={`btn ${themeMode === id ? 'btn-primary' : ''}`}
              style={{ flex: 1 }}
              aria-pressed={themeMode === id}
              onClick={() => onThemeModeChange(id)}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="modal-footer">
        <div className="modal-footer-right">
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={saving}
            onClick={handleSave}
          >
            {saving ? 'Saving...' : 'Save Palette'}
          </button>
        </div>
      </div>
    </ModalDialog>
  );
}

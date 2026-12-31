import { useEffect, useState, type FormEvent } from 'react';
import { Trash2 } from 'lucide-react';
import type { CountryMeta, CountryVisit } from '../types/travel';
import { getStatusBadge, getStatusLabel } from '../utils/stats';
import { ModalDialog } from './ModalDialog';

interface CountryDetailDialogProps {
  country: CountryMeta | null;
  visit: CountryVisit | undefined;
  onClose: () => void;
  onSave: (data: {
    code: string;
    mikeVisited: boolean;
    hollyVisited: boolean;
    years: string;
    notes: string;
  }) => Promise<void>;
}

export function CountryDetailDialog({
  country,
  visit,
  onClose,
  onSave,
}: CountryDetailDialogProps) {
  const [mikeVisited, setMikeVisited] = useState(false);
  const [hollyVisited, setHollyVisited] = useState(false);
  const [years, setYears] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!country) return;
    setMikeVisited(Boolean(visit?.mikeVisited));
    setHollyVisited(Boolean(visit?.hollyVisited));
    setYears(visit?.years ?? '');
    setNotes(visit?.notes ?? '');
  }, [country, visit]);

  const derivedStatus =
    mikeVisited && hollyVisited
      ? 'both'
      : mikeVisited
        ? 'mike'
        : hollyVisited
          ? 'holly'
          : 'none';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!country) return;
    setSaving(true);
    try {
      await onSave({
        code: country.iso3,
        mikeVisited,
        hollyVisited,
        years,
        notes,
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const handleClear = async () => {
    if (!country) return;
    setSaving(true);
    try {
      await onSave({
        code: country.iso3,
        mikeVisited: false,
        hollyVisited: false,
        years: '',
        notes: '',
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalDialog
      open={Boolean(country)}
      onClose={onClose}
      title={country?.name ?? ''}
      subtitle={
        country
          ? `${country.continent} • ${country.iso3}${
              country.territory ? ' • Territory' : ''
            }`
          : undefined
      }
    >
      {country && (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="field-group">
            <span className="field-label">Who has visited?</span>
            <div className="traveler-cards">
              <label className="traveler-card traveler-card--mike">
                <input
                  type="checkbox"
                  checked={mikeVisited}
                  onChange={(e) => setMikeVisited(e.target.checked)}
                />
                <span className="color-dot color-dot--mike" aria-hidden="true" />
                <strong>Mike</strong>
              </label>

              <label className="traveler-card traveler-card--holly">
                <input
                  type="checkbox"
                  checked={hollyVisited}
                  onChange={(e) => setHollyVisited(e.target.checked)}
                />
                <span className="color-dot color-dot--holly" aria-hidden="true" />
                <strong>Holly</strong>
              </label>
            </div>
          </div>

          <div className="status-banner">
            <span
              className={`color-dot color-dot--${derivedStatus}`}
              aria-hidden="true"
            />
            <span>Map status: {getStatusLabel(derivedStatus)}</span>
            {getStatusBadge(derivedStatus) && (
              <span className="legend-badge" style={{ marginInlineStart: 'auto' }}>
                {getStatusBadge(derivedStatus)}
              </span>
            )}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="visit-years">
              Year(s) visited (optional)
            </label>
            <input
              id="visit-years"
              type="text"
              className="text-input"
              maxLength={100}
              placeholder="e.g., 2019, 2024"
              value={years}
              onChange={(e) => setYears(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="visit-notes">
              Notes &amp; favorite memories (optional)
            </label>
            <textarea
              id="visit-notes"
              className="textarea-input"
              maxLength={2000}
              placeholder="Cities visited, favorite meals, highlights..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div className="modal-footer">
            {visit && (
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleClear}
                disabled={saving}
              >
                <Trash2 size={15} aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
            <div className="modal-footer-right">
              <button
                type="button"
                className="btn"
                onClick={onClose}
                disabled={saving}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>
      )}
    </ModalDialog>
  );
}

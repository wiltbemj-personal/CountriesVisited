import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { Download, FileSpreadsheet, FileJson, Upload } from 'lucide-react';
import type { ColorPalette, CountryVisit } from '../types/travel';
import {
  exportVisitsToCsv,
  exportVisitsToJson,
  parseCsvImport,
  parseJsonImport,
  triggerFileDownload,
  type ParsedImportResult,
} from '../utils/csv';
import { ModalDialog } from './ModalDialog';

interface ImportExportDialogProps {
  open: boolean;
  onClose: () => void;
  visits: Record<string, CountryVisit>;
  colors: ColorPalette;
  onImport: (
    entries: CountryVisit[],
    mode: 'merge' | 'replace',
    importedColors?: ColorPalette
  ) => Promise<void>;
}

export function ImportExportDialog({
  open,
  onClose,
  visits,
  colors,
  onImport,
}: ImportExportDialogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [includeUnvisited, setIncludeUnvisited] = useState(false);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [preview, setPreview] = useState<ParsedImportResult | null>(null);
  const [filename, setFilename] = useState<string>('');
  const [importing, setImporting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const dateStamp = new Date().toISOString().slice(0, 10);

  const handleExportCsv = () => {
    const csv = exportVisitsToCsv(visits, { includeUnvisited });
    triggerFileDownload(
      csv,
      `mike-holly-countries-${dateStamp}.csv`,
      'text/csv;charset=utf-8'
    );
    setStatusMessage('CSV file downloaded.');
  };

  const handleExportJson = () => {
    const json = exportVisitsToJson(visits, colors);
    triggerFileDownload(
      json,
      `mike-holly-countries-backup-${dateStamp}.json`,
      'application/json;charset=utf-8'
    );
    setStatusMessage('JSON backup downloaded.');
  };

  const processFile = async (file: File) => {
    setStatusMessage(null);
    setFilename(file.name);
    const text = await file.text();
    const isJson =
      file.name.toLowerCase().endsWith('.json') ||
      text.trim().startsWith('{') ||
      text.trim().startsWith('[');

    const result = isJson ? parseJsonImport(text) : parseCsvImport(text);
    setPreview(result);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void processFile(file);
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) void processFile(file);
  };

  const handleConfirmImport = async () => {
    if (!preview || preview.visits.length === 0) return;
    setImporting(true);
    try {
      await onImport(preview.visits, importMode, preview.colors);
      setStatusMessage(
        `Imported ${preview.visits.length} ${
          preview.visits.length === 1 ? 'country' : 'countries'
        } (${importMode} mode).`
      );
      setPreview(null);
      setFilename('');
    } finally {
      setImporting(false);
    }
  };

  return (
    <ModalDialog
      open={open}
      onClose={() => {
        setPreview(null);
        setFilename('');
        setStatusMessage(null);
        onClose();
      }}
      title="Export & Import Travel Data"
      subtitle="Download a spreadsheet-ready CSV or full JSON backup, or restore from a file."
      size="lg"
    >
      {statusMessage && (
        <div className="alert-box alert-box--info" role="status">
          {statusMessage}
        </div>
      )}

      {/* Export Section */}
      <div className="section-box">
        <h2>Export</h2>
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '0.85rem',
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={includeUnvisited}
            onChange={(e) => setIncludeUnvisited(e.target.checked)}
          />
          <span>Include unvisited countries in CSV export</span>
        </label>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleExportCsv}
          >
            <FileSpreadsheet size={16} aria-hidden="true" />
            <span>Export CSV</span>
          </button>
          <button type="button" className="btn" onClick={handleExportJson}>
            <FileJson size={16} aria-hidden="true" />
            <span>Export JSON Backup</span>
          </button>
        </div>
      </div>

      {/* Import Section */}
      <div className="section-box">
        <h2>Import CSV or JSON</h2>
        <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
          Supports exported CSV/JSON files or custom spreadsheets with columns
          like <code>country</code>, <code>status</code> (Both / Mike / Holly),{' '}
          <code>years</code>, and <code>notes</code>.
        </p>

        <div
          className="dropzone"
          role="button"
          tabIndex={0}
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          <Upload size={22} aria-hidden="true" />
          <strong>Choose a .csv or .json file, or drag &amp; drop here</strong>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {filename || 'Nothing will be saved until you confirm below'}
          </span>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.json,text/csv,application/json"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </div>

        {preview && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="alert-box alert-box--info">
              Ready to import <strong>{preview.visits.length}</strong> country
              {preview.visits.length === 1 ? ' record' : ' records'}
              {preview.colors ? ' plus saved color palette' : ''}.
            </div>

            {preview.warnings.length > 0 && (
              <div className="alert-box alert-box--warn">
                <strong>{preview.warnings.length} warning(s):</strong>
                <ul style={{ margin: '6px 0 0 18px', padding: 0 }}>
                  {preview.warnings.slice(0, 5).map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                  {preview.warnings.length > 5 && (
                    <li>...and {preview.warnings.length - 5} more</li>
                  )}
                </ul>
              </div>
            )}

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: '0.85rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="importMode"
                  value="merge"
                  checked={importMode === 'merge'}
                  onChange={() => setImportMode('merge')}
                />
                <span>Merge with existing countries</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="importMode"
                  value="replace"
                  checked={importMode === 'replace'}
                  onChange={() => setImportMode('replace')}
                />
                <span>Replace all existing countries</span>
              </label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setPreview(null);
                  setFilename('');
                }}
              >
                Cancel File
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={importing || preview.visits.length === 0}
                onClick={handleConfirmImport}
              >
                <Download size={15} aria-hidden="true" />
                <span>
                  {importing
                    ? 'Importing...'
                    : `Confirm Import (${preview.visits.length})`}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </ModalDialog>
  );
}

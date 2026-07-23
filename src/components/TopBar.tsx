import { useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FileText, KanbanSquare, Download, Upload, FileSignature } from 'lucide-react';
import { useAppData } from '../store/AppDataContext';
import { buildExportFile, downloadTextFile, parseImportFile } from '../store/storage';
import ConfirmDialog from './ConfirmDialog';
import ThemeToggle from './ThemeToggle';

export default function TopBar() {
  const { data, importData } = useAppData();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pendingImport, setPendingImport] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  function handleExport() {
    const file = buildExportFile(data);
    const stamp = new Date().toISOString().slice(0, 10);
    downloadTextFile(`applykit-export-${stamp}.json`, JSON.stringify(file, null, 2), 'application/json');
  }

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  function handleFileSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    file.text().then((text) => {
      try {
        parseImportFile(text);
        setPendingImport(text);
        setImportError(null);
      } catch {
        setImportError('This file is not a valid ApplyKit export.');
      }
    });
  }

  function confirmImport() {
    if (!pendingImport) return;
    try {
      const parsedData = parseImportFile(pendingImport);
      importData(parsedData);
    } catch {
      setImportError('This file is not a valid ApplyKit export.');
    }
    setPendingImport(null);
  }

  return (
    <header className="top-bar">
      <div className="top-bar-left">
        <span className="brand">
          <FileSignature size={20} aria-hidden="true" />
          ApplyKit
        </span>
        <nav className="tab-nav" aria-label="Primary">
          <NavLink to="/builder" className={({ isActive }) => `tab-link${isActive ? ' active' : ''}`}>
            <FileText size={16} aria-hidden="true" />
            CV Builder
          </NavLink>
          <NavLink to="/tracker" className={({ isActive }) => `tab-link${isActive ? ' active' : ''}`}>
            <KanbanSquare size={16} aria-hidden="true" />
            Tracker
          </NavLink>
        </nav>
      </div>
      <div className="top-bar-actions">
        <ThemeToggle />
        <button type="button" className="btn" onClick={handleImportClick}>
          <Upload size={15} aria-hidden="true" />
          Import
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          hidden
          onChange={handleFileSelected}
        />
        <button type="button" className="btn" onClick={handleExport}>
          <Download size={15} aria-hidden="true" />
          Export data
        </button>
      </div>

      {pendingImport && (
        <ConfirmDialog
          title="Import ApplyKit data"
          message="Importing will replace all CVs and applications currently stored in this browser. This cannot be undone. Continue?"
          confirmLabel="Import and replace"
          onConfirm={confirmImport}
          onCancel={() => setPendingImport(null)}
        />
      )}

      {importError && (
        <ConfirmDialog
          title="Import failed"
          message={importError}
          confirmLabel="OK"
          onConfirm={() => setImportError(null)}
          onCancel={() => setImportError(null)}
        />
      )}
    </header>
  );
}

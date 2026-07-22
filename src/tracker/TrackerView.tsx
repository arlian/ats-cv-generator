import { useMemo, useState } from 'react';
import { Download, LayoutGrid, Plus, Table as TableIcon } from 'lucide-react';
import { APPLICATION_STATUSES } from '../types';
import type { Application } from '../types';
import { useAppData } from '../store/AppDataContext';
import { downloadTextFile } from '../store/storage';
import { applicationsToCsv } from '../lib/exportCsv';
import ConfirmDialog from '../components/ConfirmDialog';
import Analytics from './Analytics';
import ApplicationsTable from './ApplicationsTable';
import BoardView from './BoardView';
import ApplicationDialog from './ApplicationDialog';
import './tracker.css';

type ViewMode = 'table' | 'board';

export default function TrackerView() {
  const { data, deleteApplication } = useAppData();
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Application | null | 'new'>(null);
  const [deleting, setDeleting] = useState<Application | null>(null);

  const filtered = useMemo(() => {
    return data.applications.filter((app) => {
      if (statusFilter !== 'all' && app.status !== statusFilter) return false;
      if (search && !app.company.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [data.applications, statusFilter, search]);

  function handleExportCsv() {
    const csv = applicationsToCsv(filtered, data.cvs);
    const stamp = new Date().toISOString().slice(0, 10);
    downloadTextFile(`applications-${stamp}.csv`, csv, 'text/csv');
  }

  return (
    <div className="tracker-view">
      <Analytics applications={data.applications} />

      <div className="tracker-toolbar">
        <div className="tracker-toolbar-left">
          <div className="view-toggle">
            <button
              type="button"
              className={viewMode === 'table' ? 'active' : ''}
              onClick={() => setViewMode('table')}
            >
              <TableIcon size={14} />
              Table
            </button>
            <button
              type="button"
              className={viewMode === 'board' ? 'active' : ''}
              onClick={() => setViewMode('board')}
            >
              <LayoutGrid size={14} />
              Board
            </button>
          </div>
          <input
            type="search"
            placeholder="Filter by company"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Filter by company"
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filter by status">
            <option value="all">All statuses</option>
            {APPLICATION_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
        <div className="tracker-toolbar-left">
          <button type="button" className="btn btn-sm" onClick={handleExportCsv}>
            <Download size={14} />
            Export CSV
          </button>
          <button type="button" className="btn btn-sm btn-primary" onClick={() => setEditing('new')}>
            <Plus size={14} />
            Add application
          </button>
        </div>
      </div>

      {viewMode === 'table' ? (
        <ApplicationsTable
          applications={filtered}
          cvs={data.cvs}
          onEdit={(app) => setEditing(app)}
          onDelete={(app) => setDeleting(app)}
        />
      ) : (
        <BoardView applications={filtered} onSelect={(app) => setEditing(app)} />
      )}

      {editing && (
        <ApplicationDialog
          application={editing === 'new' ? undefined : editing}
          onClose={() => setEditing(null)}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Delete application"
          message={`Delete the application to ${deleting.company}? This cannot be undone.`}
          confirmLabel="Delete"
          danger
          onConfirm={() => {
            deleteApplication(deleting.id);
            setDeleting(null);
          }}
          onCancel={() => setDeleting(null)}
        />
      )}
    </div>
  );
}

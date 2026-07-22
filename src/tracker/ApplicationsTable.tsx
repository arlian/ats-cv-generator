import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, ExternalLink, FileText, Pencil, Trash2 } from 'lucide-react';
import type { Application, Cv } from '../types';
import { isFollowUpDue } from './followUp';

type SortKey = 'company' | 'role' | 'dateApplied' | 'status';

interface ApplicationsTableProps {
  applications: Application[];
  cvs: Cv[];
  onEdit: (application: Application) => void;
  onDelete: (application: Application) => void;
}

export default function ApplicationsTable({ applications, cvs, onEdit, onDelete }: ApplicationsTableProps) {
  const navigate = useNavigate();
  const [sortKey, setSortKey] = useState<SortKey>('dateApplied');
  const [sortDir, setSortDir] = useState<1 | -1>(-1);

  function toggleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((d) => (d === 1 ? -1 : 1));
    } else {
      setSortKey(key);
      setSortDir(1);
    }
  }

  const sorted = [...applications].sort((a, b) => {
    const av = a[sortKey] ?? '';
    const bv = b[sortKey] ?? '';
    return av.localeCompare(bv) * sortDir;
  });

  function cvLabel(app: Application): string {
    const cv = cvs.find((c) => c.id === app.cvId);
    if (!cv) return '-';
    const snapshot = cv.snapshots.find((s) => s.id === app.cvSnapshotId);
    return snapshot ? `${cv.name} (${snapshot.name})` : cv.name;
  }

  function viewCv(app: Application) {
    if (!app.cvId) return;
    if (app.cvSnapshotId) {
      navigate(`/builder/${app.cvId}/snapshot/${app.cvSnapshotId}`);
    } else {
      navigate(`/builder/${app.cvId}`);
    }
  }

  if (applications.length === 0) {
    return <p className="empty-state">No applications match the current filters.</p>;
  }

  return (
    <div className="applications-table-wrap">
      <table className="applications-table">
        <thead>
          <tr>
            <th className="sortable" onClick={() => toggleSort('company')}>
              Company
            </th>
            <th className="sortable" onClick={() => toggleSort('role')}>
              Role
            </th>
            <th className="sortable" onClick={() => toggleSort('dateApplied')}>
              Date applied
            </th>
            <th className="sortable" onClick={() => toggleSort('status')}>
              Status
            </th>
            <th>CV used</th>
            <th>Follow-up</th>
            <th>Job link</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((app) => (
            <tr key={app.id}>
              <td>{app.company}</td>
              <td>{app.role || '-'}</td>
              <td>{app.dateApplied || '-'}</td>
              <td>
                <span className={`badge status-${app.status}`}>{app.status}</span>
              </td>
              <td>
                {app.cvId ? (
                  <button type="button" className="btn btn-sm btn-ghost" onClick={() => viewCv(app)}>
                    <FileText size={13} />
                    {cvLabel(app)}
                  </button>
                ) : (
                  '-'
                )}
              </td>
              <td>
                {isFollowUpDue(app.notes.followUpDate) ? (
                  <span className="follow-up-flag">
                    <AlertCircle size={13} />
                    Due {app.notes.followUpDate}
                  </span>
                ) : (
                  app.notes.followUpDate || '-'
                )}
              </td>
              <td>
                {app.jobLink ? (
                  <a href={app.jobLink} target="_blank" rel="noreferrer">
                    <ExternalLink size={13} />
                  </a>
                ) : (
                  '-'
                )}
              </td>
              <td>
                <div className="row-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Edit ${app.company}`}
                    onClick={() => onEdit(app)}
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Delete ${app.company}`}
                    onClick={() => onDelete(app)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

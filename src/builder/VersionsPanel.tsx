import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, RotateCcw, Trash2 } from 'lucide-react';
import type { Cv } from '../types';
import { useAppData } from '../store/AppDataContext';
import ConfirmDialog from '../components/ConfirmDialog';

interface VersionsPanelProps {
  cv: Cv;
  onClose: () => void;
}

export default function VersionsPanel({ cv, onClose }: VersionsPanelProps) {
  const { updateCvData, deleteSnapshot } = useAppData();
  const navigate = useNavigate();
  const [restoreTarget, setRestoreTarget] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  return (
    <div className="panel" style={{ marginBottom: 16 }}>
      <div className="panel-header">
        <h3>Saved versions</h3>
        <button type="button" className="btn btn-sm btn-ghost" onClick={onClose}>
          Close
        </button>
      </div>
      <div className="panel-body">
        {cv.snapshots.length === 0 && <p className="empty-state">No snapshots yet. Use "Snapshot version" to save one.</p>}
        {cv.snapshots.map((snapshot) => (
          <div
            key={snapshot.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 0',
              borderBottom: '1px solid var(--color-border)',
              gap: 8,
            }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: 13.5 }}>{snapshot.name}</div>
              <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                {new Date(snapshot.createdAt).toLocaleString()}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              <button
                type="button"
                className="icon-btn"
                title="View read-only"
                aria-label={`View ${snapshot.name}`}
                onClick={() => navigate(`/builder/${cv.id}/snapshot/${snapshot.id}`)}
              >
                <Eye size={15} />
              </button>
              <button
                type="button"
                className="icon-btn"
                title="Restore this version into the live CV"
                aria-label={`Restore ${snapshot.name}`}
                onClick={() => setRestoreTarget(snapshot.id)}
              >
                <RotateCcw size={15} />
              </button>
              <button
                type="button"
                className="icon-btn"
                title="Delete snapshot"
                aria-label={`Delete ${snapshot.name}`}
                onClick={() => setDeleteTarget(snapshot.id)}
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {restoreTarget && (
        <ConfirmDialog
          title="Restore version"
          message="This replaces the current live CV content with this saved version. Continue?"
          confirmLabel="Restore"
          onConfirm={() => {
            const snapshot = cv.snapshots.find((s) => s.id === restoreTarget);
            if (snapshot) updateCvData(cv.id, snapshot.data);
            setRestoreTarget(null);
          }}
          onCancel={() => setRestoreTarget(null)}
        />
      )}

      {deleteTarget && (
        <ConfirmDialog
          title="Delete snapshot"
          message="This snapshot will be removed. Any application referencing it will keep its record but lose the attached CV link."
          confirmLabel="Delete"
          danger
          onConfirm={() => {
            deleteSnapshot(cv.id, deleteTarget);
            setDeleteTarget(null);
          }}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}

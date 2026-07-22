import { useState } from 'react';
import { X } from 'lucide-react';
import { useAppData } from '../store/AppDataContext';

interface AttachSnapshotDialogProps {
  cvId: string;
  onDone: () => void;
  onCancel: () => void;
}

export default function AttachSnapshotDialog({ cvId, onDone, onCancel }: AttachSnapshotDialogProps) {
  const { data, addSnapshot, updateApplication } = useAppData();
  const [snapshotName, setSnapshotName] = useState(() => `v${1} - ${new Date().toLocaleDateString()}`);
  const [applicationId, setApplicationId] = useState<string>('');

  const applications = data.applications;

  function submit() {
    const trimmedName = snapshotName.trim();
    if (!trimmedName) return;
    const snapshotId = addSnapshot(cvId, trimmedName);
    if (applicationId) {
      updateApplication(applicationId, { cvId, cvSnapshotId: snapshotId });
    }
    onDone();
  }

  return (
    <div className="modal-overlay" role="presentation" onClick={onCancel}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="attach-dialog-title" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="attach-dialog-title">Snapshot and attach</h2>
          <button type="button" className="icon-btn" onClick={onCancel} aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <div className="modal-body">
          <div className="field">
            <label htmlFor="snapshot-name">Snapshot name</label>
            <input
              id="snapshot-name"
              value={snapshotName}
              onChange={(e) => setSnapshotName(e.target.value)}
              autoFocus
            />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="attach-application">Attach to application (optional)</label>
            <select
              id="attach-application"
              value={applicationId}
              onChange={(e) => setApplicationId(e.target.value)}
            >
              <option value="">Just create the snapshot</option>
              {applications.map((app) => (
                <option key={app.id} value={app.id}>
                  {app.company} - {app.role || 'Untitled role'}
                </option>
              ))}
            </select>
            {applications.length === 0 && (
              <p style={{ fontSize: 12.5, color: 'var(--color-text-muted)', marginTop: 6 }}>
                No applications yet. Add one in the Tracker to attach this snapshot to it.
              </p>
            )}
          </div>
        </div>
        <div className="modal-footer">
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary" onClick={submit} disabled={!snapshotName.trim()}>
            Save snapshot
          </button>
        </div>
      </div>
    </div>
  );
}

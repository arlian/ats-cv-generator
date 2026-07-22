import { useState } from 'react';
import { X } from 'lucide-react';
import { APPLICATION_STATUSES } from '../types';
import type { Application, ApplicationStatus } from '../types';
import { useAppData } from '../store/AppDataContext';
import { makeId } from '../lib/id';

interface ApplicationDialogProps {
  application?: Application;
  onClose: () => void;
}

export default function ApplicationDialog({ application, onClose }: ApplicationDialogProps) {
  const { data, addApplication, updateApplication } = useAppData();
  const isEdit = Boolean(application);

  const [company, setCompany] = useState(application?.company ?? '');
  const [role, setRole] = useState(application?.role ?? '');
  const [dateApplied, setDateApplied] = useState(application?.dateApplied ?? '');
  const [jobLink, setJobLink] = useState(application?.jobLink ?? '');
  const [status, setStatus] = useState<ApplicationStatus>(application?.status ?? 'Wishlist');
  const [cvId, setCvId] = useState(application?.cvId ?? '');
  const [cvSnapshotId, setCvSnapshotId] = useState(application?.cvSnapshotId ?? '');
  const [recruiter, setRecruiter] = useState(application?.notes.recruiter ?? '');
  const [nextStep, setNextStep] = useState(application?.notes.nextStep ?? '');
  const [followUpDate, setFollowUpDate] = useState(application?.notes.followUpDate ?? '');
  const [general, setGeneral] = useState(application?.notes.general ?? '');

  const selectedCv = data.cvs.find((c) => c.id === cvId);

  function submit() {
    if (!company.trim()) return;
    const now = new Date().toISOString();
    const notes = { recruiter, nextStep, followUpDate, general };

    if (isEdit && application) {
      updateApplication(application.id, {
        company: company.trim(),
        role: role.trim(),
        dateApplied,
        jobLink: jobLink.trim(),
        status,
        cvId: cvId || null,
        cvSnapshotId: cvId ? cvSnapshotId || null : null,
        notes,
      });
    } else {
      addApplication({
        id: makeId(),
        company: company.trim(),
        role: role.trim(),
        dateApplied,
        jobLink: jobLink.trim(),
        status,
        cvId: cvId || null,
        cvSnapshotId: cvId ? cvSnapshotId || null : null,
        notes,
        createdAt: now,
        updatedAt: now,
      });
    }
    onClose();
  }

  return (
    <div className="modal-overlay" role="presentation" onClick={onClose}>
      <div
        className="modal"
        style={{ maxWidth: 560 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-dialog-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="application-dialog-title">{isEdit ? 'Edit application' : 'Add application'}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <div className="modal-body">
          <div className="field-row">
            <div className="field">
              <label htmlFor="app-company">Company</label>
              <input id="app-company" value={company} onChange={(e) => setCompany(e.target.value)} autoFocus />
            </div>
            <div className="field">
              <label htmlFor="app-role">Role</label>
              <input id="app-role" value={role} onChange={(e) => setRole(e.target.value)} />
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="app-date">Date applied</label>
              <input id="app-date" type="date" value={dateApplied} onChange={(e) => setDateApplied(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="app-status">Status</label>
              <select id="app-status" value={status} onChange={(e) => setStatus(e.target.value as ApplicationStatus)}>
                {APPLICATION_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="app-link">Job link</label>
            <input id="app-link" value={jobLink} onChange={(e) => setJobLink(e.target.value)} placeholder="https://" />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="app-cv">Attached CV</label>
              <select
                id="app-cv"
                value={cvId}
                onChange={(e) => {
                  setCvId(e.target.value);
                  setCvSnapshotId('');
                }}
              >
                <option value="">None</option>
                {data.cvs.map((cv) => (
                  <option key={cv.id} value={cv.id}>
                    {cv.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="app-snapshot">Snapshot version</label>
              <select
                id="app-snapshot"
                value={cvSnapshotId}
                onChange={(e) => setCvSnapshotId(e.target.value)}
                disabled={!selectedCv || selectedCv.snapshots.length === 0}
              >
                <option value="">
                  {selectedCv && selectedCv.snapshots.length === 0 ? 'No snapshots saved' : 'Select a snapshot'}
                </option>
                {selectedCv?.snapshots.map((snapshot) => (
                  <option key={snapshot.id} value={snapshot.id}>
                    {snapshot.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="app-recruiter">Recruiter</label>
              <input id="app-recruiter" value={recruiter} onChange={(e) => setRecruiter(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="app-followup">Follow-up date</label>
              <input
                id="app-followup"
                type="date"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="app-nextstep">Next step</label>
            <input id="app-nextstep" value={nextStep} onChange={(e) => setNextStep(e.target.value)} />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="app-notes">Notes</label>
            <textarea id="app-notes" rows={3} value={general} onChange={(e) => setGeneral(e.target.value)} />
          </div>
        </div>
        <div className="modal-footer">
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary" onClick={submit} disabled={!company.trim()}>
            {isEdit ? 'Save changes' : 'Add application'}
          </button>
        </div>
      </div>
    </div>
  );
}

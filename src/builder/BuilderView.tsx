import { useMemo, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { Camera, Download, FileDown, History, Plus, Printer, Trash2, Type } from 'lucide-react';
import { useAppData } from '../store/AppDataContext';
import { downloadTextFile } from '../store/storage';
import { cvToPlainText } from '../lib/exportCv';
import CvForm from './CvForm';
import CvPreview from './CvPreview';
import AtsPanel from './AtsPanel';
import VersionsPanel from './VersionsPanel';
import AttachSnapshotDialog from './AttachSnapshotDialog';
import PromptDialog from '../components/PromptDialog';
import ConfirmDialog from '../components/ConfirmDialog';
import './builder.css';

type Dialog = 'new-cv' | 'rename-cv' | 'attach' | 'delete-cv' | null;

export default function BuilderView() {
  const { cvId, snapshotId } = useParams();
  const navigate = useNavigate();
  const { data, addCv, renameCv, deleteCv, updateCvData } = useAppData();
  const [dialog, setDialog] = useState<Dialog>(null);
  const [showVersions, setShowVersions] = useState(false);
  const [font, setFont] = useState<'sans' | 'serif'>('sans');

  const cv = useMemo(() => data.cvs.find((c) => c.id === cvId), [data.cvs, cvId]);

  if (data.cvs.length === 0) {
    return (
      <div className="builder-view">
        <div className="empty-state" style={{ margin: 'auto', padding: 40 }}>
          <p style={{ marginBottom: 12 }}>You don't have any CVs yet.</p>
          <button type="button" className="btn btn-primary" onClick={() => setDialog('new-cv')}>
            <Plus size={15} />
            Create your first CV
          </button>
        </div>
        {dialog === 'new-cv' && (
          <PromptDialog
            title="Name your CV"
            label="CV name"
            initialValue="My CV"
            confirmLabel="Create"
            onConfirm={(name) => {
              const id = addCv(name);
              setDialog(null);
              navigate(`/builder/${id}`);
            }}
            onCancel={() => setDialog(null)}
          />
        )}
      </div>
    );
  }

  if (!cv) {
    return <Navigate to={`/builder/${data.cvs[0].id}`} replace />;
  }

  const snapshot = snapshotId ? cv.snapshots.find((s) => s.id === snapshotId) : undefined;
  const readOnly = Boolean(snapshotId);
  const activeData = readOnly ? snapshot?.data ?? cv.data : cv.data;

  if (snapshotId && !snapshot) {
    return <Navigate to={`/builder/${cv.id}`} replace />;
  }

  function handlePrint() {
    window.print();
  }

  function handleExportTxt() {
    const text = cvToPlainText(activeData, cv!.name);
    downloadTextFile(`${(cv!.name || 'cv').replace(/\s+/g, '-').toLowerCase()}.txt`, text, 'text/plain');
  }

  function useAsStartingPoint() {
    if (!snapshot) return;
    const name = `${cv!.name} copy`;
    const id = addCv(name, snapshot.data);
    navigate(`/builder/${id}`);
  }

  return (
    <div className="builder-view">
      <div className="cv-toolbar">
        <div className="cv-toolbar-left">
          <select
            aria-label="Select CV"
            value={cv.id}
            onChange={(e) => navigate(`/builder/${e.target.value}`)}
          >
            {data.cvs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <button type="button" className="btn btn-sm" onClick={() => setDialog('new-cv')}>
            <Plus size={14} />
            New CV
          </button>
          <button type="button" className="btn btn-sm" onClick={() => setDialog('rename-cv')}>
            Rename
          </button>
          <button type="button" className="btn btn-sm btn-ghost" onClick={() => setDialog('delete-cv')}>
            <Trash2 size={14} />
            Delete
          </button>
          <button type="button" className="btn btn-sm" onClick={() => setShowVersions((v) => !v)}>
            <History size={14} />
            Versions ({cv.snapshots.length})
          </button>
        </div>
        <div className="cv-toolbar-actions">
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setFont((f) => (f === 'sans' ? 'serif' : 'sans'))}
            title="Toggle preview font"
          >
            <Type size={14} />
            {font === 'sans' ? 'Arial' : 'Georgia'}
          </button>
          {!readOnly && (
            <button type="button" className="btn btn-sm" onClick={() => setDialog('attach')}>
              <Camera size={14} />
              Snapshot &amp; attach
            </button>
          )}
          <button type="button" className="btn btn-sm" onClick={handleExportTxt}>
            <FileDown size={14} />
            Export .txt
          </button>
          <button type="button" className="btn btn-sm btn-primary" onClick={handlePrint}>
            <Printer size={14} />
            Export PDF
          </button>
        </div>
      </div>

      {readOnly && snapshot && (
        <div className="scrim-banner">
          <span>
            Viewing snapshot &ldquo;{snapshot.name}&rdquo; from {cv.name} - read-only.
          </span>
          <button type="button" className="btn btn-sm btn-primary" onClick={useAsStartingPoint}>
            <Download size={14} />
            Use as starting point for new CV
          </button>
        </div>
      )}

      {showVersions && !readOnly && <VersionsPanel cv={cv} onClose={() => setShowVersions(false)} />}

      <div className="builder-panes">
        <div className="builder-form-pane">
          {readOnly ? (
            <ReadOnlyNotice />
          ) : (
            <CvForm data={cv.data} onChange={(next) => updateCvData(cv.id, next)} />
          )}
        </div>
        <div className="builder-preview-pane">
          <AtsPanel data={activeData} />
          <CvPreview data={activeData} font={font} />
        </div>
      </div>

      {dialog === 'new-cv' && (
        <PromptDialog
          title="Name your CV"
          label="CV name"
          initialValue="New CV"
          confirmLabel="Create"
          onConfirm={(name) => {
            const id = addCv(name);
            setDialog(null);
            navigate(`/builder/${id}`);
          }}
          onCancel={() => setDialog(null)}
        />
      )}

      {dialog === 'rename-cv' && (
        <PromptDialog
          title="Rename CV"
          label="CV name"
          initialValue={cv.name}
          confirmLabel="Save"
          onConfirm={(name) => {
            renameCv(cv.id, name);
            setDialog(null);
          }}
          onCancel={() => setDialog(null)}
        />
      )}

      {dialog === 'delete-cv' && (
        <ConfirmDialog
          title="Delete CV"
          message={`Delete "${cv.name}" and all of its saved versions? Applications referencing it will keep their record but lose the attached CV link.`}
          confirmLabel="Delete"
          danger
          onConfirm={() => {
            const remaining = data.cvs.filter((c) => c.id !== cv.id);
            deleteCv(cv.id);
            setDialog(null);
            navigate(remaining.length ? `/builder/${remaining[0].id}` : '/builder');
          }}
          onCancel={() => setDialog(null)}
        />
      )}

      {dialog === 'attach' && (
        <AttachSnapshotDialog cvId={cv.id} onDone={() => setDialog(null)} onCancel={() => setDialog(null)} />
      )}
    </div>
  );
}

function ReadOnlyNotice() {
  return (
    <div className="empty-state" style={{ marginTop: 40 }}>
      This is a saved snapshot. Switch to the live CV to make edits, or use it as a starting point for a new CV.
    </div>
  );
}

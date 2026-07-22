import { Plus, Trash2 } from 'lucide-react';
import type { CertificationEntry, ProjectEntry } from '../../types';
import { makeId } from '../../lib/id';
import { moveItem, removeAt, updateAt } from '../formHelpers';
import ReorderControls from '../ReorderControls';

interface ExtrasSectionProps {
  certifications: CertificationEntry[];
  projects: ProjectEntry[];
  onChangeCertifications: (certifications: CertificationEntry[]) => void;
  onChangeProjects: (projects: ProjectEntry[]) => void;
}

export default function ExtrasSection({
  certifications,
  projects,
  onChangeCertifications,
  onChangeProjects,
}: ExtrasSectionProps) {
  function updateCert(index: number, patch: Partial<CertificationEntry>) {
    onChangeCertifications(updateAt(certifications, index, patch));
  }

  function updateProject(index: number, patch: Partial<ProjectEntry>) {
    onChangeProjects(updateAt(projects, index, patch));
  }

  return (
    <>
      <div className="section-card">
        <div className="section-card-header">
          <h3>Certifications</h3>
        </div>
        <div className="section-card-body">
          {certifications.length === 0 && <p className="empty-state">No certifications added.</p>}
          {certifications.map((cert, index) => (
            <div className="entry-card" key={cert.id}>
              <ReorderControls
                canMoveUp={index > 0}
                canMoveDown={index < certifications.length - 1}
                onMoveUp={() => onChangeCertifications(moveItem(certifications, index, -1))}
                onMoveDown={() => onChangeCertifications(moveItem(certifications, index, 1))}
                onRemove={() => onChangeCertifications(removeAt(certifications, index))}
                removeLabel="Remove certification"
              />
              <div className="field-row">
                <div className="field">
                  <label>Name</label>
                  <input value={cert.name} onChange={(e) => updateCert(index, { name: e.target.value })} />
                </div>
                <div className="field">
                  <label>Issuer</label>
                  <input value={cert.issuer} onChange={(e) => updateCert(index, { issuer: e.target.value })} />
                </div>
                <div className="field">
                  <label>Date</label>
                  <input type="month" value={cert.date} onChange={(e) => updateCert(index, { date: e.target.value })} />
                </div>
              </div>
            </div>
          ))}
          <button
            type="button"
            className="btn btn-sm"
            onClick={() =>
              onChangeCertifications([
                ...certifications,
                { id: makeId(), name: '', issuer: '', date: '', url: '' },
              ])
            }
          >
            <Plus size={14} />
            Add certification
          </button>
        </div>
      </div>

      <div className="section-card">
        <div className="section-card-header">
          <h3>Projects</h3>
        </div>
        <div className="section-card-body">
          {projects.length === 0 && <p className="empty-state">No projects added.</p>}
          {projects.map((project, index) => (
            <div className="entry-card" key={project.id}>
              <ReorderControls
                canMoveUp={index > 0}
                canMoveDown={index < projects.length - 1}
                onMoveUp={() => onChangeProjects(moveItem(projects, index, -1))}
                onMoveDown={() => onChangeProjects(moveItem(projects, index, 1))}
                onRemove={() => onChangeProjects(removeAt(projects, index))}
                removeLabel="Remove project"
              />
              <div className="field">
                <label>Name</label>
                <input value={project.name} onChange={(e) => updateProject(index, { name: e.target.value })} />
              </div>
              <div className="field">
                <label>Description</label>
                <input
                  value={project.description}
                  onChange={(e) => updateProject(index, { description: e.target.value })}
                />
              </div>
              <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--color-text-muted)' }}>Bullets</label>
              {project.bullets.map((bullet, bulletIndex) => (
                <div className="bullet-row" key={bulletIndex}>
                  <input
                    aria-label={`Project bullet ${bulletIndex + 1}`}
                    value={bullet}
                    onChange={(e) =>
                      updateProject(index, {
                        bullets: project.bullets.map((b, bi) => (bi === bulletIndex ? e.target.value : b)),
                      })
                    }
                  />
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="Remove bullet"
                    onClick={() =>
                      updateProject(index, { bullets: project.bullets.filter((_, bi) => bi !== bulletIndex) })
                    }
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => updateProject(index, { bullets: [...project.bullets, ''] })}
              >
                <Plus size={14} />
                Add bullet
              </button>
            </div>
          ))}
          <button
            type="button"
            className="btn btn-sm"
            onClick={() =>
              onChangeProjects([
                ...projects,
                { id: makeId(), name: '', description: '', bullets: [], url: '' },
              ])
            }
          >
            <Plus size={14} />
            Add project
          </button>
        </div>
      </div>
    </>
  );
}

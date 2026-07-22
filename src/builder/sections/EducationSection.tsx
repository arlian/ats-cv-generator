import { Plus, Trash2 } from 'lucide-react';
import type { EducationEntry } from '../../types';
import { makeId } from '../../lib/id';
import { moveItem, removeAt, updateAt } from '../formHelpers';
import ReorderControls from '../ReorderControls';

interface EducationSectionProps {
  education: EducationEntry[];
  onChange: (education: EducationEntry[]) => void;
}

function newEducationEntry(): EducationEntry {
  return {
    id: makeId(),
    school: '',
    degree: '',
    field: '',
    location: '',
    startDate: '',
    endDate: '',
    details: [],
  };
}

export default function EducationSection({ education, onChange }: EducationSectionProps) {
  function updateEntry(index: number, patch: Partial<EducationEntry>) {
    onChange(updateAt(education, index, patch));
  }

  return (
    <div className="section-card">
      <div className="section-card-header">
        <h3>Education</h3>
      </div>
      <div className="section-card-body">
        {education.length === 0 && <p className="empty-state">No education entries yet.</p>}

        {education.map((entry, index) => (
          <div className="entry-card" key={entry.id}>
            <ReorderControls
              canMoveUp={index > 0}
              canMoveDown={index < education.length - 1}
              onMoveUp={() => onChange(moveItem(education, index, -1))}
              onMoveDown={() => onChange(moveItem(education, index, 1))}
              onRemove={() => onChange(removeAt(education, index))}
              removeLabel="Remove education entry"
            />
            <div className="field-row">
              <div className="field">
                <label>School</label>
                <input value={entry.school} onChange={(e) => updateEntry(index, { school: e.target.value })} />
              </div>
              <div className="field">
                <label>Degree</label>
                <input value={entry.degree} onChange={(e) => updateEntry(index, { degree: e.target.value })} />
              </div>
              <div className="field">
                <label>Field of study</label>
                <input value={entry.field} onChange={(e) => updateEntry(index, { field: e.target.value })} />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label>Location</label>
                <input value={entry.location} onChange={(e) => updateEntry(index, { location: e.target.value })} />
              </div>
              <div className="field">
                <label>Start date</label>
                <input
                  type="month"
                  value={entry.startDate}
                  onChange={(e) => updateEntry(index, { startDate: e.target.value })}
                />
              </div>
              <div className="field">
                <label>End date</label>
                <input
                  type="month"
                  value={entry.endDate}
                  onChange={(e) => updateEntry(index, { endDate: e.target.value })}
                />
              </div>
            </div>

            <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--color-text-muted)' }}>
              Details (optional)
            </label>
            {entry.details.map((detail, detailIndex) => (
              <div className="bullet-row" key={detailIndex}>
                <input
                  aria-label={`Detail ${detailIndex + 1}`}
                  placeholder="Honors, relevant coursework, activities"
                  value={detail}
                  onChange={(e) =>
                    updateEntry(index, {
                      details: entry.details.map((d, di) => (di === detailIndex ? e.target.value : d)),
                    })
                  }
                />
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Remove detail"
                  onClick={() =>
                    updateEntry(index, { details: entry.details.filter((_, di) => di !== detailIndex) })
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              onClick={() => updateEntry(index, { details: [...entry.details, ''] })}
            >
              <Plus size={14} />
              Add detail
            </button>
          </div>
        ))}

        <button type="button" className="btn btn-sm" onClick={() => onChange([...education, newEducationEntry()])}>
          <Plus size={14} />
          Add education
        </button>
      </div>
    </div>
  );
}

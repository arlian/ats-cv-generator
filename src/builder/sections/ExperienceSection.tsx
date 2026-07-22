import { Plus, Trash2 } from 'lucide-react';
import type { ExperienceEntry } from '../../types';
import { makeId } from '../../lib/id';
import { moveItem, removeAt, updateAt } from '../formHelpers';
import ReorderControls from '../ReorderControls';

interface ExperienceSectionProps {
  experience: ExperienceEntry[];
  onChange: (experience: ExperienceEntry[]) => void;
}

function newExperienceEntry(): ExperienceEntry {
  return {
    id: makeId(),
    role: '',
    company: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    bullets: [''],
  };
}

export default function ExperienceSection({ experience, onChange }: ExperienceSectionProps) {
  function updateEntry(index: number, patch: Partial<ExperienceEntry>) {
    onChange(updateAt(experience, index, patch));
  }

  return (
    <div className="section-card">
      <div className="section-card-header">
        <h3>Work experience</h3>
      </div>
      <div className="section-card-body">
        {experience.length === 0 && <p className="empty-state">No experience entries yet.</p>}

        {experience.map((entry, index) => (
          <div className="entry-card" key={entry.id}>
            <ReorderControls
              canMoveUp={index > 0}
              canMoveDown={index < experience.length - 1}
              onMoveUp={() => onChange(moveItem(experience, index, -1))}
              onMoveDown={() => onChange(moveItem(experience, index, 1))}
              onRemove={() => onChange(removeAt(experience, index))}
              removeLabel="Remove experience entry"
            />
            <div className="field-row">
              <div className="field">
                <label>Role</label>
                <input value={entry.role} onChange={(e) => updateEntry(index, { role: e.target.value })} />
              </div>
              <div className="field">
                <label>Company</label>
                <input value={entry.company} onChange={(e) => updateEntry(index, { company: e.target.value })} />
              </div>
              <div className="field">
                <label>Location</label>
                <input value={entry.location} onChange={(e) => updateEntry(index, { location: e.target.value })} />
              </div>
            </div>
            <div className="field-row">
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
                  disabled={entry.current}
                  onChange={(e) => updateEntry(index, { endDate: e.target.value })}
                />
              </div>
              <div className="field" style={{ justifyContent: 'flex-end' }}>
                <label className="checkbox-field">
                  <input
                    type="checkbox"
                    checked={entry.current}
                    onChange={(e) => updateEntry(index, { current: e.target.checked, endDate: '' })}
                  />
                  I currently work here
                </label>
              </div>
            </div>

            <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--color-text-muted)' }}>Bullets</label>
            {entry.bullets.map((bullet, bulletIndex) => (
              <div className="bullet-row" key={bulletIndex}>
                <input
                  aria-label={`Bullet ${bulletIndex + 1}`}
                  placeholder="Describe an accomplishment, ideally with a metric"
                  value={bullet}
                  onChange={(e) =>
                    updateEntry(index, { bullets: updateBulletText(entry.bullets, bulletIndex, e.target.value) })
                  }
                />
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Remove bullet"
                  onClick={() =>
                    updateEntry(index, { bullets: entry.bullets.filter((_, bi) => bi !== bulletIndex) })
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              onClick={() => updateEntry(index, { bullets: [...entry.bullets, ''] })}
            >
              <Plus size={14} />
              Add bullet
            </button>
          </div>
        ))}

        <button type="button" className="btn btn-sm" onClick={() => onChange([...experience, newExperienceEntry()])}>
          <Plus size={14} />
          Add experience
        </button>
      </div>
    </div>
  );
}

function updateBulletText(bullets: string[], index: number, value: string): string[] {
  return bullets.map((b, i) => (i === index ? value : b));
}

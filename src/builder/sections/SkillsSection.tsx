import { Plus } from 'lucide-react';
import type { SkillCategory } from '../../types';
import { makeId } from '../../lib/id';
import { moveItem, removeAt, updateAt } from '../formHelpers';
import ReorderControls from '../ReorderControls';

interface SkillsSectionProps {
  skills: SkillCategory[];
  onChange: (skills: SkillCategory[]) => void;
}

export default function SkillsSection({ skills, onChange }: SkillsSectionProps) {
  function updateCategory(index: number, patch: Partial<SkillCategory>) {
    onChange(updateAt(skills, index, patch));
  }

  return (
    <div className="section-card">
      <div className="section-card-header">
        <h3>Skills</h3>
      </div>
      <div className="section-card-body">
        {skills.length === 0 && <p className="empty-state">No skill categories yet.</p>}

        {skills.map((category, index) => (
          <div className="entry-card" key={category.id}>
            <ReorderControls
              canMoveUp={index > 0}
              canMoveDown={index < skills.length - 1}
              onMoveUp={() => onChange(moveItem(skills, index, -1))}
              onMoveDown={() => onChange(moveItem(skills, index, 1))}
              onRemove={() => onChange(removeAt(skills, index))}
              removeLabel="Remove skill category"
            />
            <div className="field">
              <label>Category name</label>
              <input
                placeholder="e.g. Languages, Tools, Analytics"
                value={category.name}
                onChange={(e) => updateCategory(index, { name: e.target.value })}
              />
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label>Skills (comma-separated)</label>
              <input
                placeholder="e.g. SQL, Python, Tableau"
                value={category.skills.join(', ')}
                onChange={(e) =>
                  updateCategory(index, {
                    skills: e.target.value.split(',').map((s) => s.trim()),
                  })
                }
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          className="btn btn-sm"
          onClick={() => onChange([...skills, { id: makeId(), name: '', skills: [] }])}
        >
          <Plus size={14} />
          Add category
        </button>
      </div>
    </div>
  );
}

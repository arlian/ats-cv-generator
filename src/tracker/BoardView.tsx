import { AlertCircle } from 'lucide-react';
import { APPLICATION_STATUSES } from '../types';
import type { Application } from '../types';
import { isFollowUpDue } from './followUp';

interface BoardViewProps {
  applications: Application[];
  onSelect: (application: Application) => void;
}

export default function BoardView({ applications, onSelect }: BoardViewProps) {
  return (
    <div className="board-view">
      {APPLICATION_STATUSES.map((status) => {
        const items = applications.filter((app) => app.status === status);
        return (
          <div className="board-column" key={status}>
            <div className="board-column-header">
              <span>{status}</span>
              <span className="badge badge-neutral">{items.length}</span>
            </div>
            <div className="board-column-body">
              {items.length === 0 && <p className="empty-state">No applications</p>}
              {items.map((app) => (
                <div
                  className="board-card"
                  key={app.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelect(app)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') onSelect(app);
                  }}
                >
                  <div className="board-card-title">{app.company}</div>
                  <div className="board-card-sub">{app.role || 'Role not set'}</div>
                  <div className="board-card-footer">
                    <span className="board-card-sub">{app.dateApplied || 'No date'}</span>
                    {isFollowUpDue(app.notes.followUpDate) && (
                      <span className="follow-up-flag">
                        <AlertCircle size={12} />
                        Due
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

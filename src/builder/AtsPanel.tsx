import { useState } from 'react';
import { ChevronDown, ChevronUp, CircleCheck, CircleAlert, CircleX } from 'lucide-react';
import type { CvData } from '../types';
import { analyzeCv } from '../lib/atsCheck';

interface AtsPanelProps {
  data: CvData;
}

function scoreClass(score: number): string {
  if (score >= 85) return 'score-good';
  if (score >= 60) return 'score-mid';
  return 'score-low';
}

function scoreLabel(score: number): string {
  if (score >= 85) return 'Strong ATS compatibility';
  if (score >= 60) return 'Needs a few fixes';
  return 'Needs attention';
}

export default function AtsPanel({ data }: AtsPanelProps) {
  const [expanded, setExpanded] = useState(true);
  const report = analyzeCv(data);
  const actionable = report.issues.filter((issue) => issue.severity !== 'pass');

  return (
    <div className="panel ats-panel">
      <button
        type="button"
        className="ats-summary"
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
        style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer' }}
      >
        <span className={`ats-score ${scoreClass(report.score)}`}>{report.score}</span>
        <span className="ats-summary-text">
          <span className="ats-title">{scoreLabel(report.score)}</span>
          <span className="ats-subtitle">
            {actionable.length === 0
              ? 'No issues found'
              : `${actionable.length} ${actionable.length === 1 ? 'fix' : 'fixes'} suggested`}
          </span>
        </span>
        {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>

      {expanded && (
        <div className="ats-issue-list">
          {report.issues.map((issue) => (
            <div className={`ats-issue severity-${issue.severity}`} key={issue.id}>
              {issue.severity === 'pass' && <CircleCheck size={16} />}
              {issue.severity === 'warning' && <CircleAlert size={16} />}
              {issue.severity === 'error' && <CircleX size={16} />}
              <span>
                <span className="ats-issue-message">{issue.message}</span>
                {issue.fix && <span className="ats-issue-fix">{issue.fix}</span>}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

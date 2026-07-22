interface SummarySectionProps {
  summary: string;
  onChange: (summary: string) => void;
}

export default function SummarySection({ summary, onChange }: SummarySectionProps) {
  const wordCount = summary.trim() ? summary.trim().split(/\s+/).length : 0;

  return (
    <div className="section-card">
      <div className="section-card-header">
        <h3>Professional summary</h3>
        <span className="badge badge-neutral">{wordCount} words</span>
      </div>
      <div className="section-card-body">
        <div className="field" style={{ marginBottom: 0 }}>
          <label htmlFor="summary-text">Summary</label>
          <textarea
            id="summary-text"
            rows={4}
            placeholder="A 2-4 sentence overview of your experience, strengths, and the roles you're targeting."
            value={summary}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

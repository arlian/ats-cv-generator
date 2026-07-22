import type { Application } from '../types';
import { computeAnalytics } from './stats';

export default function Analytics({ applications }: { applications: Application[] }) {
  const stats = computeAnalytics(applications);

  return (
    <div className="analytics-row">
      <div className="stat-tile">
        <div className="stat-value">{stats.total}</div>
        <div className="stat-label">Total applications</div>
      </div>
      <div className="stat-tile">
        <div className="stat-value">{stats.totalApplied}</div>
        <div className="stat-label">Applied or further</div>
      </div>
      <div className="stat-tile">
        <div className="stat-value">{stats.responseRate}%</div>
        <div className="stat-label">Response rate</div>
      </div>
      <div className="stat-tile">
        <div className="stat-value">{stats.interviewRate}%</div>
        <div className="stat-label">Interview rate</div>
      </div>
      <div className="stat-tile">
        <div className="stat-value">{stats.byStatus.Offer}</div>
        <div className="stat-label">Offers</div>
      </div>
    </div>
  );
}

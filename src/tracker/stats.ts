import type { Application, ApplicationStatus } from '../types';

export interface TrackerAnalytics {
  total: number;
  totalApplied: number;
  responseRate: number;
  interviewRate: number;
  byStatus: Record<ApplicationStatus, number>;
}

export function computeAnalytics(applications: Application[]): TrackerAnalytics {
  const byStatus: Record<ApplicationStatus, number> = {
    Wishlist: 0,
    Applied: 0,
    Interviewing: 0,
    Offer: 0,
    Rejected: 0,
  };

  for (const app of applications) {
    byStatus[app.status] += 1;
  }

  const totalApplied = applications.length - byStatus.Wishlist;
  const responded = byStatus.Interviewing + byStatus.Offer + byStatus.Rejected;
  const interviewed = byStatus.Interviewing + byStatus.Offer;

  return {
    total: applications.length,
    totalApplied,
    responseRate: totalApplied > 0 ? Math.round((responded / totalApplied) * 100) : 0,
    interviewRate: totalApplied > 0 ? Math.round((interviewed / totalApplied) * 100) : 0,
    byStatus,
  };
}

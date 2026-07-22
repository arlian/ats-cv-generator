import type { Application, Cv } from '../types';

function csvEscape(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function applicationsToCsv(applications: Application[], cvs: Cv[]): string {
  const header = [
    'Company',
    'Role',
    'Date applied',
    'Status',
    'Job link',
    'CV',
    'CV snapshot',
    'Recruiter',
    'Next step',
    'Follow-up date',
    'Notes',
  ];

  const rows = applications.map((app) => {
    const cv = cvs.find((c) => c.id === app.cvId);
    const snapshot = cv?.snapshots.find((s) => s.id === app.cvSnapshotId);
    return [
      app.company,
      app.role,
      app.dateApplied,
      app.status,
      app.jobLink,
      cv?.name ?? '',
      snapshot?.name ?? '',
      app.notes.recruiter,
      app.notes.nextStep,
      app.notes.followUpDate,
      app.notes.general,
    ].map(csvEscape);
  });

  return [header, ...rows].map((row) => row.join(',')).join('\n') + '\n';
}

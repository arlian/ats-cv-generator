export const APPLICATION_STATUSES = [
  'Wishlist',
  'Applied',
  'Interviewing',
  'Offer',
  'Rejected',
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export interface ApplicationNotes {
  recruiter: string;
  nextStep: string;
  followUpDate: string;
  general: string;
}

export interface Application {
  id: string;
  company: string;
  role: string;
  dateApplied: string;
  jobLink: string;
  status: ApplicationStatus;
  cvId: string | null;
  cvSnapshotId: string | null;
  notes: ApplicationNotes;
  createdAt: string;
  updatedAt: string;
}

export function emptyApplicationNotes(): ApplicationNotes {
  return {
    recruiter: '',
    nextStep: '',
    followUpDate: '',
    general: '',
  };
}

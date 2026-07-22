export function isFollowUpDue(followUpDate: string): boolean {
  if (!followUpDate) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(`${followUpDate}T00:00:00`);
  return due.getTime() <= today.getTime();
}

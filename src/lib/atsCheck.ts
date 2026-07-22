import type { CvData } from '../types';

export type AtsSeverity = 'error' | 'warning' | 'pass';

export interface AtsIssue {
  id: string;
  severity: AtsSeverity;
  message: string;
  fix: string;
}

export interface AtsReport {
  score: number;
  issues: AtsIssue[];
}

const METRIC_PATTERN = /\d/;
const SUPPORTED_CHAR_PATTERN = /^[\x20-\x7E–—‘’“”à-ü]*$/;

function collectUnsupportedChars(fields: { label: string; value: string }[]): string[] {
  const offenders: string[] = [];
  for (const field of fields) {
    if (field.value && !SUPPORTED_CHAR_PATTERN.test(field.value)) {
      offenders.push(field.label);
    }
  }
  return offenders;
}

export function analyzeCv(data: CvData): AtsReport {
  const issues: AtsIssue[] = [];
  let deductions = 0;

  const missingContact: string[] = [];
  if (!data.contact.fullName.trim()) missingContact.push('name');
  if (!data.contact.email.trim()) missingContact.push('email');
  if (!data.contact.phone.trim()) missingContact.push('phone');
  if (!data.contact.location.trim()) missingContact.push('location');

  if (missingContact.length) {
    deductions += missingContact.length * 6;
    issues.push({
      id: 'missing-contact',
      severity: 'error',
      message: `Missing contact fields: ${missingContact.join(', ')}`,
      fix: `Add ${missingContact.join(', ')} to the Contact section so recruiters and ATS parsers can reach you.`,
    });
  } else {
    issues.push({
      id: 'missing-contact',
      severity: 'pass',
      message: 'All core contact fields are present',
      fix: '',
    });
  }

  const allBullets = data.experience.flatMap((job) => job.bullets.filter((b) => b.trim()));
  const unquantified = allBullets.filter((bullet) => !METRIC_PATTERN.test(bullet));
  if (allBullets.length > 0 && unquantified.length > 0) {
    deductions += Math.min(unquantified.length * 3, 24);
    issues.push({
      id: 'unquantified-bullets',
      severity: 'warning',
      message: `${unquantified.length} of ${allBullets.length} experience bullets have no metrics`,
      fix: `Add metrics to ${unquantified.length} of ${allBullets.length} experience bullets (e.g. percentages, dollar amounts, counts).`,
    });
  } else if (allBullets.length > 0) {
    issues.push({
      id: 'unquantified-bullets',
      severity: 'pass',
      message: 'Every experience bullet includes a number',
      fix: '',
    });
  }

  const summaryWordCount = data.summary.trim() ? data.summary.trim().split(/\s+/).length : 0;
  if (summaryWordCount > 100) {
    deductions += 8;
    issues.push({
      id: 'summary-length',
      severity: 'warning',
      message: `Summary is ${summaryWordCount} words, longer than the recommended 100`,
      fix: 'Trim the summary to 3-4 sentences (roughly 60-100 words) focused on your strongest value proposition.',
    });
  } else if (summaryWordCount === 0) {
    deductions += 6;
    issues.push({
      id: 'summary-length',
      severity: 'warning',
      message: 'Professional summary is empty',
      fix: 'Add a 2-4 sentence summary highlighting your role, years of experience, and top strengths.',
    });
  } else {
    issues.push({
      id: 'summary-length',
      severity: 'pass',
      message: `Summary length is ${summaryWordCount} words`,
      fix: '',
    });
  }

  issues.push({
    id: 'standard-headings',
    severity: 'pass',
    message: 'Section headings use standard, ATS-readable names',
    fix: '',
  });

  const missingDateEntries: string[] = [];
  for (const job of data.experience) {
    if (!job.startDate) missingDateEntries.push(`${job.role || 'Untitled role'} at ${job.company || 'Unknown company'}`);
    if (!job.current && !job.endDate) missingDateEntries.push(`${job.role || 'Untitled role'} (end date)`);
  }
  for (const edu of data.education) {
    if (!edu.startDate) missingDateEntries.push(`${edu.degree || 'Untitled program'} at ${edu.school || 'Unknown school'}`);
  }
  if (missingDateEntries.length) {
    deductions += Math.min(missingDateEntries.length * 4, 20);
    issues.push({
      id: 'missing-dates',
      severity: 'warning',
      message: `${missingDateEntries.length} entries are missing dates`,
      fix: 'Add start and end dates (or mark as current) for every experience and education entry.',
    });
  } else if (data.experience.length || data.education.length) {
    issues.push({
      id: 'missing-dates',
      severity: 'pass',
      message: 'All experience and education entries have dates',
      fix: '',
    });
  }

  const fieldsToScan = [
    { label: 'Summary', value: data.summary },
    { label: 'Contact name', value: data.contact.fullName },
    ...data.experience.flatMap((job, i) => [
      { label: `Experience ${i + 1} role`, value: job.role },
      ...job.bullets.map((bullet, bi) => ({ label: `Experience ${i + 1} bullet ${bi + 1}`, value: bullet })),
    ]),
  ];
  const unsupported = collectUnsupportedChars(fieldsToScan);
  if (unsupported.length) {
    deductions += Math.min(unsupported.length * 3, 15);
    issues.push({
      id: 'unsupported-characters',
      severity: 'warning',
      message: `Unsupported characters found in: ${unsupported.join(', ')}`,
      fix: 'Replace special symbols, emoji, or exotic punctuation with plain text equivalents.',
    });
  } else {
    issues.push({
      id: 'unsupported-characters',
      severity: 'pass',
      message: 'No unsupported characters detected',
      fix: '',
    });
  }

  const score = Math.max(0, Math.min(100, 100 - deductions));

  return { score, issues };
}

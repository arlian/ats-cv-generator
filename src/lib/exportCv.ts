import type { CvData } from '../types';

function formatDateRange(start: string, end: string, current: boolean): string {
  const from = start || 'Unknown';
  const to = current ? 'Present' : end || 'Unknown';
  return `${from} - ${to}`;
}

export function cvToPlainText(data: CvData, cvName: string): string {
  const lines: string[] = [];
  const { contact } = data;

  lines.push(contact.fullName || cvName);
  if (contact.title) lines.push(contact.title);
  const contactLine = [contact.email, contact.phone, contact.location].filter(Boolean).join(' | ');
  if (contactLine) lines.push(contactLine);
  if (contact.links.length) {
    lines.push(contact.links.map((link) => `${link.label}: ${link.url}`).join(' | '));
  }
  lines.push('');

  if (data.summary) {
    lines.push('PROFESSIONAL SUMMARY');
    lines.push(data.summary);
    lines.push('');
  }

  if (data.experience.length) {
    lines.push('WORK EXPERIENCE');
    for (const job of data.experience) {
      lines.push(`${job.role}, ${job.company}`);
      const meta = [formatDateRange(job.startDate, job.endDate, job.current), job.location]
        .filter(Boolean)
        .join(' | ');
      if (meta) lines.push(meta);
      for (const bullet of job.bullets) {
        if (bullet) lines.push(`- ${bullet}`);
      }
      lines.push('');
    }
  }

  if (data.education.length) {
    lines.push('EDUCATION');
    for (const edu of data.education) {
      const degreeLine = [edu.degree, edu.field].filter(Boolean).join(', ');
      lines.push([degreeLine, edu.school].filter(Boolean).join(' - '));
      const meta = [formatDateRange(edu.startDate, edu.endDate, false), edu.location]
        .filter(Boolean)
        .join(' | ');
      if (meta) lines.push(meta);
      for (const detail of edu.details) {
        if (detail) lines.push(`- ${detail}`);
      }
      lines.push('');
    }
  }

  if (data.skills.length) {
    lines.push('SKILLS');
    for (const category of data.skills) {
      if (category.skills.length) {
        lines.push(`${category.name}: ${category.skills.join(', ')}`);
      }
    }
    lines.push('');
  }

  if (data.certifications.length) {
    lines.push('CERTIFICATIONS');
    for (const cert of data.certifications) {
      lines.push([cert.name, cert.issuer, cert.date].filter(Boolean).join(' | '));
    }
    lines.push('');
  }

  if (data.projects.length) {
    lines.push('PROJECTS');
    for (const project of data.projects) {
      lines.push(project.name);
      if (project.description) lines.push(project.description);
      for (const bullet of project.bullets) {
        if (bullet) lines.push(`- ${bullet}`);
      }
      lines.push('');
    }
  }

  return lines.join('\n').trim() + '\n';
}

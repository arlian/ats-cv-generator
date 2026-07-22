import type { CvData } from '../types';
import { formatDateRange, formatMonth } from './dateFormat';

interface CvPreviewProps {
  data: CvData;
  font: 'sans' | 'serif';
}

export default function CvPreview({ data, font }: CvPreviewProps) {
  const { contact } = data;
  const contactLine = [contact.email, contact.phone, contact.location].filter(Boolean).join('  |  ');
  const linksLine = contact.links
    .filter((link) => link.label || link.url)
    .map((link) => (link.label ? `${link.label}: ${link.url}` : link.url))
    .join('  |  ');

  return (
    <div id="cv-print-root" className={`cv-page font-${font}`}>
      <header className="cv-header">
        <div className="cv-name">{contact.fullName || 'Your name'}</div>
        {contact.title && <div className="cv-title">{contact.title}</div>}
        {contactLine && <div className="cv-contact-line">{contactLine}</div>}
        {linksLine && <div className="cv-contact-line">{linksLine}</div>}
      </header>

      {data.summary && (
        <section className="cv-section">
          <h2 className="cv-section-heading">Professional Summary</h2>
          <p className="cv-summary-text">{data.summary}</p>
        </section>
      )}

      {data.experience.length > 0 && (
        <section className="cv-section">
          <h2 className="cv-section-heading">Work Experience</h2>
          {data.experience.map((job) => (
            <div className="cv-entry" key={job.id}>
              <div className="cv-entry-row">
                <span className="cv-entry-title">
                  {job.role || 'Role'}
                  {job.company ? `, ${job.company}` : ''}
                </span>
                <span className="cv-entry-dates">{formatDateRange(job.startDate, job.endDate, job.current)}</span>
              </div>
              {job.location && <div className="cv-entry-sub">{job.location}</div>}
              {job.bullets.filter(Boolean).length > 0 && (
                <ul className="cv-bullets">
                  {job.bullets.filter(Boolean).map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {data.education.length > 0 && (
        <section className="cv-section">
          <h2 className="cv-section-heading">Education</h2>
          {data.education.map((edu) => (
            <div className="cv-entry" key={edu.id}>
              <div className="cv-entry-row">
                <span className="cv-entry-title">
                  {[edu.degree, edu.field].filter(Boolean).join(', ') || 'Degree'}
                  {edu.school ? `, ${edu.school}` : ''}
                </span>
                <span className="cv-entry-dates">{formatDateRange(edu.startDate, edu.endDate, false) || formatMonth(edu.endDate)}</span>
              </div>
              {edu.location && <div className="cv-entry-sub">{edu.location}</div>}
              {edu.details.filter(Boolean).length > 0 && (
                <ul className="cv-bullets">
                  {edu.details.filter(Boolean).map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {data.skills.length > 0 && (
        <section className="cv-section">
          <h2 className="cv-section-heading">Skills</h2>
          {data.skills.map((category) => {
            const skillList = category.skills.filter(Boolean);
            if (!category.name && skillList.length === 0) return null;
            return (
              <div className="cv-skills-line" key={category.id}>
                {category.name && <strong>{category.name}: </strong>}
                {skillList.join(', ')}
              </div>
            );
          })}
        </section>
      )}

      {data.certifications.length > 0 && (
        <section className="cv-section">
          <h2 className="cv-section-heading">Certifications</h2>
          {data.certifications.map((cert) => (
            <div className="cv-entry-row" key={cert.id}>
              <span className="cv-entry-title">
                {cert.name}
                {cert.issuer ? `, ${cert.issuer}` : ''}
              </span>
              <span className="cv-entry-dates">{formatMonth(cert.date)}</span>
            </div>
          ))}
        </section>
      )}

      {data.projects.length > 0 && (
        <section className="cv-section">
          <h2 className="cv-section-heading">Projects</h2>
          {data.projects.map((project) => (
            <div className="cv-entry" key={project.id}>
              <div className="cv-entry-title">{project.name}</div>
              {project.description && <div className="cv-entry-sub">{project.description}</div>}
              {project.bullets.filter(Boolean).length > 0 && (
                <ul className="cv-bullets">
                  {project.bullets.filter(Boolean).map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

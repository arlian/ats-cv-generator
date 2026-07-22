import type { CvData } from '../types';
import ContactSection from './sections/ContactSection';
import SummarySection from './sections/SummarySection';
import ExperienceSection from './sections/ExperienceSection';
import EducationSection from './sections/EducationSection';
import SkillsSection from './sections/SkillsSection';
import ExtrasSection from './sections/ExtrasSection';

interface CvFormProps {
  data: CvData;
  onChange: (data: CvData) => void;
}

export default function CvForm({ data, onChange }: CvFormProps) {
  return (
    <div>
      <ContactSection contact={data.contact} onChange={(contact) => onChange({ ...data, contact })} />
      <SummarySection summary={data.summary} onChange={(summary) => onChange({ ...data, summary })} />
      <ExperienceSection
        experience={data.experience}
        onChange={(experience) => onChange({ ...data, experience })}
      />
      <EducationSection education={data.education} onChange={(education) => onChange({ ...data, education })} />
      <SkillsSection skills={data.skills} onChange={(skills) => onChange({ ...data, skills })} />
      <ExtrasSection
        certifications={data.certifications}
        projects={data.projects}
        onChangeCertifications={(certifications) => onChange({ ...data, certifications })}
        onChangeProjects={(projects) => onChange({ ...data, projects })}
      />
    </div>
  );
}

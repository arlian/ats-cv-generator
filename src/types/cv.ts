export interface LinkEntry {
  id: string;
  label: string;
  url: string;
}

export interface ContactInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  links: LinkEntry[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface EducationEntry {
  id: string;
  school: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  details: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
}

export interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  bullets: string[];
  url: string;
}

export interface CvData {
  contact: ContactInfo;
  summary: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: SkillCategory[];
  certifications: CertificationEntry[];
  projects: ProjectEntry[];
}

export interface CvSnapshot {
  id: string;
  name: string;
  createdAt: string;
  data: CvData;
}

export interface Cv {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  data: CvData;
  snapshots: CvSnapshot[];
}

export function emptyCvData(): CvData {
  return {
    contact: {
      fullName: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      links: [],
    },
    summary: '',
    experience: [],
    education: [],
    skills: [],
    certifications: [],
    projects: [],
  };
}

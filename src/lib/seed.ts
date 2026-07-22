import type { AppData, Cv, CvData, Application } from '../types';
import { makeId } from './id';

function sampleCvData(): CvData {
  return {
    contact: {
      fullName: 'Jordan Avery',
      title: 'Senior Product Analyst',
      email: 'jordan.avery@example.com',
      phone: '(555) 214-7890',
      location: 'Austin, TX',
      links: [
        { id: makeId(), label: 'LinkedIn', url: 'linkedin.com/in/jordanavery' },
        { id: makeId(), label: 'Portfolio', url: 'jordanavery.dev' },
      ],
    },
    summary:
      'Product analyst with 6 years of experience turning data into decisions for B2B SaaS teams. Led cross-functional initiatives that increased retention and streamlined reporting for stakeholders across product, sales, and finance.',
    experience: [
      {
        id: makeId(),
        role: 'Senior Product Analyst',
        company: 'Northwind Software',
        location: 'Austin, TX',
        startDate: '2022-03',
        endDate: '',
        current: true,
        bullets: [
          'Reduced monthly reporting time by 40% by building a self-serve analytics dashboard used by 12 department leads',
          'Partnered with engineering to launch a churn-prediction model that improved retention by 8% in two quarters',
          'Led quarterly business reviews with executive stakeholders, translating usage data into three product roadmap priorities',
        ],
      },
      {
        id: makeId(),
        role: 'Product Analyst',
        company: 'Fielder Logistics',
        location: 'Dallas, TX',
        startDate: '2019-06',
        endDate: '2022-02',
        current: false,
        bullets: [
          'Built pricing elasticity models that informed a 5% margin increase across three product lines',
          'Automated weekly KPI reporting, saving 6 hours per week previously spent on manual spreadsheet work',
          'Collaborated with sales leadership to redesign the deal-scoring rubric adopted company-wide',
        ],
      },
    ],
    education: [
      {
        id: makeId(),
        school: 'University of Texas at Austin',
        degree: 'B.B.A.',
        field: 'Business Analytics',
        location: 'Austin, TX',
        startDate: '2015-08',
        endDate: '2019-05',
        details: ['Graduated cum laude', 'Minor in Statistics'],
      },
    ],
    skills: [
      { id: makeId(), name: 'Analytics', skills: ['SQL', 'Python', 'Tableau', 'Looker'] },
      { id: makeId(), name: 'Product', skills: ['Roadmapping', 'A/B testing', 'User research'] },
      { id: makeId(), name: 'Tools', skills: ['Excel', 'Jira', 'Salesforce'] },
    ],
    certifications: [
      {
        id: makeId(),
        name: 'Certified Analytics Professional',
        issuer: 'INFORMS',
        date: '2021-09',
        url: '',
      },
    ],
    projects: [
      {
        id: makeId(),
        name: 'Retention Forecast Model',
        description: 'Internal tool for predicting account churn risk 90 days in advance.',
        bullets: [
          'Built with Python and scikit-learn, deployed as a scheduled batch job',
          'Adopted by customer success team to prioritize outreach, cutting churn by 8%',
        ],
        url: '',
      },
    ],
  };
}

export function createSeedAppData(): AppData {
  const cvId = makeId();
  const snapshotId = makeId();
  const now = new Date().toISOString();
  const data = sampleCvData();

  const cv: Cv = {
    id: cvId,
    name: 'General - Product Analyst',
    createdAt: now,
    updatedAt: now,
    data,
    snapshots: [
      {
        id: snapshotId,
        name: 'v1 - Northwind applications',
        createdAt: now,
        data,
      },
    ],
  };

  const applications: Application[] = [
    {
      id: makeId(),
      company: 'Beacon Analytics',
      role: 'Senior Product Analyst',
      dateApplied: '2026-07-01',
      jobLink: 'https://example.com/jobs/beacon-analytics-senior-product-analyst',
      status: 'Interviewing',
      cvId,
      cvSnapshotId: snapshotId,
      notes: {
        recruiter: 'Priya Nair',
        nextStep: 'Panel interview with data team',
        followUpDate: '2026-07-28',
        general: 'Recruiter said team is deciding between two finalists.',
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: makeId(),
      company: 'Harbor & Vine',
      role: 'Product Analyst II',
      dateApplied: '2026-06-18',
      jobLink: 'https://example.com/jobs/harbor-vine-product-analyst-ii',
      status: 'Applied',
      cvId,
      cvSnapshotId: snapshotId,
      notes: {
        recruiter: '',
        nextStep: 'Waiting to hear back',
        followUpDate: '2026-07-20',
        general: '',
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: makeId(),
      company: 'Cascade Robotics',
      role: 'Senior Analyst, Product Insights',
      dateApplied: '2026-06-02',
      jobLink: 'https://example.com/jobs/cascade-robotics-product-insights',
      status: 'Rejected',
      cvId,
      cvSnapshotId: snapshotId,
      notes: {
        recruiter: 'Dev Malhotra',
        nextStep: '',
        followUpDate: '',
        general: 'Passed after final round; team went with an internal candidate.',
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: makeId(),
      company: 'Fieldstone Health',
      role: 'Product Analyst',
      dateApplied: '',
      jobLink: 'https://example.com/jobs/fieldstone-health-product-analyst',
      status: 'Wishlist',
      cvId: null,
      cvSnapshotId: null,
      notes: {
        recruiter: '',
        nextStep: 'Tailor CV before applying',
        followUpDate: '',
        general: 'Mission-driven company, strong Glassdoor reviews.',
      },
      createdAt: now,
      updatedAt: now,
    },
  ];

  return { cvs: [cv], applications };
}

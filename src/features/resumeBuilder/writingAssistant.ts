import type { ExperienceLevel, ResumeData } from './types';

export interface WritingSuggestionGroup {
  label: string;
  items: string[];
}

export const ACTION_VERB_GROUPS: WritingSuggestionGroup[] = [
  {
    label: 'Leadership & Ownership',
    items: ['Directed', 'Spearheaded', 'Mentored', 'Orchestrated', 'Governed', 'Championed', 'Scaled', 'Coordinated'],
  },
  {
    label: 'Engineering & Build',
    items: ['Architected', 'Engineered', 'Automated', 'Deployed', 'Refactored', 'Integrated', 'Debugged', 'Shipped'],
  },
  {
    label: 'Growth & Results',
    items: ['Accelerated', 'Increased', 'Expanded', 'Converted', 'Generated', 'Reduced', 'Saved', 'Outperformed'],
  },
  {
    label: 'Analysis & Process',
    items: ['Evaluated', 'Modeled', 'Streamlined', 'Audited', 'Standardized', 'Forecasted', 'Synthesized', 'Resolved'],
  },
];

export const SUMMARY_STARTERS: Record<ExperienceLevel, string[]> = {
  student: [
    'Motivated [Degree] student specializing in [Field] with hands-on coursework and project experience in [Key Tools]. Seeking a [Target Role] opportunity to contribute analytical rigor and learn in a collaborative team.',
    'Final-year [Major] undergraduate experienced in [Project/Lab Focus] and [Core Skills]. Recognized for [Club/Academic Achievement] and eager to apply classroom knowledge to real-world deliverables.',
  ],
  fresher: [
    'Detail-oriented [Degree] graduate with practical foundation in [Skill 1], [Skill 2], and [Skill 3]. Completed [Capstone/Internship] focused on [Problem Solved], ready to deliver reliable work as an entry-level [Target Role].',
    'Recent graduate in [Field] combining academic strength ([Optional GPA/Honor]) with self-directed projects in [Domain]. Committed to clean documentation, steady execution, and rapid onboarding.',
  ],
  'entry-level': [
    'Early-career [Role Title] with [1–2] years of practical experience supporting [Core Function]. Demonstrated ability to [Key Task], improve [Metric/Workflow], and collaborate smoothly across teams.',
    'Adaptable [Profession] experienced in [Tool 1] and [Tool 2]. Focused on accuracy, customer/team responsiveness, and measurable day-to-day contributions.',
  ],
  'mid-level': [
    '[Role Title] with [X]+ years of experience designing, executing, and improving [Core Function] across [Industry]. Track record of [Measurable Achievement 1] and [Measurable Achievement 2] using [Key Tools/Methods].',
    'Results-focused [Profession] who partners with [Stakeholders] to deliver [Outcome]. Known for combining [Technical Skill] with clear communication to turn ambiguous requirements into shipped results.',
  ],
  senior: [
    'Senior [Role Title] with [X]+ years leading high-impact [Function/Platform] initiatives across [Regions/Scale]. Delivered [Quantified Result], mentored [Team Size] professionals, and strengthened operational standards.',
    'Experienced [Profession] specializing in [Specialty 1] and [Specialty 2]. Proven ability to balance immediate delivery with long-term scalability, cost discipline, and stakeholder alignment.',
  ],
  executive: [
    'Strategic [Title] with [X]+ years directing [Business Unit/P&L Scope] and cross-functional teams of [Size]. Led transformations driving [Revenue/Efficiency Result] while strengthening governance and talent retention.',
    'Executive leader recognized for translating board priorities into repeatable operating systems across [Markets]. Deep experience in [Domain 1], [Domain 2], and multi-quarter growth planning.',
  ],
  academic: [
    '[Title/Fellow] investigating [Research Topic 1] and [Research Topic 2] using [Methodology]. Published in [Venue Type], experienced in grant preparation, collaborative lab leadership, and university teaching.',
    'Scholar in [Discipline] focused on [Core Question]. Combines quantitative rigor, peer-reviewed dissemination, and mentorship of undergraduate and graduate students.',
  ],
  'career-change': [
    'Transitioning from [Previous Field] into [Target Role], bringing [X] years of transferable strengths in [Transferable Skill 1], [Skill 2], and stakeholder execution. Recently completed [Training/Project] to build practical readiness in [New Domain].',
    'Adaptable professional combining proven [Previous Industry] problem-solving with hands-on [New Certification/Project]. Focused on applying real-world business context to succeed in [Target Function].',
  ],
};

export const ROLE_KEYWORD_SETS: Array<{ role: string; keywords: string[] }> = [
  {
    role: 'Software Engineer',
    keywords: ['TypeScript', 'React', 'Node.js', 'REST APIs', 'SQL', 'Git', 'Docker', 'CI/CD', 'Unit Testing', 'System Design'],
  },
  {
    role: 'Data Analyst / BI',
    keywords: ['SQL', 'Python', 'Excel', 'Tableau', 'Power BI', 'Data Cleaning', 'KPI Reporting', 'Statistical Modeling', 'A/B Testing'],
  },
  {
    role: 'Digital Marketing',
    keywords: ['SEO', 'Content Strategy', 'Google Analytics', 'Paid Search', 'Conversion Optimization', 'Email Campaigns', 'Copywriting', 'CRM'],
  },
  {
    role: 'Product / Project Manager',
    keywords: ['Roadmapping', 'Agile / Scrum', 'Stakeholder Management', 'User Research', 'OKRs', 'Risk Mitigation', 'Cross-Functional Delivery'],
  },
  {
    role: 'Finance / Accounting',
    keywords: ['Financial Modeling', 'Reconciliation', 'Budgeting', 'Variance Analysis', 'GAAP / IFRS', 'Audit Readiness', 'Excel Pivot Tables', 'ERP'],
  },
  {
    role: 'Operations / HR',
    keywords: ['Process Improvement', 'Recruitment', 'Onboarding', 'SLA Compliance', 'Vendor Management', 'Policy Documentation', 'Workforce Planning'],
  },
];

export interface QualityCheckItem {
  id: string;
  label: string;
  passed: boolean;
  tip: string;
}

export function evaluateResumeQuality(data: ResumeData): QualityCheckItem[] {
  const fullNameOk = data.personal.fullName.trim().length >= 3;
  const contactOk = Boolean(data.personal.email.trim() && data.personal.phone.trim());
  const summaryText =
    data.summary.activeMode === 'objective'
      ? data.summary.careerObjective.trim()
      : data.summary.professionalSummary.trim();
  const summaryWords = summaryText ? summaryText.split(/\s+/).length : 0;
  const summaryOk = summaryWords >= 20 && summaryWords <= 95;

  const hasExpOrProjects = data.experiences.length > 0 || data.projects.length > 0;
  const bulletsRaw = data.experiences
    .map((e) => `${e.responsibilities}\n${e.achievements}`)
    .join('\n');
  const hasMetrics = /\d+\s?(%|k\b|m\b|million|billion|\+|hours|days|users|clients|teams)/i.test(
    `${bulletsRaw} ${data.projects.map((p) => p.achievements).join(' ')}`
  );
  const educationOk = data.education.length > 0 && Boolean(data.education[0]?.degree.trim());
  const skillsOk = data.skills.length >= 4;
  const atsSafeTemplate = data.settings.template === 'ats' || data.settings.template === 'minimal' || data.settings.template === 'classic' || data.settings.template === 'professional';

  return [
    {
      id: 'name',
      label: 'Full name is present',
      passed: fullNameOk,
      tip: 'Add your full professional name as you want it displayed on top.',
    },
    {
      id: 'contact',
      label: 'Email and phone number included',
      passed: contactOk,
      tip: 'Include both a monitored email address and reachable phone number.',
    },
    {
      id: 'summary',
      label: 'Concise summary or objective (20–95 words)',
      passed: summaryOk,
      tip: summaryWords < 20 ? 'Write 2–4 crisp lines describing your role focus and strengths.' : 'Trim your summary slightly so recruiters can scan it in 5 seconds.',
    },
    {
      id: 'experience',
      label: 'Work experience or projects listed',
      passed: hasExpOrProjects,
      tip: 'Add at least one relevant role, internship, or hands-on project.',
    },
    {
      id: 'metrics',
      label: 'Includes measurable outcomes or numbers',
      passed: hasMetrics,
      tip: 'Where honest and accurate, add numbers (team size, time saved, volume, or % improvement).',
    },
    {
      id: 'education',
      label: 'Education record added',
      passed: educationOk,
      tip: 'Include your highest degree, institution, and graduation year.',
    },
    {
      id: 'skills',
      label: 'At least 4 relevant skills listed',
      passed: skillsOk,
      tip: 'List specific tools, methods, and languages relevant to target roles.',
    },
    {
      id: 'layout',
      label: 'High-parseability template selected',
      passed: atsSafeTemplate,
      tip: 'For strict online portals, consider ATS-Friendly, Minimal, Classic, or Professional.',
    },
  ];
}

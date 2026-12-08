export interface ToolCategory {
  slug: string;
  name: string;
  navLabel: string;
  description: string;
  longDescription: string;
  icon: string;
  seoTitle: string;
  seoDescription: string;
}

export const CATEGORIES: ToolCategory[] = [
  {
    slug: 'resume-builder-tools',
    name: 'Resume Builder Tools',
    navLabel: 'Resume Tools',
    description:
      'Build tailored resumes for general roles, fresh graduates, experienced professionals, and internships with live preview and PDF export.',
    longDescription:
      'Create clean, structured, recruiter-friendly resumes directly in your browser. Choose from multiple layouts tailored to your career stage, customize sections in real time, and export print-ready PDF documents with complete privacy.',
    icon: 'FileText',
    seoTitle: 'Free Online Resume Builder Tools | RajResumeBox',
    seoDescription:
      'Create job-ready resumes for freshers, interns, and experienced professionals with live preview, customizable templates, and instant PDF download on RajResumeBox.',
  },
  {
    slug: 'cv-maker-tools',
    name: 'CV Maker Tools',
    navLabel: 'CV Tools',
    description:
      'Compose detailed Curriculum Vitae documents and scholarly academic CVs with publications, teaching history, grants, and credentials.',
    longDescription:
      'Design comprehensive multi-section Curriculum Vitae documents suited for international roles, fellowships, faculty applications, and research positions without uploading private records to external servers.',
    icon: 'BookOpen',
    seoTitle: 'Free Online CV Maker & Academic CV Builder | RajResumeBox',
    seoDescription:
      'Build detailed professional CVs and academic curriculum vitae with publications, research experience, and clean export options using RajResumeBox CV Maker Tools.',
  },
  {
    slug: 'cover-letter-tools',
    name: 'Cover Letter Tools',
    navLabel: 'Cover Letter Tools',
    description:
      'Draft targeted cover letters, formal job application letters, and post-interview thank-you emails customized to each role.',
    longDescription:
      'Communicate clearly at every stage of your job search. Structure persuasive cover letters, formal employment applications, and thoughtful interview follow-up emails that reinforce your qualifications.',
    icon: 'Mail',
    seoTitle: 'Free Cover Letter & Application Letter Tools | RajResumeBox',
    seoDescription:
      'Generate tailored cover letters, formal job application letters, and interview thank-you emails in minutes with free browser-based writing tools on RajResumeBox.',
  },
  {
    slug: 'ats-optimization-tools',
    name: 'ATS & Resume Optimization',
    navLabel: 'ATS Tools',
    description:
      'Audit resume structure locally against job descriptions and craft sharp summaries, objectives, and role-relevant skill lists.',
    longDescription:
      'Improve clarity, structure, and keyword alignment before submitting applications. Check formatting locally in your browser and strengthen key resume sections with focused summaries and curated skills.',
    icon: 'ScanSearch',
    seoTitle: 'ATS Resume Checker & Resume Optimization Tools | RajResumeBox',
    seoDescription:
      'Check resume formatting and keyword alignment locally in your browser, and generate strong resume summaries, objectives, and skills lists with RajResumeBox.',
  },
  {
    slug: 'career-writing-tools',
    name: 'Career Writing Tools',
    navLabel: 'Career Tools',
    description:
      'Write polished professional biographies, category-specific career objectives, and high-clarity LinkedIn headlines.',
    longDescription:
      'Shape your professional narrative across resumes, LinkedIn profiles, speaker pages, and personal portfolios with structured writing tools built for clarity and authenticity.',
    icon: 'PenTool',
    seoTitle: 'Career Writing Tools — Bio, Objective & LinkedIn Headline | RajResumeBox',
    seoDescription:
      'Write compelling professional bios, career objectives, and LinkedIn headlines under 220 characters using free career writing tools on RajResumeBox.',
  },
  {
    slug: 'interview-preparation-tools',
    name: 'Interview Preparation Tools',
    navLabel: 'Interview Tools',
    description:
      'Prepare structured self-introduction scripts for interviews and generate editable professional reference letters.',
    longDescription:
      'Walk into interviews with a confident, well-paced personal pitch and equip mentors or managers with structured, editable reference letter drafts.',
    icon: 'MessageSquare',
    seoTitle: 'Interview Preparation & Reference Letter Tools | RajResumeBox',
    seoDescription:
      'Prepare personalized interview self-introduction scripts and editable professional reference letters for job and academic applications on RajResumeBox.',
  },
];

export function getCategoryBySlug(slug: string): ToolCategory | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export interface ToolCategory {
  slug: string;
  name: string;
  shortName: string;
  navLabel: string;
  description: string;
  longDescription: string;
  icon: string;
  gradient: string;
  glowColor: string;
  seoTitle: string;
  seoDescription: string;
}

export const CATEGORIES: ToolCategory[] = [
  {
    slug: 'resume-builder-tools',
    name: 'Resume Builder Tools',
    shortName: 'Resume Builder',
    navLabel: 'Resume Builder',
    description:
      'Build tailored resumes for general roles, freshers, interns, and experienced professionals with live preview and PDF export.',
    longDescription:
      'Create clean, structured, recruiter-friendly resumes directly in your browser. Choose layouts suited to your career stage, customize sections live, and export print-ready PDF documents with complete privacy.',
    icon: 'FileText',
    gradient: 'from-[#6D28D9] via-[#7C3AED] to-[#A78BFA]',
    glowColor: 'rgba(109, 40, 217, 0.35)',
    seoTitle: 'Free Online Resume Builder Tools | RajResumeBox',
    seoDescription:
      'Create job-ready resumes for freshers, interns, and experienced professionals with live preview, customizable templates, and instant PDF export on RajResumeBox.',
  },
  {
    slug: 'cv-maker-tools',
    name: 'CV Maker Tools',
    shortName: 'CV Maker',
    navLabel: 'CV Builder',
    description:
      'Compose detailed Curriculum Vitae documents and scholarly academic CVs with publications, teaching history, and credentials.',
    longDescription:
      'Design comprehensive multi-section Curriculum Vitae documents suited for international applications, fellowships, faculty roles, and research positions directly inside your browser.',
    icon: 'BookOpen',
    gradient: 'from-[#EC4899] via-[#DB2777] to-[#BE185D]',
    glowColor: 'rgba(219, 39, 119, 0.32)',
    seoTitle: 'Free Online CV Maker & Academic CV Builder | RajResumeBox',
    seoDescription:
      'Build detailed professional CVs and academic curriculum vitae with publications, research experience, and clean PDF export using RajResumeBox CV Maker Tools.',
  },
  {
    slug: 'resume-templates',
    name: 'Resume Templates',
    shortName: 'Templates',
    navLabel: 'Templates',
    description:
      'Preview and customize clean executive, classic editorial, modern split, and minimalist resume layouts in real time.',
    longDescription:
      'Explore flexible resume layout styles, adjust typography, spacing, and accent colors live, and download a formatted PDF that reflects your chosen visual hierarchy.',
    icon: 'Layers',
    gradient: 'from-[#7C3AED] via-[#6D28D9] to-[#4C1D95]',
    glowColor: 'rgba(124, 58, 237, 0.35)',
    seoTitle: 'Resume Templates & Live Layout Customizer | RajResumeBox',
    seoDescription:
      'Customize executive, classic, modern two-column, and minimalist resume templates with instant live preview and browser-local PDF export on RajResumeBox.',
  },
  {
    slug: 'cover-letter-tools',
    name: 'Cover Letter Tools',
    shortName: 'Cover Letters',
    navLabel: 'Cover Letter',
    description:
      'Generate, format, and polish targeted cover letters and formal job application letters tailored to each opening.',
    longDescription:
      'Structure persuasive cover letters, style existing drafts into clean business letterhead layouts, and prepare formal employment application letters with enclosure checklists.',
    icon: 'Mail',
    gradient: 'from-[#FB923C] via-[#F97316] to-[#EA580C]',
    glowColor: 'rgba(249, 115, 22, 0.35)',
    seoTitle: 'Free Cover Letter Generator & Formatter | RajResumeBox',
    seoDescription:
      'Generate tailored cover letters, format existing drafts with letterhead styling, and draft formal job application letters on RajResumeBox.',
  },
  {
    slug: 'resume-writing-tools',
    name: 'Resume Writing Tools',
    shortName: 'Resume Writing',
    navLabel: 'Writing Tools',
    description:
      'Write concise resume summaries, impact-driven experience bullets, and polished professional biographies for any role.',
    longDescription:
      'Turn raw career notes into crisp, recruiter-readable statements with focused writing tools for summaries, quantified achievement bullets, and professional biographies.',
    icon: 'PenTool',
    gradient: 'from-[#0EA5E9] via-[#2563EB] to-[#1D4ED8]',
    glowColor: 'rgba(37, 99, 235, 0.32)',
    seoTitle: 'Resume Writing Tools — Summary, Bullets & Bio | RajResumeBox',
    seoDescription:
      'Write sharp resume summaries, work experience bullet points, and professional biographies using free browser-based writing tools on RajResumeBox.',
  },
  {
    slug: 'resume-formatting-tools',
    name: 'Resume Formatting Tools',
    shortName: 'Formatting',
    navLabel: 'Formatting',
    description:
      'Structure your resume in chronological, functional, hybrid, or academic formats with clean section hierarchy and spacing.',
    longDescription:
      'Choose the right resume structure for your career path—whether showcasing steady growth, transferable skills, or scholarly credentials—with instant formatted previews.',
    icon: 'LayoutGrid',
    gradient: 'from-[#8B5CF6] via-[#6D28D9] to-[#5B21B6]',
    glowColor: 'rgba(139, 92, 246, 0.34)',
    seoTitle: 'Resume Format Generator — Chronological, Hybrid & More | RajResumeBox',
    seoDescription:
      'Generate clean chronological, functional, hybrid, and academic resume structures with live formatting preview and PDF export on RajResumeBox.',
  },
  {
    slug: 'resume-checker-analyzer',
    name: 'Resume Checker & Analyzer',
    shortName: 'Resume Checker',
    navLabel: 'Checker',
    description:
      'Audit resume structure, readability, length, weak phrasing, and bullet clarity locally inside your browser.',
    longDescription:
      'Review essential resume quality signals—from contact header completeness and word balance to action verbs and quantified achievements—with complete privacy.',
    icon: 'FileCheck2',
    gradient: 'from-[#10B981] via-[#059669] to-[#047857]',
    glowColor: 'rgba(5, 150, 105, 0.32)',
    seoTitle: 'Free Browser-Based Resume Checker & Analyzer | RajResumeBox',
    seoDescription:
      'Inspect resume readability, section completeness, weak phrasing, and quantified impact locally in your browser without server uploads.',
  },
  {
    slug: 'ats-optimization-tools',
    name: 'ATS Optimization Tools',
    shortName: 'ATS Tools',
    navLabel: 'ATS Tools',
    description:
      'Check formatting best practices and compare resume keywords against any job description locally with transparent checks.',
    longDescription:
      'Evaluate heading structure, plain-text parseability, and literal job-description keyword coverage before applying—with honest guidance and zero server uploads.',
    icon: 'ScanSearch',
    gradient: 'from-[#6366F1] via-[#4F46E5] to-[#4338CA]',
    glowColor: 'rgba(79, 70, 229, 0.34)',
    seoTitle: 'ATS Compatibility Checker & Keyword Optimizer | RajResumeBox',
    seoDescription:
      'Audit resume formatting risks and optimize keyword alignment against job descriptions locally in your browser with RajResumeBox.',
  },
  {
    slug: 'skills-experience-tools',
    name: 'Skills & Experience Tools',
    shortName: 'Skills Tools',
    navLabel: 'Skills Tools',
    description:
      'Discover role-specific skills, match your capabilities to job postings, and craft measurable work experience bullets.',
    longDescription:
      'Identify the most relevant technical, tool-based, and workplace skills for your target career track and translate daily duties into clear accomplishment bullets.',
    icon: 'Wrench',
    gradient: 'from-[#F59E0B] via-[#F97316] to-[#C2410C]',
    glowColor: 'rgba(245, 158, 11, 0.34)',
    seoTitle: 'Skills Generator & Experience Matching Tools | RajResumeBox',
    seoDescription:
      'Generate curated resume skills by profession and match your capabilities against job descriptions using free tools on RajResumeBox.',
  },
  {
    slug: 'career-objective-summary-tools',
    name: 'Career Objective & Summary Tools',
    shortName: 'Objectives',
    navLabel: 'Objectives',
    description:
      'Generate employer-focused resume objectives and industry-specific career goals for students, freshers, and switchers.',
    longDescription:
      'Craft concise, tailored top-of-page career objectives aligned to your target role, industry domain, and core strengths without generic filler.',
    icon: 'Target',
    gradient: 'from-[#E11D48] via-[#F43F5E] to-[#FB7185]',
    glowColor: 'rgba(225, 29, 72, 0.3)',
    seoTitle: 'Career Objective & Resume Objective Tools | RajResumeBox',
    seoDescription:
      'Create focused resume and career objective statements across 12+ industries for graduates, interns, and career switchers on RajResumeBox.',
  },
  {
    slug: 'job-application-tools',
    name: 'Job Application Tools',
    shortName: 'Job Tools',
    navLabel: 'Job Tools',
    description:
      'Prepare job application emails, post-interview thank-you messages, and formal recommendation or reference letters.',
    longDescription:
      'Streamline every email and correspondence step in your job search—from initial application outreach to follow-ups and endorsement letters.',
    icon: 'Briefcase',
    gradient: 'from-[#0284C7] via-[#0369A1] to-[#1E3A8A]',
    glowColor: 'rgba(2, 132, 199, 0.34)',
    seoTitle: 'Job Application Email & Letter Tools | RajResumeBox',
    seoDescription:
      'Draft professional job application emails, thank-you follow-ups, and editable reference letters with free tools on RajResumeBox.',
  },
  {
    slug: 'interview-preparation-tools',
    name: 'Interview Preparation Tools',
    shortName: 'Interview Prep',
    navLabel: 'Interview Prep',
    description:
      'Generate role-specific interview questions with STAR prompts and build timed Present–Past–Future self-introduction scripts.',
    longDescription:
      'Walk into phone screens, panel rounds, and technical interviews with structured practice questions, cue cards, and clear self-introduction scripts.',
    icon: 'MessageSquare',
    gradient: 'from-[#9333EA] via-[#7E22CE] to-[#6B21A8]',
    glowColor: 'rgba(147, 51, 234, 0.34)',
    seoTitle: 'Interview Question & Self-Introduction Tools | RajResumeBox',
    seoDescription:
      'Prepare tailored interview practice questions and timed self-introduction scripts using free browser tools on RajResumeBox.',
  },
  {
    slug: 'career-planning-tools',
    name: 'Career Planning Tools',
    shortName: 'Career Plan',
    navLabel: 'Career Tools',
    description:
      'Map structured career paths with skill milestones, role progression stages, and printable development roadmaps.',
    longDescription:
      'Plan your next promotion or industry transition with interactive milestone roadmaps covering target roles, skill priorities, and practical timelines.',
    icon: 'TrendingUp',
    gradient: 'from-[#22C55E] via-[#16A34A] to-[#15803D]',
    glowColor: 'rgba(22, 163, 74, 0.32)',
    seoTitle: 'Career Path Planner & Roadmap Tools | RajResumeBox',
    seoDescription:
      'Plan your next role transition with interactive career path roadmaps, skill milestones, and printable PDF guides on RajResumeBox.',
  },
  {
    slug: 'linkedin-profile-tools',
    name: 'LinkedIn & Professional Profile Tools',
    shortName: 'LinkedIn Tools',
    navLabel: 'LinkedIn',
    description:
      'Craft searchable LinkedIn headlines within the 220-character limit with live profile card previews and proven formulas.',
    longDescription:
      'Align your online professional identity with your resume using clear, keyword-aware headlines and profile positioning tools.',
    icon: 'Globe',
    gradient: 'from-[#0A66C2] via-[#2563EB] to-[#6D28D9]',
    glowColor: 'rgba(10, 102, 194, 0.34)',
    seoTitle: 'LinkedIn Headline & Profile Tools | RajResumeBox',
    seoDescription:
      'Create recruiter-friendly LinkedIn headlines under 220 characters with live profile previews using RajResumeBox.',
  },
  {
    slug: 'pdf-document-tools',
    name: 'PDF & Document Tools',
    shortName: 'PDF Tools',
    navLabel: 'PDF Tools',
    description:
      'Convert pasted resume or CV text into clean, selectable-text A4 or US Letter PDF documents directly in your browser.',
    longDescription:
      'Generate crisp, print-ready career PDFs with custom page size, margins, typography, and accent styling—without uploading personal files to any server.',
    icon: 'FileDown',
    gradient: 'from-[#F97316] via-[#EA580C] to-[#B91C1C]',
    glowColor: 'rgba(234, 88, 12, 0.34)',
    seoTitle: 'Resume PDF Formatter & Document Export Tools | RajResumeBox',
    seoDescription:
      'Turn resume or CV text into clean A4 or US Letter vector PDF documents locally inside your browser on RajResumeBox.',
  },
];

export function getCategoryBySlug(slug: string): ToolCategory | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export type GuideTopicGroup =
  | 'writing'
  | 'career-stage'
  | 'applications'
  | 'global';

export interface GuideArticle {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
}

export interface GuideTopic {
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  gradient: string;
  group: GuideTopicGroup;
  relatedToolSlugs: Array<{ label: string; to: string }>;
  /**
   * Only add genuinely published guide articles here.
   * An empty array honestly displays "0 Published Guides" with a clean empty state.
   */
  publishedGuides: GuideArticle[];
}

export const GUIDE_GROUPS: Array<{ id: 'all' | GuideTopicGroup; label: string }> = [
  { id: 'all', label: 'All Topics' },
  { id: 'writing', label: 'Writing & Formatting' },
  { id: 'career-stage', label: 'Career Stage' },
  { id: 'applications', label: 'Applications & Interviews' },
  { id: 'global', label: 'International & Country' },
];

export const GUIDE_TOPICS: GuideTopic[] = [
  {
    slug: 'resume-writing-guides',
    title: 'Resume Writing Guides',
    shortDescription:
      'Step-by-step guidance on writing clear summaries, measurable work experience bullets, and structured sections.',
    icon: 'FileText',
    gradient: 'from-[#6D28D9] via-[#7C3AED] to-[#A78BFA]',
    group: 'writing',
    relatedToolSlugs: [
      { label: 'International Resume Builder', to: '/resume-builder' },
      { label: 'Resume Summary Generator', to: '/tools/resume-summary-generator' },
      { label: 'Work Experience Generator', to: '/tools/work-experience-generator' },
    ],
    publishedGuides: [],
  },
  {
    slug: 'cv-writing-guides',
    title: 'CV Writing Guides',
    shortDescription:
      'Best practices for comprehensive curriculum vitae documents, academic appointments, publications, and research profiles.',
    icon: 'BookOpen',
    gradient: 'from-[#EC4899] via-[#DB2777] to-[#BE185D]',
    group: 'writing',
    relatedToolSlugs: [
      { label: 'CV Maker', to: '/tools/cv-maker' },
      { label: 'Academic CV Builder', to: '/tools/academic-cv-builder' },
      { label: 'Academic Resume Builder', to: '/tools/academic-resume-builder' },
    ],
    publishedGuides: [],
  },
  {
    slug: 'ats-resume-guides',
    title: 'ATS Resume Guides',
    shortDescription:
      'Practical tips on clean headings, readable layouts, standard fonts, and honest keyword alignment for applicant tracking systems.',
    icon: 'ScanSearch',
    gradient: 'from-[#0EA5E9] via-[#2563EB] to-[#1D4ED8]',
    group: 'writing',
    relatedToolSlugs: [
      { label: 'ATS Resume Checker', to: '/tools/ats-resume-checker' },
      { label: 'Resume Keyword Optimizer', to: '/tools/resume-keyword-optimizer' },
      { label: 'Resume Checker', to: '/tools/resume-checker' },
    ],
    publishedGuides: [],
  },
  {
    slug: 'cover-letter-guides',
    title: 'Cover Letter Guides',
    shortDescription:
      'How to open strongly, connect your achievements to the role, and format tailored cover letters for hiring teams.',
    icon: 'Mail',
    gradient: 'from-[#FB923C] via-[#F97316] to-[#EA580C]',
    group: 'applications',
    relatedToolSlugs: [
      { label: 'Cover Letter Generator', to: '/tools/cover-letter-generator' },
      { label: 'Cover Letter Formatter', to: '/tools/cover-letter-formatter' },
      { label: 'Job Application Letter', to: '/tools/job-application-letter-generator' },
    ],
    publishedGuides: [],
  },
  {
    slug: 'resume-formatting-guides',
    title: 'Resume Formatting Guides',
    shortDescription:
      'Guidance on choosing A4 vs. US Letter paper sizes, spacing, margins, section order, and clean PDF exports.',
    icon: 'Layers',
    gradient: 'from-[#7C3AED] via-[#6D28D9] to-[#4C1D95]',
    group: 'writing',
    relatedToolSlugs: [
      { label: 'Resume Template Customizer', to: '/tools/resume-template-customizer' },
      { label: 'Resume Format Generator', to: '/tools/resume-format-generator' },
      { label: 'Resume PDF Exporter', to: '/tools/resume-pdf-exporter' },
    ],
    publishedGuides: [],
  },
  {
    slug: 'fresher-career-guides',
    title: 'Fresher Career Guides',
    shortDescription:
      'Career starting advice for students, graduates, and campus applicants highlighting projects, coursework, and internships.',
    icon: 'GraduationCap',
    gradient: 'from-[#10B981] via-[#059669] to-[#047857]',
    group: 'career-stage',
    relatedToolSlugs: [
      { label: 'Fresher Resume Builder', to: '/tools/fresher-resume-builder' },
      { label: 'Student Resume Builder', to: '/tools/student-resume-builder' },
      { label: 'Internship Resume Builder', to: '/tools/internship-resume-builder' },
    ],
    publishedGuides: [],
  },
  {
    slug: 'experienced-professional-guides',
    title: 'Experienced Professional Guides',
    shortDescription:
      'Strategies for showcasing career progression, leadership impact, promotions, career transitions, and executive achievements.',
    icon: 'Briefcase',
    gradient: 'from-[#3B82F6] via-[#2563EB] to-[#1E40AF]',
    group: 'career-stage',
    relatedToolSlugs: [
      { label: 'Experienced Resume Builder', to: '/tools/experienced-resume-builder' },
      { label: 'Executive Resume Builder', to: '/tools/executive-resume-builder' },
      { label: 'Career Change Resume Builder', to: '/tools/career-change-resume-builder' },
    ],
    publishedGuides: [],
  },
  {
    slug: 'job-application-guides',
    title: 'Job Application Guides',
    shortDescription:
      'Organize outreach emails, application letters, follow-ups, reference requests, and tracking habits across applications.',
    icon: 'Send',
    gradient: 'from-[#F97316] via-[#EA580C] to-[#C2410C]',
    group: 'applications',
    relatedToolSlugs: [
      { label: 'Job Application Email', to: '/tools/job-application-email-generator' },
      { label: 'Thank You Email Generator', to: '/tools/thank-you-email-generator' },
      { label: 'Reference Letter Generator', to: '/tools/reference-letter-generator' },
    ],
    publishedGuides: [],
  },
  {
    slug: 'interview-preparation-guides',
    title: 'Interview Preparation Guides',
    shortDescription:
      'Prepare concise self-introductions, behavioral story structures, and thoughtful questions for recruiters and panels.',
    icon: 'Mic',
    gradient: 'from-[#9333EA] via-[#7C3AED] to-[#6D28D9]',
    group: 'applications',
    relatedToolSlugs: [
      { label: 'Interview Introduction', to: '/tools/interview-introduction-generator' },
      { label: 'Interview Question Generator', to: '/tools/interview-question-generator' },
      { label: 'Career Path Planner', to: '/tools/career-path-planner' },
    ],
    publishedGuides: [],
  },
  {
    slug: 'linkedin-profile-guides',
    title: 'LinkedIn Profile Guides',
    shortDescription:
      'Align your headline, About summary, featured projects, and keyword phrasing with your resume for stronger clarity.',
    icon: 'UserCheck',
    gradient: 'from-[#0284C7] via-[#0369A1] to-[#075985]',
    group: 'applications',
    relatedToolSlugs: [
      { label: 'LinkedIn Headline Generator', to: '/tools/linkedin-headline-generator' },
      { label: 'Professional Bio Generator', to: '/tools/professional-bio-generator' },
      { label: 'Resume Skills Generator', to: '/tools/resume-skills-generator' },
    ],
    publishedGuides: [],
  },
  {
    slug: 'international-career-guides',
    title: 'International Career Guides',
    shortDescription:
      'Plan cross-border job applications with clear terminology, international phone formats, and standard paper sizing.',
    icon: 'Globe',
    gradient: 'from-[#6366F1] via-[#4F46E5] to-[#4338CA]',
    group: 'global',
    relatedToolSlugs: [
      { label: 'International Resume Builder', to: '/resume-builder' },
      { label: 'Resume Builder Tools', to: '/resume-builder-tools' },
      { label: 'Professional Resume Builder', to: '/tools/professional-resume-builder' },
    ],
    publishedGuides: [],
  },
  {
    slug: 'country-specific-resume-guides',
    title: 'Country-Specific Resume Guides',
    shortDescription:
      'Compare common resume norms across India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and Japan.',
    icon: 'Compass',
    gradient: 'from-[#14B8A6] via-[#0D9488] to-[#0F766E]',
    group: 'global',
    relatedToolSlugs: [
      { label: 'International Resume Builder', to: '/resume-builder' },
      { label: 'CV Maker (Country Selector)', to: '/tools/cv-maker' },
      { label: 'Cover Letter Generator', to: '/tools/cover-letter-generator' },
    ],
    publishedGuides: [],
  },
];

export function getTotalPublishedGuides(): number {
  return GUIDE_TOPICS.reduce((sum, topic) => sum + topic.publishedGuides.length, 0);
}

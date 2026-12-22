export interface CountryConfig {
  slug: string;
  name: string;
  shortName: string;
  code: string;
  defaultPaper: 'A4' | 'US Letter';
  defaultDateFormat: string;
  defaultLanguage: string;
  supportedLanguages: string[];
  description: string;
  formattingNotes: string[];
  recommendedToolSlugs: string[];
  seoTitle: string;
  seoDescription: string;
}

export const COUNTRIES: CountryConfig[] = [
  {
    slug: 'india',
    name: 'India',
    shortName: 'India',
    code: 'IN',
    defaultPaper: 'A4',
    defaultDateFormat: 'DD/MM/YYYY',
    defaultLanguage: 'English',
    supportedLanguages: ['English', 'Hindi (label support)'],
    description:
      'Prepare resumes and CVs suited for campus placements, IT and corporate hiring, and academic roles in India using A4 layout defaults.',
    formattingNotes: [
      'A4 paper size is widely preferred for printed and emailed applications.',
      'Freshers commonly highlight degree, CGPA/percentage, internships, and academic projects near the top.',
      'Keep contact headers clear with city, phone number, email, and LinkedIn or GitHub links.',
    ],
    recommendedToolSlugs: ['fresher-resume-builder', 'resume-builder', 'ats-resume-checker', 'cv-maker', 'cover-letter-generator', 'interview-question-generator'],
    seoTitle: 'India Resume & CV Tools — A4 Formats & Fresher Builders | RajResumeBox',
    seoDescription:
      'Build A4 resumes, fresher placement CVs, cover letters, and interview guides tailored for job seekers in India using free browser-local tools on RajResumeBox.',
  },
  {
    slug: 'usa',
    name: 'United States',
    shortName: 'USA',
    code: 'US',
    defaultPaper: 'US Letter',
    defaultDateFormat: 'MM/DD/YYYY',
    defaultLanguage: 'English (US)',
    supportedLanguages: ['English (US)'],
    description:
      'Create concise, achievement-oriented US Letter resumes, tailored cover letters, and LinkedIn headlines suited for applications in the United States.',
    formattingNotes: [
      'US Letter (8.5 × 11 in) is the standard page size across North America.',
      'Applicants commonly omit personal photos and keep early-career resumes to one focused page.',
      'Quantified action-verb bullets help hiring teams scan measurable outcomes quickly.',
    ],
    recommendedToolSlugs: ['resume-builder', 'experienced-resume-builder', 'ats-resume-checker', 'cover-letter-generator', 'linkedin-headline-generator', 'resume-keyword-optimizer'],
    seoTitle: 'USA Resume Tools — US Letter Formats & ATS Checkers | RajResumeBox',
    seoDescription:
      'Create crisp US Letter resumes, ATS keyword checks, cover letters, and LinkedIn headlines for US job applications on RajResumeBox.',
  },
  {
    slug: 'uk',
    name: 'United Kingdom',
    shortName: 'UK',
    code: 'GB',
    defaultPaper: 'A4',
    defaultDateFormat: 'DD/MM/YYYY',
    defaultLanguage: 'English (UK)',
    supportedLanguages: ['English (UK)'],
    description:
      'Build structured A4 Curriculum Vitae (CV) documents, personal profiles, and cover letters aligned with common conventions in the United Kingdom.',
    formattingNotes: [
      'Applications in the UK generally use the term "CV" on A4 paper.',
      'Lead with a brief personal profile followed by reverse-chronological experience and education.',
      'References are commonly noted as "Available upon request" unless specifically asked.',
    ],
    recommendedToolSlugs: ['cv-maker', 'cover-letter-generator', 'professional-bio-generator', 'ats-resume-checker', 'resume-format-generator', 'reference-letter-generator'],
    seoTitle: 'UK CV Maker & Career Document Tools (A4) | RajResumeBox',
    seoDescription:
      'Build structured A4 CVs, cover letters, and personal profiles tailored for job applications across the United Kingdom on RajResumeBox.',
  },
  {
    slug: 'canada',
    name: 'Canada',
    shortName: 'Canada',
    code: 'CA',
    defaultPaper: 'US Letter',
    defaultDateFormat: 'YYYY-MM-DD',
    defaultLanguage: 'English (Canada)',
    supportedLanguages: ['English (Canada)', 'French (label support)'],
    description:
      'Prepare US Letter resumes, targeted cover letters, and skills summaries suited for job applications across Canadian provinces.',
    formattingNotes: [
      'US Letter (8.5 × 11 in) is the standard page size across Canada.',
      'Clear section headings and concise accomplishment bullets improve readability.',
      'Highlight bilingual abilities in the Languages section whenever relevant to the role.',
    ],
    recommendedToolSlugs: ['resume-builder', 'cover-letter-generator', 'ats-resume-checker', 'professional-skills-matcher', 'resume-summary-generator', 'thank-you-email-generator'],
    seoTitle: 'Canada Resume Builder & Cover Letter Tools | RajResumeBox',
    seoDescription:
      'Create clean US Letter resumes, cover letters, and ATS keyword checks for job applications in Canada with free tools on RajResumeBox.',
  },
  {
    slug: 'australia',
    name: 'Australia',
    shortName: 'Australia',
    code: 'AU',
    defaultPaper: 'A4',
    defaultDateFormat: 'DD/MM/YYYY',
    defaultLanguage: 'English (AU)',
    supportedLanguages: ['English (AU)'],
    description:
      'Craft A4 resumes, career summaries, and cover letters tailored for professional, graduate, and contract applications in Australia.',
    formattingNotes: [
      'A4 paper is standard across Australian employers and recruitment agencies.',
      'Pair a concise Career Summary with clearly grouped Technical Skills and Experience bullets.',
      'Keep layout clean with readable fonts and generous margins for easy printing.',
    ],
    recommendedToolSlugs: ['resume-builder', 'cv-maker', 'cover-letter-generator', 'resume-skills-generator', 'ats-resume-checker', 'interview-introduction-generator'],
    seoTitle: 'Australia Resume & CV Tools (A4) | RajResumeBox',
    seoDescription:
      'Build clean A4 resumes, CVs, cover letters, and interview scripts tailored for job seekers in Australia using RajResumeBox.',
  },
  {
    slug: 'germany',
    name: 'Germany',
    shortName: 'Germany',
    code: 'DE',
    defaultPaper: 'A4',
    defaultDateFormat: 'DD.MM.YYYY',
    defaultLanguage: 'English',
    supportedLanguages: ['English', 'German (label support)'],
    description:
      'Organize chronological A4 CVs, academic profiles, and formal application letters with clear date alignment suited for Germany.',
    formattingNotes: [
      'A4 paper with consistent reverse-chronological dates helps reviewers follow career progression.',
      'Include language proficiency levels clearly (for example, English Fluent, German B2).',
      'Group certifications, technical tools, and project links in structured sections.',
    ],
    recommendedToolSlugs: ['cv-maker', 'academic-cv-builder', 'job-application-letter-generator', 'resume-format-generator', 'resume-pdf-exporter', 'career-path-planner'],
    seoTitle: 'Germany CV Maker & Formal Application Tools | RajResumeBox',
    seoDescription:
      'Create chronological A4 CVs, academic profiles, and formal job application letters for applications in Germany on RajResumeBox.',
  },
  {
    slug: 'france',
    name: 'France',
    shortName: 'France',
    code: 'FR',
    defaultPaper: 'A4',
    defaultDateFormat: 'DD/MM/YYYY',
    defaultLanguage: 'English',
    supportedLanguages: ['English', 'French (label support)'],
    description:
      'Design structured A4 CVs, academic resumes, and tailored motivation letters for corporate and research applications in France.',
    formattingNotes: [
      'A4 format is standard across French companies, startups, and universities.',
      'Keep visual hierarchy crisp with clear education, experience, and language sections.',
      'Academic and research applicants often pair a structured CV with a formal motivation letter.',
    ],
    recommendedToolSlugs: ['cv-maker', 'resume-template-customizer', 'cover-letter-generator', 'academic-cv-builder', 'resume-summary-generator', 'resume-pdf-exporter'],
    seoTitle: 'France CV Maker & Cover Letter Tools | RajResumeBox',
    seoDescription:
      'Create polished A4 CVs, motivation letters, and academic profiles for roles in France using free browser tools on RajResumeBox.',
  },
  {
    slug: 'uae',
    name: 'UAE',
    shortName: 'UAE',
    code: 'AE',
    defaultPaper: 'A4',
    defaultDateFormat: 'DD/MM/YYYY',
    defaultLanguage: 'English',
    supportedLanguages: ['English', 'Arabic (label support)'],
    description:
      'Build executive-ready A4 CVs, cover letters, and LinkedIn headlines suitable for international roles in the United Arab Emirates.',
    formattingNotes: [
      'A4 paper with clear contact details and current city/relocation readiness is common.',
      'Include key industry certifications, language proficiency, and measurable project outcomes.',
      'Keep design polished and easy to scan across desktop and mobile PDF viewers.',
    ],
    recommendedToolSlugs: ['cv-maker', 'experienced-resume-builder', 'cover-letter-generator', 'linkedin-headline-generator', 'resume-keyword-optimizer', 'job-application-email-generator'],
    seoTitle: 'UAE CV Maker & Executive Resume Tools | RajResumeBox',
    seoDescription:
      'Prepare crisp A4 CVs, experienced resumes, cover letters, and LinkedIn headlines for opportunities in the UAE on RajResumeBox.',
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    shortName: 'Singapore',
    code: 'SG',
    defaultPaper: 'A4',
    defaultDateFormat: 'DD/MM/YYYY',
    defaultLanguage: 'English',
    supportedLanguages: ['English'],
    description:
      'Create concise A4 resumes, regional CVs, and role-aligned cover letters suited for hiring across Singapore’s business and tech sectors.',
    formattingNotes: [
      'A4 paper is widely used for Singapore applications.',
      'Highlight regional scope, cross-functional outcomes, and relevant software skills.',
      'Pairing a tailored cover letter or email with a keyword-checked resume improves clarity.',
    ],
    recommendedToolSlugs: ['resume-builder', 'ats-resume-checker', 'cover-letter-formatter', 'resume-skills-generator', 'linkedin-headline-generator', 'interview-question-generator'],
    seoTitle: 'Singapore Resume & Career Tools (A4) | RajResumeBox',
    seoDescription:
      'Build A4 resumes, check job-description keywords, and write cover letters tailored for applications in Singapore on RajResumeBox.',
  },
  {
    slug: 'japan',
    name: 'Japan',
    shortName: 'Japan',
    code: 'JP',
    defaultPaper: 'A4',
    defaultDateFormat: 'YYYY/MM/DD',
    defaultLanguage: 'English',
    supportedLanguages: ['English', 'Japanese (label support)'],
    description:
      'Prepare structured A4 English resumes, career history summaries, and formal application emails suited for international roles in Japan.',
    formattingNotes: [
      'A4 paper is standard for international and bilingual job applications in Japan.',
      'Present employment dates chronologically with crisp role titles and clear project outcomes.',
      'Clearly list spoken and written language proficiency levels in the Languages section.',
    ],
    recommendedToolSlugs: ['resume-builder', 'cv-maker', 'resume-format-generator', 'job-application-email-generator', 'work-experience-generator', 'resume-pdf-exporter'],
    seoTitle: 'Japan English Resume & CV Tools (A4) | RajResumeBox',
    seoDescription:
      'Create clean A4 resumes, career histories, and application emails for international roles in Japan with free tools on RajResumeBox.',
  },
];

export function getCountryBySlug(slug: string): CountryConfig | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}

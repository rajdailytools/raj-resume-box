export type CountryCodeSlug =
  | 'india'
  | 'usa'
  | 'uk'
  | 'canada'
  | 'australia'
  | 'germany'
  | 'france'
  | 'uae'
  | 'singapore'
  | 'japan';

export type ResumePresetSlug =
  | 'international'
  | 'professional'
  | 'fresher'
  | 'experienced'
  | 'student'
  | 'executive'
  | 'academic'
  | 'internship'
  | 'career-change'
  | 'entry-level';

export type ResumeTemplateId =
  | 'modern'
  | 'professional'
  | 'minimal'
  | 'classic'
  | 'executive'
  | 'creative'
  | 'academic'
  | 'ats';

export type PaperSize = 'A4' | 'US Letter';

export type DateFormatPattern =
  | 'DD/MM/YYYY'
  | 'MM/DD/YYYY'
  | 'DD.MM.YYYY'
  | 'YYYY-MM-DD'
  | 'YYYY/MM/DD'
  | 'MMM YYYY';

export type ExperienceLevel =
  | 'student'
  | 'fresher'
  | 'entry-level'
  | 'mid-level'
  | 'senior'
  | 'executive'
  | 'academic'
  | 'career-change';

export type ResumeDocumentType =
  | 'resume'
  | 'cv'
  | 'lebenslauf'
  | 'rirekisho'
  | 'academic-cv'
  | 'internship-resume';

export type SectionKey =
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'additional';

export type AdditionalSectionCategory =
  | 'Awards'
  | 'Publications'
  | 'Volunteer Work'
  | 'Internships'
  | 'Professional Memberships'
  | 'Training'
  | 'Licenses'
  | 'Relevant Achievements';

export type SkillCategory = 'technical' | 'soft' | 'industry' | 'language';

export interface SkillEntry {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert' | 'Native' | 'Fluent' | 'Conversational';
}

export interface ExperienceEntry {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  currentlyWorking: boolean;
  responsibilities: string;
  achievements: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startYear: string;
  endYear: string;
  grade: string;
  description: string;
}

export interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  role: string;
  technologies: string;
  url: string;
  achievements: string;
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  credentialUrl: string;
}

export interface AdditionalItem {
  id: string;
  category: AdditionalSectionCategory;
  title: string;
  organization: string;
  date: string;
  details: string;
}

export interface ResumeData {
  settings: {
    country: CountryCodeSlug;
    language: string;
    resumeType: ResumeDocumentType;
    experienceLevel: ExperienceLevel;
    paperSize: PaperSize;
    dateFormat: DateFormatPattern;
    template: ResumeTemplateId;
    accentColor: string;
    fontSize: 'compact' | 'standard' | 'relaxed';
    preset: ResumePresetSlug;
  };
  personal: {
    fullName: string;
    professionalTitle: string;
    email: string;
    phone: string;
    city: string;
    region: string; // Optional state/province/emirate/prefecture
    countryName: string;
    website: string;
    linkedin: string;
    portfolio: string;
    workStatus: string; // Optional visa/work-rights/availability field
    showSensitiveNoteAck: boolean;
  };
  summary: {
    headline: string;
    professionalSummary: string;
    careerObjective: string;
    activeMode: 'summary' | 'objective';
  };
  experiences: ExperienceEntry[];
  education: EducationEntry[];
  skills: SkillEntry[];
  projects: ProjectEntry[];
  certifications: CertificationEntry[];
  additional: AdditionalItem[];
  sectionOrder: SectionKey[];
  sectionVisibility: Record<SectionKey, boolean>;
}

export interface LocalizedSectionLabels {
  summary: string;
  objective: string;
  experience: string;
  education: string;
  skills: string;
  technicalSkills: string;
  softSkills: string;
  industrySkills: string;
  languages: string;
  projects: string;
  certifications: string;
  additional: string;
  present: string;
  contact: string;
  achievements: string;
  responsibilities: string;
}

export interface LanguageOption {
  code: string;
  label: string;
  note?: string;
  nonLatinNotice?: string;
  labels: LocalizedSectionLabels;
}

export interface CountryFaq {
  question: string;
  answer: string;
}

export interface CountryResumeConfig {
  slug: CountryCodeSlug;
  name: string;
  shortName: string;
  flagCode: string;
  routePath: string;
  defaultPaper: PaperSize;
  paperOptions: PaperSize[];
  defaultDateFormat: DateFormatPattern;
  dateFormatOptions: DateFormatPattern[];
  defaultLanguage: string;
  languages: LanguageOption[];
  defaultResumeType: ResumeDocumentType;
  terminologyLabel: string;
  regionFieldLabel: string;
  regionFieldPlaceholder: string;
  showRegionField: boolean;
  workStatusFieldLabel: string;
  workStatusFieldPlaceholder: string;
  showWorkStatusField: boolean;
  recommendedTemplates: ResumeTemplateId[];
  privacyNote: string;
  editableGuidance: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  conventions: string[];
  howToUseSteps: string[];
  practicalExample: {
    title: string;
    role: string;
    city: string;
    summary: string;
    highlights: string[];
  };
  countryTips: Array<{
    title: string;
    detail: string;
  }>;
  faqs: CountryFaq[];
}

export interface ResumePresetConfig {
  slug: ResumePresetSlug;
  toolSlug: string;
  name: string;
  shortDescription: string;
  icon: string;
  isFeatured?: boolean;
  isPopular?: boolean;
  isRecent?: boolean;
  countryAvailability: string;
  statusLabel: string;
  defaultTemplate: ResumeTemplateId;
  defaultLevel: ExperienceLevel;
  defaultResumeType: ResumeDocumentType;
  defaultSectionOrder: SectionKey[];
  summaryActiveMode: 'summary' | 'objective';
  sampleData: Omit<ResumeData, 'settings'>;
}

export interface TemplateDefinition {
  id: ResumeTemplateId;
  name: string;
  shortTag: string;
  description: string;
  bestFor: string;
  atsScoreLabel: string;
  layoutType: 'sidebar' | 'banner' | 'minimal' | 'classic' | 'executive' | 'creative' | 'academic' | 'ats';
}

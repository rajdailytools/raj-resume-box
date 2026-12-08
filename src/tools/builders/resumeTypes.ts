export type BuilderMode =
  | 'resume'
  | 'fresher'
  | 'experienced'
  | 'internship'
  | 'cv'
  | 'academic';

export type ResumeTemplateId = 'executive' | 'classic' | 'modern' | 'ats';

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  details: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  techOrRole: string;
  period: string;
  link: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface LanguageItem {
  id: string;
  language: string;
  proficiency: string;
}

export interface ReferenceItem {
  id: string;
  name: string;
  title: string;
  organization: string;
  contact: string;
}

export interface PublicationItem {
  id: string;
  citation: string;
  venue: string;
  year: string;
  status: string;
}

export interface ResumeDocumentData {
  personal: {
    fullName: string;
    headline: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    website: string;
    extraField: string; // Availability for intern, ORCID for academic, Nationality/Notice for CV
  };
  summary: string;
  experiences: ExperienceItem[];
  education: EducationItem[];
  skills: string;
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
  references: ReferenceItem[];
  publications: PublicationItem[];
  activities: string;
}

export interface BuilderSectionVisibility {
  summary: boolean;
  experience: boolean;
  education: boolean;
  skills: boolean;
  projects: boolean;
  certifications: boolean;
  languages: boolean;
  references: boolean;
  publications: boolean;
  activities: boolean;
}

export interface BuilderModeConfig {
  mode: BuilderMode;
  storageKey: string;
  defaultTemplate: ResumeTemplateId;
  summaryLabel: string;
  summaryPlaceholder: string;
  experienceLabel: string;
  educationDetailsLabel: string;
  extraPersonalLabel: string;
  extraPersonalPlaceholder: string;
  activitiesLabel: string;
  activitiesPlaceholder: string;
  sectionOrder: Array<keyof BuilderSectionVisibility>;
  defaultVisibility: BuilderSectionVisibility;
  sampleData: ResumeDocumentData;
  emptyData: ResumeDocumentData;
}

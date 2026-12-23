import type {
  CountryCodeSlug,
  CountryResumeConfig,
  LocalizedSectionLabels,
} from './types';

export const EN_LABELS: LocalizedSectionLabels = {
  summary: 'Professional Summary',
  objective: 'Career Objective',
  experience: 'Work Experience',
  education: 'Education',
  skills: 'Skills',
  technicalSkills: 'Technical Skills',
  softSkills: 'Soft Skills',
  industrySkills: 'Industry Skills',
  languages: 'Languages',
  projects: 'Projects',
  certifications: 'Certifications',
  additional: 'Additional Sections',
  present: 'Present',
  contact: 'Contact',
  achievements: 'Key Achievements',
  responsibilities: 'Responsibilities',
};

const EN_UK_LABELS: LocalizedSectionLabels = {
  ...EN_LABELS,
  summary: 'Personal Profile',
  experience: 'Employment History',
  skills: 'Core Competencies & Skills',
};

const EN_IN_HINDI_LABELS: LocalizedSectionLabels = {
  summary: 'पेशेवर सारांश (Professional Summary)',
  objective: 'करियर उद्देश्य (Career Objective)',
  experience: 'कार्य अनुभव (Work Experience)',
  education: 'शिक्षा (Education)',
  skills: 'कौशल (Skills)',
  technicalSkills: 'तकनीकी कौशल (Technical)',
  softSkills: 'व्यावहारिक कौशल (Soft Skills)',
  industrySkills: 'उद्योग कौशल (Industry)',
  languages: 'भाषाएँ (Languages)',
  projects: 'प्रोजेक्ट्स (Projects)',
  certifications: 'प्रमाणपत्र (Certifications)',
  additional: 'अतिरिक्त विवरण (Additional)',
  present: 'वर्तमान',
  contact: 'संपर्क',
  achievements: 'उपलब्धियाँ',
  responsibilities: 'जिम्मेदारियाँ',
};

const FR_LABELS: LocalizedSectionLabels = {
  summary: 'Profil Professionnel',
  objective: 'Objectif de Carrière',
  experience: 'Expérience Professionnelle',
  education: 'Formation',
  skills: 'Compétences',
  technicalSkills: 'Compétences Techniques',
  softSkills: 'Savoir-être',
  industrySkills: 'Compétences Sectorielles',
  languages: 'Langues',
  projects: 'Projets',
  certifications: 'Certifications',
  additional: 'Informations Complémentaires',
  present: 'Présent',
  contact: 'Contact',
  achievements: 'Réalisations Clés',
  responsibilities: 'Missions',
};

const DE_LABELS: LocalizedSectionLabels = {
  summary: 'Kurzprofil',
  objective: 'Karriereziel',
  experience: 'Berufserfahrung',
  education: 'Ausbildung & Studium',
  skills: 'Kenntnisse & Fähigkeiten',
  technicalSkills: 'IT- & Fachkenntnisse',
  softSkills: 'Soft Skills',
  industrySkills: 'Branchenkenntnisse',
  languages: 'Sprachen',
  projects: 'Projekte',
  certifications: 'Zertifikate & Weiterbildung',
  additional: 'Weitere Qualifikationen',
  present: 'Heute',
  contact: 'Kontakt',
  achievements: 'Erfolge',
  responsibilities: 'Aufgaben',
};

const AR_LABELS: LocalizedSectionLabels = {
  summary: 'الملخص المهني (Summary)',
  objective: 'الهدف الوظيفي (Objective)',
  experience: 'الخبرة العملية (Experience)',
  education: 'التعليم (Education)',
  skills: 'المهارات (Skills)',
  technicalSkills: 'المهارات التقنية',
  softSkills: 'المهارات الشخصية',
  industrySkills: 'مهارات المجال',
  languages: 'اللغات (Languages)',
  projects: 'المشاريع (Projects)',
  certifications: 'الشهادات (Certifications)',
  additional: 'معلومات إضافية (Additional)',
  present: 'الحاضر',
  contact: 'التواصل',
  achievements: 'الإنجازات',
  responsibilities: 'المسؤوليات',
};

const JP_LABELS: LocalizedSectionLabels = {
  summary: '職務要約 (Summary)',
  objective: '志望動機・キャリア目標 (Objective)',
  experience: '職務経歴 (Work Experience)',
  education: '学歴 (Education)',
  skills: 'スキル・資格 (Skills)',
  technicalSkills: '技術スキル',
  softSkills: 'ソフトスキル',
  industrySkills: '専門スキル',
  languages: '語学力 (Languages)',
  projects: 'プロジェクト (Projects)',
  certifications: '免許・資格 (Certifications)',
  additional: 'その他・受賞歴 (Additional)',
  present: '現在',
  contact: '連絡先',
  achievements: '主な実績',
  responsibilities: '担当業務',
};

export const COUNTRY_RESUME_CONFIGS: CountryResumeConfig[] = [
  {
    slug: 'india',
    name: 'India',
    shortName: 'India',
    flagCode: 'IN',
    routePath: '/india/resume-builder',
    defaultPaper: 'A4',
    paperOptions: ['A4', 'US Letter'],
    defaultDateFormat: 'DD/MM/YYYY',
    dateFormatOptions: ['DD/MM/YYYY', 'MMM YYYY', 'YYYY-MM-DD'],
    defaultLanguage: 'en-IN',
    languages: [
      { code: 'en-IN', label: 'English (India)', labels: EN_LABELS },
      {
        code: 'hi-EN',
        label: 'Hindi + English Labels',
        note: 'Bilingual section labels for regional and campus guidance.',
        nonLatinNotice:
          'For Devanagari (Hindi) script in PDF export, use the Print / Save as PDF button for crisp Unicode font rendering.',
        labels: EN_IN_HINDI_LABELS,
      },
    ],
    defaultResumeType: 'resume',
    terminologyLabel: 'Resume / Placement CV',
    regionFieldLabel: 'State (Optional)',
    regionFieldPlaceholder: 'e.g. Maharashtra, Karnataka, UP',
    showRegionField: true,
    workStatusFieldLabel: 'Availability / Notice Period (Optional)',
    workStatusFieldPlaceholder: 'e.g. Immediate Joiner / 30 Days Notice',
    showWorkStatusField: true,
    recommendedTemplates: ['modern', 'ats', 'professional', 'minimal'],
    privacyNote:
      'Indian corporate and product companies usually do not require a photo, date of birth, marital status, or father’s name. All personal fields stay optional.',
    editableGuidance:
      'A4 size and DD/MM/YYYY dates are common starting defaults in India, especially for campus placements and IT hiring. Adjust any field to match the employer’s posting.',
    seoTitle: 'Free India Resume Builder (A4) – Fresher & Experienced | RajResumeBox',
    seoDescription:
      'Create an A4 resume for Indian campus placements, IT jobs, and corporate roles. Choose fresher or experienced templates, add CGPA and projects, and download PDF free.',
    h1: 'India Resume Builder (A4 Format)',
    intro:
      'Build clean, recruiter-ready A4 resumes suited for Indian campus placements, IT services, product startups, and corporate hiring. Switch easily between fresher, internship, and experienced presets with DD/MM/YYYY date conventions and optional Hindi label guidance.',
    conventions: [
      'A4 paper (210 × 297 mm) is the standard dimension for printed interviews and email attachments across India.',
      'Campus placements and freshers typically place Education (with CGPA or percentage), Technical Skills, and Academic Projects above short internships.',
      'Experienced professionals benefit from listing notice period or joining availability only when helpful, while keeping contact headers focused on phone, email, city, and LinkedIn/GitHub.',
      'Avoid copying full home addresses, parent names, or marital status on modern corporate resumes unless a specific government form asks for them.',
    ],
    howToUseSteps: [
      'Confirm India (A4, DD/MM/YYYY) and choose Fresher, Student, or Experienced mode.',
      'Fill in your full name, phone (+91), email, city, and optional GitHub or LinkedIn URL.',
      'For placements, enter your degree, college, CGPA/percentage, and 2–3 capstone projects; experienced candidates should highlight measurable outcomes.',
      'Select ATS-Friendly or Modern layout and switch between English or bilingual Hindi+English section labels.',
      'Review the live A4 preview and download your selectable-text PDF for free.',
    ],
    practicalExample: {
      title: 'Bengaluru Software Engineer & Fresher Placement Example',
      role: 'B.Tech Graduate / Associate Software Developer',
      city: 'Bengaluru, Karnataka',
      summary:
        'Computer Science graduate with hands-on project work in React, Node.js, and SQL databases. Built a campus event check-in portal used by 1,200+ students and completed a 2-month backend internship.',
      highlights: [
        'Place CGPA (e.g. 8.7/10) clearly inside Education for campus hiring.',
        'Include optional notice period (e.g. 30 days) for experienced IT switches.',
        'Keep project descriptions concise with stack + real usage numbers.',
      ],
    },
    countryTips: [
      {
        title: 'Campus Placement Readiness',
        detail: 'Many placement cells prefer a single crisp A4 page featuring degree, scores, internships, projects, and certifications.',
      },
      {
        title: 'IT & Startup Expectations',
        detail: 'Link active GitHub repositories, live demos, or product case studies directly below your contact header.',
      },
      {
        title: 'Optional Notice Period',
        detail: 'Experienced applicants often note “Immediate Joiner” or “30 Days Notice” to save screening back-and-forth.',
      },
    ],
    faqs: [
      {
        question: 'Should Indian resumes be 1 page or 2 pages?',
        answer: 'Freshers and professionals with under 5 years of experience usually keep resumes to 1 focused A4 page. Candidates with 6+ years of relevant work may cleanly use 2 pages.',
      },
      {
        question: 'Is a photograph or date of birth required on an Indian resume?',
        answer: 'No for most private IT, startup, and corporate roles. Only include personal details like a photo or DOB if a specific application explicitly asks for them.',
      },
      {
        question: 'Can I use Hindi section headings?',
        answer: 'Yes. Select “Hindi + English Labels” in Step 1. For exporting Devanagari text crisply into PDF, use the Print / Save as PDF option in your browser.',
      },
      {
        question: 'What date format should I use for Indian job portals?',
        answer: 'DD/MM/YYYY or Month YYYY (such as Jul 2024 – Present) are both widely understood by Indian recruiters and automated screening systems.',
      },
    ],
  },
  {
    slug: 'usa',
    name: 'United States',
    shortName: 'USA',
    flagCode: 'US',
    routePath: '/usa/resume-builder',
    defaultPaper: 'US Letter',
    paperOptions: ['US Letter', 'A4'],
    defaultDateFormat: 'MM/DD/YYYY',
    dateFormatOptions: ['MMM YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'],
    defaultLanguage: 'en-US',
    languages: [{ code: 'en-US', label: 'English (US)', labels: EN_LABELS }],
    defaultResumeType: 'resume',
    terminologyLabel: 'US Resume',
    regionFieldLabel: 'State (Optional)',
    regionFieldPlaceholder: 'e.g. CA, TX, NY',
    showRegionField: true,
    workStatusFieldLabel: 'Work Authorization (Optional)',
    workStatusFieldPlaceholder: 'e.g. US Citizen / Authorized to work in US',
    showWorkStatusField: true,
    recommendedTemplates: ['ats', 'minimal', 'executive', 'professional'],
    privacyNote:
      'US hiring guidelines strongly discourage including photos, age, date of birth, marital status, or Social Security details on a resume.',
    editableGuidance:
      'US Letter (8.5 × 11 in) and MM/DD/YYYY or Month YYYY dates are standard US defaults. Customize page size or sections anytime.',
    seoTitle: 'Free USA Resume Builder (US Letter & ATS) | RajResumeBox',
    seoDescription:
      'Build concise US Letter resumes formatted for American employers and ATS screening. Add quantified impact bullets, pick ATS-friendly templates, and export PDF free.',
    h1: 'USA Resume Builder (US Letter Format)',
    intro:
      'Craft crisp, outcome-driven US Letter resumes aligned with American recruiting expectations. Focus on measurable achievements, clear reverse-chronological work history, and clean ATS-readable single-column layouts with zero unnecessary personal disclosures.',
    conventions: [
      'US Letter (8.5 × 11 in) is the default page dimension across US employers, printers, and job portals.',
      'Start every work bullet with a strong action verb and quantify impact with revenue, percentages, time saved, or scale.',
      'Most non-academic roles use a 1-page resume for under 8–10 years of experience and a 2-page maximum for senior leaders.',
      'Omit photographs, date of birth, marital status, and full street addresses; City, State (e.g. Austin, TX) is standard.',
    ],
    howToUseSteps: [
      'Keep US Letter (8.5 × 11 in) and English (US) selected in Step 1.',
      'Enter City, State, phone, email, and LinkedIn URL—leave private personal attributes out.',
      'Write a concise 2–3 sentence summary targeting the specific role.',
      'Add quantified accomplishment bullets under each position using the built-in action verbs.',
      'Choose ATS-Friendly or Minimal template and export a clean US Letter PDF.',
    ],
    practicalExample: {
      title: 'US Product Manager Resume Snippet',
      role: 'Senior Product Manager',
      city: 'Austin, TX',
      summary:
        'Product Manager with 7+ years launching B2B SaaS workflows across payments and analytics. Grew annual recurring revenue by $4.2M and cut onboarding time by 38% through data-backed experimentation.',
      highlights: [
        'Use US English spelling (“analyzed”, “prioritized”, “organization”).',
        'City, State format replaces full residential street addresses.',
        'Include optional work authorization line only when helpful to recruiters.',
      ],
    },
    countryTips: [
      {
        title: 'Lead With Metrics',
        detail: 'American hiring managers scan quickly for numbers: revenue impact, latency reductions, conversion lift, or team size.',
      },
      {
        title: 'Skip the Objective for Experienced Roles',
        detail: 'Use a sharp Professional Summary highlighting results instead of stating what you want from the company.',
      },
      {
        title: 'Clean Single-Column PDFs',
        detail: 'Large US employers frequently parse resumes via Workday, Greenhouse, or Lever—single-column text PDFs parse cleanest.',
      },
    ],
    faqs: [
      {
        question: 'Should I use a US Letter PDF or A4 for American jobs?',
        answer: 'Always prefer US Letter (8.5 × 11 in) when applying to US employers so margins print accurately without scaling distortion.',
      },
      {
        question: 'Why shouldn’t I add a headshot on a US resume?',
        answer: 'Most US organizations follow anti-bias screening practices and ask candidates not to include photos, age, or marital status.',
      },
      {
        question: 'Resume vs. CV in the United States?',
        answer: 'In the US, “resume” is used for almost all corporate, tech, and business jobs, while “CV” is reserved mainly for academic, medical, and research roles.',
      },
      {
        question: 'How far back should my work history go?',
        answer: 'Generally emphasize the most recent 10–15 years of relevant experience and summarize earlier unrelated roles briefly or omit them.',
      },
    ],
  },
  {
    slug: 'uk',
    name: 'United Kingdom',
    shortName: 'UK',
    flagCode: 'GB',
    routePath: '/uk/resume-builder',
    defaultPaper: 'A4',
    paperOptions: ['A4', 'US Letter'],
    defaultDateFormat: 'DD/MM/YYYY',
    dateFormatOptions: ['DD/MM/YYYY', 'MMM YYYY'],
    defaultLanguage: 'en-GB',
    languages: [{ code: 'en-GB', label: 'English (UK)', labels: EN_UK_LABELS }],
    defaultResumeType: 'cv',
    terminologyLabel: 'UK CV (Curriculum Vitae)',
    regionFieldLabel: 'County / Region (Optional)',
    regionFieldPlaceholder: 'e.g. Greater London, West Midlands',
    showRegionField: true,
    workStatusFieldLabel: 'Right to Work (Optional)',
    workStatusFieldPlaceholder: 'e.g. Full UK Right to Work',
    showWorkStatusField: true,
    recommendedTemplates: ['classic', 'professional', 'minimal', 'ats'],
    privacyNote:
      'UK CVs conventionally omit photographs, age, date of birth, and marital status to support fair recruitment under UK equality standards.',
    editableGuidance:
      'A4 size, British English (“Personal Profile”, “Employment History”), and DD/MM/YYYY dates serve as practical UK defaults.',
    seoTitle: 'Free UK CV Builder (A4 Format) – Create Your CV Online | RajResumeBox',
    seoDescription:
      'Build a structured A4 UK CV with British English headings like Personal Profile and Employment History. Add achievements and export a print-ready PDF for free.',
    h1: 'UK CV Builder (A4 Format)',
    intro:
      'Design a polished two-page or one-page UK Curriculum Vitae formatted for A4 paper and British hiring conventions. Features Personal Profile and Employment History headings, British English terminology, and optional Right to Work notes.',
    conventions: [
      'British employers use the term “CV” (not “resume”) formatted on A4 paper.',
      'A concise 3–4 line Personal Profile opens the page, followed by reverse-chronological Employment History and Education.',
      'UK CVs commonly run up to 2 well-balanced A4 pages for experienced professionals; graduates typically keep it to 1–2 pages.',
      'Use British spelling (“organise”, “programme”, “centre”) and leave references as “Available upon request” unless requested upfront.',
    ],
    howToUseSteps: [
      'Confirm United Kingdom (A4, English UK, DD/MM/YYYY) in Step 1.',
      'Enter contact details using UK phone formatting (+44) and city/county.',
      'Write a focused Personal Profile describing your sector, core strengths, and notable achievements.',
      'Record Employment History with measurable duties, followed by Education (mentioning degree classification such as 2:1 or First).',
      'Preview your Classic or Professional A4 CV and download PDF.',
    ],
    practicalExample: {
      title: 'London Healthcare Operations CV Example',
      role: 'Clinical Operations Manager',
      city: 'London, United Kingdom',
      summary:
        'Healthcare operations specialist with 8 years coordinating multi-site clinic delivery and CQC audit readiness. Standardised patient intake workflows across 4 sites, reducing check-in delays by 28%.',
      highlights: [
        'Use British English terminology throughout the Personal Profile.',
        'Include degree classification (e.g. BSc Hons, 2:1 or MSc Merit).',
        'Omit photos and date of birth to align with UK recruitment norms.',
      ],
    },
    countryTips: [
      {
        title: 'Two-Page Sweet Spot',
        detail: 'In the UK, 2 clean A4 pages with generous margins are widely accepted and often preferred over cramped 1-page layouts.',
      },
      {
        title: 'Degree Classifications Matter',
        detail: 'Recent graduates should list Honours classifications (First, 2:1, 2:2) or postgraduate distinctions (Merit, Distinction).',
      },
      {
        title: 'Right to Work Clarity',
        detail: 'Mentioning UK right-to-work status concisely in your header can reduce early screening delays for international applicants.',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between a UK CV and a US resume?',
        answer: 'A UK CV typically uses A4 paper, British English headings (Personal Profile, Employment History), and comfortably spans 2 pages, whereas US resumes use Letter paper and lean heavily toward 1 page.',
      },
      {
        question: 'Should I list full referee contact details on my UK CV?',
        answer: 'No. Usually wait until an employer requests references later in the process. Simply add “References available upon request” if space permits.',
      },
      {
        question: 'Do UK CVs include a photo?',
        answer: 'No. Photos, date of birth, nationality, and marital status are normally omitted across UK corporate, public-sector, and startup applications.',
      },
      {
        question: 'Can I switch between A4 and US Letter?',
        answer: 'Yes. You can change paper size anytime in Step 1 without losing any typed information.',
      },
    ],
  },
  {
    slug: 'canada',
    name: 'Canada',
    shortName: 'Canada',
    flagCode: 'CA',
    routePath: '/canada/resume-builder',
    defaultPaper: 'US Letter',
    paperOptions: ['US Letter', 'A4'],
    defaultDateFormat: 'YYYY-MM-DD',
    dateFormatOptions: ['YYYY-MM-DD', 'MMM YYYY', 'DD/MM/YYYY'],
    defaultLanguage: 'en-CA',
    languages: [
      { code: 'en-CA', label: 'English (Canada)', labels: EN_LABELS },
      { code: 'fr-CA', label: 'Français (Canada)', note: 'French labels for Quebec & bilingual applications.', labels: FR_LABELS },
    ],
    defaultResumeType: 'resume',
    terminologyLabel: 'Canadian Resume',
    regionFieldLabel: 'Province / Territory (Optional)',
    regionFieldPlaceholder: 'e.g. Ontario (ON), British Columbia (BC), Quebec (QC)',
    showRegionField: true,
    workStatusFieldLabel: 'Work Eligibility (Optional)',
    workStatusFieldPlaceholder: 'e.g. PR / Open Work Permit / Citizen',
    showWorkStatusField: true,
    recommendedTemplates: ['ats', 'professional', 'modern', 'minimal'],
    privacyNote:
      'Consistent with Canadian human-rights guidance, avoid adding photos, age, SIN, marital status, or family details.',
    editableGuidance:
      'US Letter paper and bilingual English/French options suit Canadian employers across provinces. Adjust formatting freely for your target province.',
    seoTitle: 'Free Canada Resume Builder – English & French (Letter) | RajResumeBox',
    seoDescription:
      'Create a Canadian-style resume with province fields, US Letter sizing, bilingual English/French section labels, and instant ATS-friendly PDF export.',
    h1: 'Canada Resume Builder (Letter & Bilingual)',
    intro:
      'Prepare clean, achievement-based resumes tailored for Canadian employers from Toronto and Vancouver to Montreal. Supports US Letter paper, optional Province/Territory fields, bilingual English and French section labels, and crisp ATS-friendly formatting.',
    conventions: [
      'US Letter (8.5 × 11 in) is the standard page format across Canada.',
      'Highlight bilingual fluency (English/French) prominently in Skills → Languages when applying for national or Quebec roles.',
      'Use City, Province format (e.g. Toronto, ON) instead of a full residential street address.',
      'Keep content factual and outcome-focused without photos, date of birth, or Social Insurance Number.',
    ],
    howToUseSteps: [
      'Choose English (Canada) or Français (Canada) and verify US Letter paper size.',
      'Add City and Province/Territory plus reachable Canadian or international phone/email.',
      'Summarize your core domain impact in 2–4 lines tailored to the job posting.',
      'Highlight bilingual skills and Canadian-equivalent credentials or certifications.',
      'Export a clean US Letter PDF or print straight from the browser.',
    ],
    practicalExample: {
      title: 'Toronto Data Analyst Resume Example',
      role: 'Business & Data Analyst',
      city: 'Toronto, ON',
      summary:
        'Bilingual analyst with 4+ years building SQL reporting pipelines and Power BI dashboards for retail and fintech teams. Reduced monthly reconciliation effort by 35% across 6 regional branches.',
      highlights: [
        'Use City, Province code format (Toronto, ON / Vancouver, BC).',
        'Include French/English proficiency levels clearly (e.g. Bilingual — C1).',
        'Use Canadian/ISO-clean dates (e.g. 2023-05 or May 2023).',
      ],
    },
    countryTips: [
      {
        title: 'Bilingual Advantage',
        detail: 'Clearly specifying English and French reading, writing, and speaking levels adds strong value for federal and national employers.',
      },
      {
        title: 'Translate International Titles Clearly',
        detail: 'If your degree or prior role uses an unfamiliar local title, include a concise plain-English equivalent in parentheses.',
      },
      {
        title: 'ATS-Clean Formatting',
        detail: 'Canadian banks, telcos, and public agencies rely heavily on structured online portals—choose ATS-Friendly or Professional layouts.',
      },
    ],
    faqs: [
      {
        question: 'Does Canada use US Letter or A4 for resumes?',
        answer: 'Canada uses US Letter (8.5 × 11 in) just like the United States.',
      },
      {
        question: 'Can I make a French resume for Quebec?',
        answer: 'Yes. Select “Français (Canada)” in Step 1 to switch headings to Profil Professionnel, Expérience Professionnelle, Formation, and Compétences.',
      },
      {
        question: 'Should newcomers mention work permit status?',
        answer: 'It is optional. Some newcomers choose to add a brief line such as “Authorized to work in Canada” when applying locally.',
      },
      {
        question: 'Are photos expected on Canadian resumes?',
        answer: 'No. Canadian employers generally expect resumes without photos, age, or marital status.',
      },
    ],
  },
  {
    slug: 'australia',
    name: 'Australia',
    shortName: 'Australia',
    flagCode: 'AU',
    routePath: '/australia/resume-builder',
    defaultPaper: 'A4',
    paperOptions: ['A4', 'US Letter'],
    defaultDateFormat: 'DD/MM/YYYY',
    dateFormatOptions: ['DD/MM/YYYY', 'MMM YYYY'],
    defaultLanguage: 'en-AU',
    languages: [{ code: 'en-AU', label: 'English (Australia)', labels: EN_UK_LABELS }],
    defaultResumeType: 'resume',
    terminologyLabel: 'Australian Resume',
    regionFieldLabel: 'State / Territory (Optional)',
    regionFieldPlaceholder: 'e.g. NSW, VIC, QLD, WA',
    showRegionField: true,
    workStatusFieldLabel: 'Australian Work Rights (Optional)',
    workStatusFieldPlaceholder: 'e.g. Citizen / Permanent Resident / Full Work Rights',
    showWorkStatusField: true,
    recommendedTemplates: ['professional', 'minimal', 'modern', 'ats'],
    privacyNote:
      'Australian recruitment practice avoids photographs, age, date of birth, and marital status. Work-rights status is optional.',
    editableGuidance:
      'A4 size, Australian English, DD/MM/YYYY dates, and optional Work Rights fields reflect common local expectations across NSW, VIC, QLD, and WA.',
    seoTitle: 'Free Australia Resume Builder (A4) – Work Rights Ready | RajResumeBox',
    seoDescription:
      'Create an A4 resume for Australian employers and agencies with optional work-rights fields, clean career summaries, and instant free PDF download.',
    h1: 'Australia Resume Builder (A4 Format)',
    intro:
      'Build readable, practical A4 resumes structured for Australian corporate, government, graduate, and contract hiring. Features Australian English conventions, DD/MM/YYYY date formatting, State/Territory fields, and optional work-rights clarity.',
    conventions: [
      'A4 paper (210 × 297 mm) is universal across Australian recruiters and employers.',
      'Pair a focused Career Profile / Summary with bulleted Key Achievements and grouped Technical/Industry Skills.',
      'Two to three clean pages are acceptable for experienced Australian specialists; graduates generally stay within 2 pages.',
      'Optional work-rights clarity (e.g. “Full Australian working rights”) is often appreciated by local agencies.',
    ],
    howToUseSteps: [
      'Confirm Australia (A4, DD/MM/YYYY, English AU) in Step 1.',
      'Add City, State (e.g. Melbourne, VIC) and optional work-rights note.',
      'Write a short results-focused summary rather than a lengthy cover note.',
      'Split experience clearly into responsibilities and measurable outcomes.',
      'Download a clean A4 PDF ready for SEEK or direct employer portals.',
    ],
    practicalExample: {
      title: 'Sydney Project Coordinator Example',
      role: 'Senior Project Coordinator',
      city: 'Sydney, NSW',
      summary:
        'Organised project coordinator with 6 years managing civil and digital delivery schedules across NSW. Maintained 96% on-time milestone delivery across portfolios worth AUD $12M.',
      highlights: [
        'Use Australian spelling (“organised”, “programme”, “centre”).',
        'Include optional “Full Australian work rights” if helpful for agencies.',
        'Separate key achievements clearly under each role.',
      ],
    },
    countryTips: [
      {
        title: 'Include Relevant Tickets & Licences',
        detail: 'In construction, healthcare, and trades, add certifications, licences, or registrations in the Certifications section.',
      },
      {
        title: 'Keep Margins Airy',
        detail: 'Australian recruiters appreciate generous white space and clear scannable headings rather than cramped layouts.',
      },
      {
        title: 'Referees',
        detail: 'It is standard to note “Referees available on request” rather than listing phone numbers publicly.',
      },
    ],
    faqs: [
      {
        question: 'Should I put my visa or work rights on my Australian resume?',
        answer: 'It is optional, though briefly stating “Full working rights in Australia” or “Permanent Resident” helps recruiters shortlist faster.',
      },
      {
        question: 'How long should an Australian resume be?',
        answer: 'Usually 2 pages for most professionals, 1–2 pages for graduates, and up to 3 pages for senior technical or government roles.',
      },
      {
        question: 'What paper size is standard in Australia?',
        answer: 'A4 paper (210 × 297 mm) is standard nationwide.',
      },
      {
        question: 'Should I include a headshot?',
        answer: 'No. Photos are generally omitted on Australian resumes.',
      },
    ],
  },
  {
    slug: 'germany',
    name: 'Germany',
    shortName: 'Germany',
    flagCode: 'DE',
    routePath: '/germany/resume-builder',
    defaultPaper: 'A4',
    paperOptions: ['A4', 'US Letter'],
    defaultDateFormat: 'DD.MM.YYYY',
    dateFormatOptions: ['DD.MM.YYYY', 'MM/YYYY' as 'MMM YYYY', 'YYYY-MM-DD'],
    defaultLanguage: 'de-DE',
    languages: [
      { code: 'en-DE', label: 'English (Germany)', labels: EN_LABELS },
      { code: 'de-DE', label: 'Deutsch (Lebenslauf)', note: 'German headings suited to traditional Lebenslauf formatting.', labels: DE_LABELS },
    ],
    defaultResumeType: 'lebenslauf',
    terminologyLabel: 'Lebenslauf / German CV',
    regionFieldLabel: 'Bundesland / Region (Optional)',
    regionFieldPlaceholder: 'e.g. Berlin, Bavaria, NRW',
    showRegionField: true,
    workStatusFieldLabel: 'Work Permit / Visa Status (Optional)',
    workStatusFieldPlaceholder: 'e.g. EU Work Permit / Blue Card Eligible',
    showWorkStatusField: true,
    recommendedTemplates: ['classic', 'professional', 'minimal', 'academic'],
    privacyNote:
      'Under German anti-discrimination law (AGG), photos, date of birth, and marital status are legally optional. Leave them off unless you specifically prefer to include them.',
    editableGuidance:
      'A4 size, DD.MM.YYYY dates, and German/English Lebenslauf labels are editable starting defaults. International tech firms in Germany often accept English.',
    seoTitle: 'Free Germany Lebenslauf & CV Builder (A4) – German & English | RajResumeBox',
    seoDescription:
      'Create a structured A4 German Lebenslauf or English CV with DD.MM.YYYY dates, CEFR language levels, and clean PDF export. Free, private, browser-based.',
    h1: 'Germany Lebenslauf & CV Builder (A4)',
    intro:
      'Organize a crisp, chronological A4 Lebenslauf or international English CV suited for German employers, research institutes, and startups. Includes DD.MM.YYYY date formatting, German/English label switching, and clear CEFR language level tracking.',
    conventions: [
      'A4 paper (210 × 297 mm) and dot-separated dates (DD.MM.YYYY or MM.YYYY) are standard German conventions.',
      'Explain any notable gaps concisely and keep reverse-chronological career order crystal clear.',
      'List language levels using the European CEFR scale (e.g. German B2, English C1/Fluent).',
      'German traditional applications pair the Lebenslauf with an Anschreiben (cover letter) and key certificates (Zeugnisse).',
    ],
    howToUseSteps: [
      'Choose Deutsch (Lebenslauf) or English (Germany) in Step 1.',
      'Enter your city, optional Bundesland, email, phone (+49), and optional work-permit note.',
      'List Berufserfahrung and Ausbildung cleanly in reverse-chronological order with consistent dot dates.',
      'Add Languages in Skills using CEFR levels (A1–C2 or Native).',
      'Export your structured A4 PDF to pair with your Anschreiben.',
    ],
    practicalExample: {
      title: 'Munich Engineering Lebenslauf Example',
      role: 'Embedded Systems Engineer',
      city: 'Munich, Bavaria',
      summary:
        'Embedded engineer with 5 years developing ISO 26262-compliant C++ firmware for automotive controllers. Improved bench test automation coverage by 42% across 3 vehicle platforms.',
      highlights: [
        'Use DD.MM.YYYY or MM.YYYY consistently across all entries.',
        'Include CEFR levels (e.g. Deutsch: B2, Englisch: C1).',
        'Traditional firms value clarity, precision, and verifiable dates.',
      ],
    },
    countryTips: [
      {
        title: 'CEFR Language Clarity',
        detail: 'Replace vague labels like “intermediate” with recognized European levels (A1, A2, B1, B2, C1, C2).',
      },
      {
        title: 'Traditional vs. Startup Tone',
        detail: 'Mittelstand firms often prefer Deutsch Lebenslauf with Classic styling; Berlin/Munich tech teams welcome English Minimal or Modern PDFs.',
      },
      {
        title: 'No Forced Photo',
        detail: 'Many German employers have moved to photo-free hiring. Including one is strictly optional.',
      },
    ],
    faqs: [
      {
        question: 'Should my German CV be in German or English?',
        answer: 'Match the language of the job description. Use Deutsch (Lebenslauf) for German postings and English for international startup or engineering postings.',
      },
      {
        question: 'Is a photo mandatory on a Lebenslauf?',
        answer: 'No. Under Germany’s General Equal Treatment Act (AGG), photos, birthdates, and marital status are optional.',
      },
      {
        question: 'How should I format dates for Germany?',
        answer: 'DD.MM.YYYY or MM.YYYY (e.g. 03.2022 – Heute) are standard and cleanly readable in German CVs.',
      },
      {
        question: 'How many pages should a Lebenslauf be?',
        answer: 'Typically 1 to 2 A4 pages, or up to 3 pages for senior technical, engineering, or academic roles.',
      },
    ],
  },
  {
    slug: 'france',
    name: 'France',
    shortName: 'France',
    flagCode: 'FR',
    routePath: '/france/resume-builder',
    defaultPaper: 'A4',
    paperOptions: ['A4', 'US Letter'],
    defaultDateFormat: 'DD/MM/YYYY',
    dateFormatOptions: ['DD/MM/YYYY', 'MMM YYYY'],
    defaultLanguage: 'fr-FR',
    languages: [
      { code: 'en-FR', label: 'English (France)', labels: EN_LABELS },
      { code: 'fr-FR', label: 'Français (CV)', note: 'French CV & Lettre de motivation terminology.', labels: FR_LABELS },
    ],
    defaultResumeType: 'cv',
    terminologyLabel: 'CV (France)',
    regionFieldLabel: 'Region (Optional)',
    regionFieldPlaceholder: 'e.g. Île-de-France, Auvergne-Rhône-Alpes',
    showRegionField: true,
    workStatusFieldLabel: 'Work Authorization (Optional)',
    workStatusFieldPlaceholder: 'e.g. EU Citizen / Passeport Talent',
    showWorkStatusField: false,
    recommendedTemplates: ['modern', 'creative', 'classic', 'professional'],
    privacyNote:
      'Photographs, age, and marital status are optional in France. This builder prioritizes skills, education, and career outcomes.',
    editableGuidance:
      'A4 format, DD/MM/YYYY dates, and French/English CV headings serve as helpful starting defaults for corporate, startup, and academic roles in France.',
    seoTitle: 'Free France CV Builder (A4) – Français & English | RajResumeBox',
    seoDescription:
      'Design a polished A4 French CV with Français or English section labels (Profil, Expérience, Formation). Preview live and download PDF free.',
    h1: 'France CV Builder (Français & English, A4)',
    intro:
      'Create a structured, visually balanced A4 CV suited for French companies, Grandes Écoles graduates, research labs, and international startups. Switch cleanly between Français and English headings and pair with a Lettre de motivation.',
    conventions: [
      'French employers strongly favor concise 1-page A4 CVs for early/mid-career roles and 2 pages max for senior/academic profiles.',
      'Pair your CV with a focused Lettre de motivation (cover letter) when applying to formal corporate or university roles.',
      'Highlight Grandes Écoles, Master’s specializations, internships (stages), and language proficiency clearly.',
      'Use clean visual hierarchy and balanced typography without overloading decorative clutter.',
    ],
    howToUseSteps: [
      'Select Français (CV) or English (France) and verify A4 paper size.',
      'Add your name, target role title, city, phone (+33), and email.',
      'Write a crisp Profil Professionnel framing your sector and strengths.',
      'Enter Expérience Professionnelle and Formation with clear French/international dates.',
      'Choose Modern, Creative, or Classic template and download your A4 PDF.',
    ],
    practicalExample: {
      title: 'Paris UX & Product Designer CV Example',
      role: 'Product Designer (UX/UI)',
      city: 'Paris, Île-de-France',
      summary:
        'Product Designer with 5 years crafting bilingual web and mobile experiences across fintech and SaaS. Redesigned onboarding flows that lifted trial activation by 24%.',
      highlights: [
        'One crisp A4 page is strongly preferred across French startups and agencies.',
        'Include language proficiency (Français: Natif, Anglais: C1).',
        'Pair with a tailored Lettre de motivation when requested.',
      ],
    },
    countryTips: [
      {
        title: 'Keep It One Page When Practical',
        detail: 'French recruiters generally prefer an ultra-clear single A4 page for candidates with under 8–10 years of experience.',
      },
      {
        title: 'List Stages & Alternance Clearly',
        detail: 'Early-career applicants should highlight internships (stages) and work-study tracks (alternance) as practical experience.',
      },
      {
        title: 'Match Language to the Posting',
        detail: 'Submit a French CV for French job descriptions and an English CV for international teams.',
      },
    ],
    faqs: [
      {
        question: 'Is a 1-page CV expected in France?',
        answer: 'For students, graduates, and most professionals under 8–10 years of experience, a well-designed 1-page A4 CV is the common standard in France.',
      },
      {
        question: 'Should I include a Lettre de motivation?',
        answer: 'Many French employers and universities still appreciate a short, tailored cover letter alongside your CV. Use our Cover Letter Generator after exporting.',
      },
      {
        question: 'Is a photo required on a French CV?',
        answer: 'No. Including a photo is strictly optional and depends on employer preference and your comfort level.',
      },
      {
        question: 'Can I switch labels to Français?',
        answer: 'Yes. Select “Français (CV)” in Step 1 to automatically localize section titles.',
      },
    ],
  },
  {
    slug: 'uae',
    name: 'UAE',
    shortName: 'UAE',
    flagCode: 'AE',
    routePath: '/uae/resume-builder',
    defaultPaper: 'A4',
    paperOptions: ['A4', 'US Letter'],
    defaultDateFormat: 'DD/MM/YYYY',
    dateFormatOptions: ['DD/MM/YYYY', 'MMM YYYY'],
    defaultLanguage: 'en-AE',
    languages: [
      { code: 'en-AE', label: 'English (UAE)', labels: EN_LABELS },
      {
        code: 'ar-EN',
        label: 'Arabic + English Labels',
        note: 'Bilingual labels for Gulf-region applications.',
        nonLatinNotice:
          'For crisp right-to-left Arabic script inside PDFs, use the Print / Save as PDF option in your browser.',
        labels: AR_LABELS,
      },
    ],
    defaultResumeType: 'cv',
    terminologyLabel: 'UAE Executive / International CV',
    regionFieldLabel: 'Emirate / City Area (Optional)',
    regionFieldPlaceholder: 'e.g. Dubai, Abu Dhabi, Sharjah',
    showRegionField: true,
    workStatusFieldLabel: 'Visa / Work Status (Optional)',
    workStatusFieldPlaceholder: 'e.g. Employment Visa / Golden Visa / Open to Relocate',
    showWorkStatusField: true,
    recommendedTemplates: ['executive', 'professional', 'modern', 'ats'],
    privacyNote:
      'Optional visa/relocation fields are available for UAE hiring convenience; passport numbers, religion, and marital status are never requested.',
    editableGuidance:
      'A4 format, DD/MM/YYYY dates, and English (with optional Arabic labels) are practical starting defaults for Dubai, Abu Dhabi, and regional hubs.',
    seoTitle: 'Free UAE CV Builder (A4) – Dubai & Abu Dhabi Resume | RajResumeBox',
    seoDescription:
      'Create a crisp A4 CV for jobs in Dubai, Abu Dhabi, and across the UAE. Add optional visa status, languages, and certifications, then download PDF free.',
    h1: 'UAE CV Builder (Dubai & Abu Dhabi, A4)',
    intro:
      'Prepare executive-grade A4 CVs tailored for international employers across Dubai, Abu Dhabi, and the wider Gulf region. Includes optional visa/work-status fields, multilingual skills tracking, and English or bilingual Arabic+English section labels.',
    conventions: [
      'A4 paper (210 × 297 mm) is the standard dimension across UAE corporate offices, free zones, and recruitment consultancies.',
      'Optional relocation readiness or visa status (such as “Based in Dubai” or “Open to relocate”) helps recruiters assess timelines.',
      'Highlight regional GCC or international project scope, industry certifications, and spoken languages (English, Arabic, Hindi, etc.).',
      'Keep sensitive numbers (passport ID, Emirates ID) off your CV completely until official onboarding.',
    ],
    howToUseSteps: [
      'Confirm UAE (A4, DD/MM/YYYY) and choose English or Arabic + English labels.',
      'Enter your city/emirate, reachable phone (+971 or international), email, and optional visa/relocation note.',
      'Highlight measurable business, engineering, hospitality, or regional management outcomes.',
      'List industry certifications and spoken languages clearly.',
      'Export a polished Executive or Professional A4 PDF.',
    ],
    practicalExample: {
      title: 'Dubai Regional Finance & Operations CV Example',
      role: 'Senior Financial Analyst',
      city: 'Dubai, UAE',
      summary:
        'ACCA-qualified Financial Analyst with 7 years supporting multi-entity budgeting, VAT compliance, and executive board reporting across GCC and European operations.',
      highlights: [
        'Include optional visa or relocation line (“Based in Dubai / Notice: 30 days”).',
        'Highlight international credentials (ACCA, CPA, PMP, CIPD).',
        'Never include passport or Emirates ID numbers on a public CV.',
      ],
    },
    countryTips: [
      {
        title: 'Show Cross-Cultural & Regional Scope',
        detail: 'UAE employers value experience managing multinational stakeholders, regional vendors, or multi-currency portfolios.',
      },
      {
        title: 'Keep Contact Details Reliable',
        detail: 'Use an email and phone number (with country code) reachable internationally if applying from abroad.',
      },
      {
        title: 'Skip Unnecessary Sensitive IDs',
        detail: 'Leave passport numbers, Emirates ID, religion, and marital status off public resume PDFs.',
      },
    ],
    faqs: [
      {
        question: 'Should I include visa status on my UAE CV?',
        answer: 'It is optional, though concisely noting “Resident in Dubai” or “Golden Visa / Immediate Joiner” can clarify eligibility for hiring teams.',
      },
      {
        question: 'Is Arabic required on a UAE CV?',
        answer: 'Most multinational private-sector roles in Dubai and Abu Dhabi operate in English. Bilingual Arabic/English skills are a strong advantage for government and regional roles.',
      },
      {
        question: 'What paper size works best in the UAE?',
        answer: 'A4 paper (210 × 297 mm) is the standard format across the UAE.',
      },
      {
        question: 'Should I list passport or Emirates ID details?',
        answer: 'No. Share government identification only through secure employer onboarding channels after receiving an offer.',
      },
    ],
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    shortName: 'Singapore',
    flagCode: 'SG',
    routePath: '/singapore/resume-builder',
    defaultPaper: 'A4',
    paperOptions: ['A4', 'US Letter'],
    defaultDateFormat: 'DD/MM/YYYY',
    dateFormatOptions: ['DD/MM/YYYY', 'MMM YYYY'],
    defaultLanguage: 'en-SG',
    languages: [{ code: 'en-SG', label: 'English (Singapore)', labels: EN_UK_LABELS }],
    defaultResumeType: 'resume',
    terminologyLabel: 'Singapore Resume / CV',
    regionFieldLabel: 'District / Region (Optional)',
    regionFieldPlaceholder: 'e.g. Central, East, West',
    showRegionField: false,
    workStatusFieldLabel: 'Work Pass / Residency (Optional)',
    workStatusFieldPlaceholder: 'e.g. Citizen / PR / EP Eligible',
    showWorkStatusField: true,
    recommendedTemplates: ['minimal', 'professional', 'modern', 'ats'],
    privacyNote:
      'Consistent with fair-hiring guidance (TAFEP) in Singapore, avoid NRIC numbers, photos, age, race, religion, or marital status.',
    editableGuidance:
      'A4 paper, English, and DD/MM/YYYY dates reflect common Singapore hiring standards. Adjust any optional field to suit the role.',
    seoTitle: 'Free Singapore Resume Builder (A4) – Tech & Finance | RajResumeBox',
    seoDescription:
      'Build concise A4 resumes for Singapore employers in tech, finance, and regional APAC hubs. Clean TAFEP-friendly defaults and instant free PDF export.',
    h1: 'Singapore Resume Builder (A4 Format)',
    intro:
      'Create sharp, concise A4 resumes designed for Singapore’s competitive tech, finance, biotech, and APAC headquarters ecosystem. Emphasizes quantifiable regional outcomes, clean layout hierarchy, and fair-hiring privacy defaults.',
    conventions: [
      'A4 paper (210 × 297 mm) is universal in Singapore.',
      'Fair-hiring guidelines advise against listing NRIC/FIN numbers, age, date of birth, race, religion, or photos.',
      'Keep resumes focused and concise (1–2 A4 pages) with strong numerical impact and regional APAC project scope.',
      'Clearly specify spoken/written languages (e.g. English, Mandarin, Malay, Tamil) when relevant to client-facing roles.',
    ],
    howToUseSteps: [
      'Keep Singapore (A4, DD/MM/YYYY, English) selected in Step 1.',
      'Enter your name, title, +65/international phone, email, and LinkedIn URL—never include NRIC.',
      'Lead with a tight 2–3 line professional profile focusing on regional results.',
      'Add quantified achievements, software stack, and multilingual proficiency.',
      'Export a Minimal, Professional, or ATS-Friendly A4 PDF.',
    ],
    practicalExample: {
      title: 'Singapore Regional Marketing Manager Example',
      role: 'APAC Growth Marketing Manager',
      city: 'Singapore',
      summary:
        'Growth marketer with 6 years scaling B2B demand across Singapore, Malaysia, and Australia. Reduced paid acquisition cost by 31% while expanding qualified pipeline by SGD $3.5M.',
      highlights: [
        'Highlight APAC multi-market ownership and cross-functional teams.',
        'Omit NRIC/FIN, photo, age, and marital status completely.',
        'Include optional work eligibility only when helpful.',
      ],
    },
    countryTips: [
      {
        title: 'Fair-Hiring Privacy',
        detail: 'TAFEP guidance encourages merit-based screening—focus on capabilities, outcomes, and verified credentials.',
      },
      {
        title: 'Quantify APAC Impact',
        detail: 'Because Singapore hosts regional hubs, specify markets covered, currencies managed, and cross-border collaboration.',
      },
      {
        title: 'Crisp One-to-Two Page Format',
        detail: 'Busy hiring managers appreciate tight bullets over dense narrative paragraphs.',
      },
    ],
    faqs: [
      {
        question: 'Should I put my NRIC or FIN number on a Singapore resume?',
        answer: 'No. Never include NRIC/FIN numbers on a resume due to personal data protection rules (PDPA).',
      },
      {
        question: 'Is a photo needed on a resume in Singapore?',
        answer: 'No. Photos, age, race, and marital status are generally excluded in line with fair employment practices.',
      },
      {
        question: 'What page size should I use for Singapore?',
        answer: 'A4 paper (210 × 297 mm) is standard across Singapore.',
      },
      {
        question: 'Can I mention regional languages?',
        answer: 'Yes. Use Skills → Languages to clearly list proficiency in English, Mandarin, Malay, Tamil, Japanese, or other business languages.',
      },
    ],
  },
  {
    slug: 'japan',
    name: 'Japan',
    shortName: 'Japan',
    flagCode: 'JP',
    routePath: '/japan/resume-builder',
    defaultPaper: 'A4',
    paperOptions: ['A4', 'US Letter'],
    defaultDateFormat: 'YYYY/MM/DD',
    dateFormatOptions: ['YYYY/MM/DD', 'YYYY-MM-DD', 'MMM YYYY'],
    defaultLanguage: 'en-JP',
    languages: [
      { code: 'en-JP', label: 'English (Japan / Intl)', labels: EN_LABELS },
      {
        code: 'ja-JP',
        label: '日本語ラベル (Rirekisho / 履歴書)',
        note: 'Japanese headings suited to Rirekisho (履歴書) and Shokumu Keirekisho (職務経歴書) structure.',
        nonLatinNotice:
          'For crisp Japanese kanji/kana glyphs inside your PDF, click Print / Save as PDF in your browser.',
        labels: JP_LABELS,
      },
    ],
    defaultResumeType: 'rirekisho',
    terminologyLabel: 'Rirekisho (履歴書) / English Resume',
    regionFieldLabel: 'Prefecture (Optional)',
    regionFieldPlaceholder: 'e.g. Tokyo, Osaka, Kanagawa',
    showRegionField: true,
    workStatusFieldLabel: 'Visa Status / JLPT Level (Optional)',
    workStatusFieldPlaceholder: 'e.g. Engineer Visa / JLPT N2',
    showWorkStatusField: true,
    recommendedTemplates: ['classic', 'minimal', 'professional', 'ats'],
    privacyNote:
      'International tech and multinational companies in Japan generally follow photo-free English resumes; traditional domestic Rirekisho formats differ by employer.',
    editableGuidance:
      'A4 size, YYYY/MM/DD date format, and English/Japanese (Rirekisho) labels provide helpful starting defaults. Confirm whether your target company wants a Rirekisho, Shokumu Keirekisho, or English resume.',
    seoTitle: 'Free Japan Resume & Rirekisho (履歴書) Builder (A4) | RajResumeBox',
    seoDescription:
      'Create an A4 English resume or Japanese Rirekisho-style CV with YYYY/MM/DD dates, JLPT language notes, and printable Unicode PDF support. Free and private.',
    h1: 'Japan Resume & Rirekisho (履歴書) Builder',
    intro:
      'Build clean A4 resumes for international roles, tech teams, and bilingual hiring in Japan. Supports YYYY/MM/DD date conventions, optional Prefecture and Visa/JLPT fields, and switching between English and Japanese (履歴書 / 職務経歴書) section labels.',
    conventions: [
      'A4 paper (210 × 297 mm) is the standard dimension for international English resumes and Shokumu Keirekisho in Japan.',
      'Japanese dates commonly follow Year/Month/Day order (YYYY/MM/DD or YYYY/MM).',
      'List Japanese (e.g. JLPT N2 / Business) and English proficiency levels explicitly inside Skills → Languages.',
      'Traditional Japanese companies often request two separate documents: a standardized Rirekisho (summary form) and a Shokumu Keirekisho (detailed work history).',
    ],
    howToUseSteps: [
      'Select English (Japan / Intl) or 日本語ラベル (Rirekisho / 履歴書) in Step 1.',
      'Add City, optional Prefecture (e.g. Tokyo), and optional Visa/JLPT level.',
      'Present employment history chronologically with clear roles, responsibilities, and measurable outcomes.',
      'Specify spoken and written proficiency for English and Japanese clearly.',
      'For English resumes click Download PDF; for Japanese kanji/kana use Print / Save as PDF for crisp font output.',
    ],
    practicalExample: {
      title: 'Tokyo Bilingual Software Engineer Example',
      role: 'Backend Software Engineer',
      city: 'Tokyo, Japan',
      summary:
        'Backend Engineer with 5 years scaling Go and PostgreSQL services for fintech teams in Tokyo. Holds JLPT N2 certification and collaborates smoothly across English and Japanese product squads.',
      highlights: [
        'Format dates clearly in Year-first order (YYYY/MM/DD or YYYY/MM).',
        'Include JLPT certification level under Certifications or Languages.',
        'Use Print / Save as PDF when exporting Japanese characters.',
      ],
    },
    countryTips: [
      {
        title: 'Clarify Japanese & English Fluency',
        detail: 'Recruiters in Japan look immediately for JLPT level (N1–N5) or practical business fluency notes.',
      },
      {
        title: 'Use Browser Print for Kanji PDFs',
        detail: 'Browser Print / Save as PDF preserves crisp system CJK fonts automatically with zero missing-glyph boxes.',
      },
      {
        title: 'Understand Rirekisho vs. Resume',
        detail: 'Multinational tech firms accept a modern A4 English resume, whereas traditional firms may supply a specific Rirekisho template.',
      },
    ],
    faqs: [
      {
        question: 'How do I export a Japanese-language resume PDF with crisp kanji?',
        answer: 'Click “Print / Save as PDF” in Step 12 and select “Save as PDF” in your browser dialog so native Japanese system fonts render accurately.',
      },
      {
        question: 'What is the difference between Rirekisho and Shokumu Keirekisho?',
        answer: 'Rirekisho is a concise personal/history sheet, while Shokumu Keirekisho details your career accomplishments, projects, and technical skills—similar to an international resume.',
      },
      {
        question: 'Should I list my JLPT level?',
        answer: 'Yes, if applicable. Adding JLPT level (e.g. N2 or N1) helps bilingual recruiters understand your workplace communication level immediately.',
      },
      {
        question: 'What paper size is best for Japan?',
        answer: 'A4 paper is widely preferred for international resumes and modern career histories.',
      },
    ],
  },
];

export function getCountryResumeConfig(slug: string): CountryResumeConfig | undefined {
  return COUNTRY_RESUME_CONFIGS.find((c) => c.slug === slug);
}

export function getActiveLabels(config: CountryResumeConfig, languageCode: string): LocalizedSectionLabels {
  const found = config.languages.find((l) => l.code === languageCode);
  return found ? found.labels : config.languages[0]?.labels || EN_LABELS;
}

export function getLanguageOption(config: CountryResumeConfig, languageCode: string) {
  return config.languages.find((l) => l.code === languageCode) || config.languages[0];
}

export const DEFAULT_COUNTRY_SLUG: CountryCodeSlug = 'india';

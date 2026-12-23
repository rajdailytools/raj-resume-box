import { getCategoryBySlug } from './categories';
import { COUNTRIES } from './countries';

export type ToolType = 'builder' | 'generator' | 'checker' | 'formatter' | 'planner';

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolExample {
  title: string;
  scenario: string;
  snippet: string;
}

export interface ToolMeta {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  categorySlug: string;
  toolType: ToolType;
  icon: string;
  popular?: boolean;
  featured?: boolean;
  recentlyAdded?: boolean;
  countries: string[];
  keywords: string[];
  seoTitle: string;
  seoDescription: string;
  howToUse: string[];
  example: ToolExample;
  benefits: string[];
  faqs: ToolFaq[];
  relatedSlugs: string[];
}

const ALL_COUNTRIES = COUNTRIES.map((c) => c.slug);

export const TOOLS: ToolMeta[] = [
  {
    id: 'resume-builder',
    slug: 'resume-builder',
    name: 'Resume Builder',
    shortDescription:
      'Create a complete, job-ready resume with multiple professional templates, live preview, section controls, and instant PDF export.',
    categorySlug: 'resume-builder-tools',
    toolType: 'builder',
    icon: 'FileText',
    popular: true,
    featured: true,
    countries: ALL_COUNTRIES,
    keywords: ['resume', 'builder', 'pdf resume', 'cv', 'templates', 'job application', 'work history'],
    seoTitle: 'Free Online Resume Builder with PDF Export | RajResumeBox',
    seoDescription:
      'Build a structured professional resume online with multiple clean templates, real-time preview, custom sections, and instant browser-side PDF download.',
    howToUse: [
      'Select a template style and accent color that fits your industry.',
      'Enter your personal details, professional summary, work history, education, and skills.',
      'Add optional projects, certifications, languages, and references using repeatable cards.',
      'Review formatting in the live document preview and toggle sections on or off as needed.',
      'Export a clean PDF directly or use Print to save your exact visual layout.',
    ],
    example: {
      title: 'Product Operations Manager Resume Header & Impact Bullet',
      scenario: 'Mid-career candidate applying for an operations role at a SaaS company.',
      snippet:
        'Aarav Mehta — Product Operations Manager | Bengaluru, India\n• Streamlined quarterly release intake across 5 engineering squads, cutting launch cycle time by 22%.\n• Built cross-functional onboarding playbooks adopted by 40+ customer-facing specialists.',
    },
    benefits: [
      'Four distinct, recruiter-friendly templates with balanced typography and clean spacing.',
      'Real-time side-by-side preview updates instantly as you type.',
      'Complete section coverage including projects, certifications, languages, and references.',
      'Browser-local PDF export and print support with zero account registration or server uploads.',
    ],
    faqs: [
      {
        question: 'Is my personal resume information uploaded to a server?',
        answer:
          'No. Everything you type stays inside your browser session and optional local draft storage. No personal resume data is transmitted externally.',
      },
      {
        question: 'Can I switch templates after filling out my details?',
        answer:
          'Yes. Switching between Executive Navy, Classic Editorial, Modern Split, and ATS Minimalist updates your live preview immediately without losing your inputs.',
      },
      {
        question: 'How should I save my finished resume as a PDF?',
        answer:
          'Use the Download PDF button for instant vector PDF generation, or click Print / Save PDF to print the exact styled layout directly via your browser print dialog.',
      },
    ],
    relatedSlugs: ['ats-resume-checker', 'resume-template-customizer', 'cover-letter-generator', 'cv-maker'],
  },
  {
    id: 'fresher-resume-builder',
    slug: 'fresher-resume-builder',
    name: 'Fresher Resume Builder',
    shortDescription:
      'Build an entry-level resume focused on academic strengths, capstone projects, certifications, and core skills for candidates without prior full-time jobs.',
    categorySlug: 'resume-builder-tools',
    toolType: 'builder',
    icon: 'GraduationCap',
    popular: true,
    featured: true,
    countries: ['india', 'usa', 'uk', 'canada', 'australia', 'singapore'],
    keywords: ['fresher', 'graduate', 'entry level', 'no experience', 'college resume', 'campus placement'],
    seoTitle: 'Fresher Resume Builder for Graduates & Entry-Level Jobs | RajResumeBox',
    seoDescription:
      'Create a strong fresher resume without full-time experience. Highlight education, capstone projects, certifications, and skills with live preview and PDF export.',
    howToUse: [
      'Enter your contact information, portfolio or GitHub link, and target entry-level role.',
      'Write a concise career objective focused on what you bring to the employer.',
      'Highlight your degree, GPA or academic honors, and relevant coursework at the top.',
      'Detail academic or personal projects, certifications, and extracurricular leadership.',
      'Preview the graduate-first layout and download your resume as a clean PDF.',
    ],
    example: {
      title: 'Computer Science Graduate Resume Snapshot',
      scenario: 'Final-year B.Tech student preparing for campus placement drives.',
      snippet:
        'Riya Sharma — Entry-Level Software Developer\nEducation: B.Tech in Computer Science, NIT Bhopal (CGPA: 8.6/10)\nProject: Campus Library Reservation Portal — Built with React and PostgreSQL; reduced manual desk queue logs during exam week.',
    },
    benefits: [
      'Education-first structure designed specifically for recent graduates and first-time job seekers.',
      'Dedicated blocks for capstone projects, coursework, workshops, and academic achievements.',
      'Prevents awkward empty work-history gaps by emphasizing demonstrable skills and output.',
      'Instant live preview and one-click PDF export ready for campus placements and job portals.',
    ],
    faqs: [
      {
        question: 'What should I include if I have never held a full-time job?',
        answer:
          'Lead with your education, relevant coursework, hands-on academic or self-initiated projects, certifications, hackathons, and campus leadership roles.',
      },
      {
        question: 'How long should a fresher resume be?',
        answer:
          'A focused one-page resume is strongly recommended for fresh graduates so recruiters can scan your education, skills, and project results quickly.',
      },
      {
        question: 'Can I include a summer training or short internship?',
        answer:
          'Yes. You can add short internships, industrial training, or volunteer roles in the optional Training & Experience section.',
      },
    ],
    relatedSlugs: ['internship-resume-builder', 'resume-objective-generator', 'resume-skills-generator', 'interview-introduction-generator'],
  },
  {
    id: 'experienced-resume-builder',
    slug: 'experienced-resume-builder',
    name: 'Experienced Resume Builder',
    shortDescription:
      'Craft an impact-driven resume for mid-level, senior, and leadership roles emphasizing measurable career achievements and core competencies.',
    categorySlug: 'resume-builder-tools',
    toolType: 'builder',
    icon: 'Briefcase',
    popular: true,
    countries: ALL_COUNTRIES,
    keywords: ['experienced', 'senior resume', 'executive', 'professional resume', 'career history', 'achievements'],
    seoTitle: 'Experienced Resume Builder for Senior Professionals | RajResumeBox',
    seoDescription:
      'Design a high-impact experienced professional resume highlighting leadership scope, measurable business outcomes, career progression, and executive summary.',
    howToUse: [
      'Complete your executive header with your target seniority level and professional links.',
      'Draft a results-focused executive summary and core leadership competencies.',
      'Log your employment history in reverse chronological order with quantified bullet outcomes.',
      'Add major cross-functional initiatives, board certifications, or industry awards.',
      'Review visual hierarchy in live preview and export as a crisp multi-page PDF.',
    ],
    example: {
      title: 'Senior Finance Manager Experience Entry',
      scenario: 'Professional with 8+ years of FP&A experience applying for a Director role.',
      snippet:
        'Senior Finance Manager — Meridian Logistics (2021 – Present)\n• Directed annual operating budgets exceeding $42M across 6 regional hubs.\n• Automated monthly variance reporting, cutting close cycles from 11 business days to 5.',
    },
    benefits: [
      'Prioritizes executive summary, leadership scope, and quantified experience above education.',
      'Clean typography and generous margins built to support detailed multi-role histories.',
      'Includes dedicated space for strategic initiatives, key metrics, and professional credentials.',
      'Exports clean, selectable text PDFs without watermarks or subscription locks.',
    ],
    faqs: [
      {
        question: 'How many years of experience should I list on a senior resume?',
        answer:
          'Focus detailed bullets on the last 10 to 12 years of relevant roles, summarizing earlier positions briefly to keep the narrative tight.',
      },
      {
        question: 'Should experienced professionals include a career objective?',
        answer:
          'No. Experienced candidates benefit far more from a concise 3-line Executive Summary highlighting domain expertise and measurable results.',
      },
      {
        question: 'Does the builder support two-page resumes?',
        answer:
          'Yes. The structured PDF export automatically adds clean page breaks when your work history spans multiple pages.',
      },
    ],
    relatedSlugs: ['resume-summary-generator', 'work-experience-generator', 'ats-resume-checker', 'linkedin-headline-generator'],
  },
  {
    id: 'internship-resume-builder',
    slug: 'internship-resume-builder',
    name: 'Internship Resume Builder',
    shortDescription:
      'Create a targeted student resume for summer internships, co-ops, and research assistantships with coursework, projects, and availability.',
    categorySlug: 'resume-builder-tools',
    toolType: 'builder',
    icon: 'BookMarked',
    countries: ['india', 'usa', 'uk', 'canada', 'australia', 'germany', 'singapore'],
    keywords: ['internship', 'student resume', 'co-op', 'university', 'coursework', 'undergraduate'],
    seoTitle: 'Internship Resume Builder for College Students | RajResumeBox',
    seoDescription:
      'Build a standout student internship resume showcasing expected graduation, coursework, technical projects, campus clubs, and availability in minutes.',
    howToUse: [
      'Enter your student contact info, university email, and portfolio or GitHub URL.',
      'Specify your target internship season, role focus, and expected graduation date.',
      'Add relevant university coursework, GPA, and notable academic honors.',
      'Document hands-on projects, lab work, hackathons, and student organization roles.',
      'Preview the one-page student layout and download your PDF before applying.',
    ],
    example: {
      title: 'Undergraduate Data Analytics Intern Entry',
      scenario: 'Junior-year Economics & Data Science student applying for a summer internship.',
      snippet:
        'Karan Verma — Data Analytics Intern Candidate | Expected Graduation: May 2027\nRelevant Coursework: Econometrics, SQL Databases, Applied Statistics, Data Visualization\nCampus Project: Transit Ridership Forecast — Analyzed 120k public transit records in Python to model peak demand.',
    },
    benefits: [
      'Highlights expected graduation date, relevant coursework, and availability upfront.',
      'Built around project portfolios, student clubs, and hackathon outcomes rather than senior job titles.',
      'Keeps formatting tight and scannable for busy campus recruiters and internship coordinators.',
      '100% browser-based with instant preview, print, and PDF download.',
    ],
    faqs: [
      {
        question: 'Should I include my expected graduation month and year?',
        answer:
          'Yes. Internship recruiters rely on your expected graduation date to verify eligibility for summer, winter, or co-op programs.',
      },
      {
        question: 'What if I only have class projects to showcase?',
        answer:
          'Class projects are valuable for internship applications. Describe the problem solved, the tools used, and the outcome clearly.',
      },
      {
        question: 'Should I list my GPA on an internship resume?',
        answer:
          'Include your GPA if it is strong (generally 3.3/4.0 or 7.5/10 and above) or if the internship posting specifically requests it.',
      },
    ],
    relatedSlugs: ['fresher-resume-builder', 'cover-letter-generator', 'resume-objective-generator', 'job-application-email-generator'],
  },
  {
    id: 'cv-maker',
    slug: 'cv-maker',
    name: 'CV Maker',
    shortDescription:
      'Generate a comprehensive Curriculum Vitae covering career history, education, achievements, memberships, languages, and references.',
    categorySlug: 'cv-maker-tools',
    toolType: 'builder',
    icon: 'BookOpen',
    popular: true,
    featured: true,
    countries: ALL_COUNTRIES,
    keywords: ['cv', 'curriculum vitae', 'cv maker', 'international cv', 'europass style', 'professional cv'],
    seoTitle: 'Free Online CV Maker with Templates & PDF Download | RajResumeBox',
    seoDescription:
      'Create a complete Curriculum Vitae online with structured career history, qualifications, achievements, memberships, and instant browser-side PDF download.',
    howToUse: [
      'Choose a clean CV template designed for multi-section career documentation.',
      'Fill in your personal profile, contact information, and professional biography.',
      'Record your full career chronology, academic qualifications, and core competencies.',
      'Include professional memberships, awards, languages, and referee contact details.',
      'Inspect the live formatted CV and export directly to PDF or print.',
    ],
    example: {
      title: 'International Healthcare Administrator CV Profile',
      scenario: 'Experienced clinical operations lead applying for roles across the UK and Europe.',
      snippet:
        'Dr. Neha Kulkarni — Healthcare Operations Lead | London, UK\nProfile: Clinical administration specialist with 9 years managing multi-site hospital compliance, staffing models, and patient throughput initiatives.\nMemberships: Fellow, Institute of Healthcare Management (IHM).',
    },
    benefits: [
      'Designed for thorough Curriculum Vitae formatting common across Europe, Asia, and international hiring.',
      'Supports extended sections including professional associations, awards, languages, and referees.',
      'Live multi-section preview keeps headings, dates, and spacing crisp across pages.',
      'Exports cleanly as a PDF directly on your device with no sign-up walls.',
    ],
    faqs: [
      {
        question: 'How is a CV different from a standard resume?',
        answer:
          'A resume is typically a concise 1–2 page summary tailored to a single job, while a Curriculum Vitae (CV) provides a comprehensive record of career history, qualifications, memberships, and achievements.',
      },
      {
        question: 'Should I list full reference details on my CV?',
        answer:
          'You can list named referees with permission, or include a clean "References available upon request" line depending on regional norms.',
      },
      {
        question: 'Can I save my CV draft locally to edit later?',
        answer:
          'Yes. You can export your CV data as a local JSON backup file and reload it anytime in the same browser without cloud accounts.',
      },
    ],
    relatedSlugs: ['academic-cv-builder', 'resume-builder', 'job-application-letter-generator', 'reference-letter-generator'],
  },
  {
    id: 'academic-cv-builder',
    slug: 'academic-cv-builder',
    name: 'Academic CV Builder',
    shortDescription:
      'Build scholarly Curriculum Vitae for researchers, PhD candidates, and faculty with publications, conferences, grants, and teaching records.',
    categorySlug: 'cv-maker-tools',
    toolType: 'builder',
    icon: 'Library',
    countries: ['india', 'usa', 'uk', 'canada', 'australia', 'germany', 'france', 'japan'],
    keywords: ['academic cv', 'phd', 'researcher', 'faculty', 'publications', 'grants', 'university'],
    seoTitle: 'Academic CV Builder for Researchers, PhDs & Faculty | RajResumeBox',
    seoDescription:
      'Create a structured academic CV featuring research interests, peer-reviewed publications, conference talks, grants, teaching history, and ORCID links.',
    howToUse: [
      'Add your academic title, department, institution, ORCID or Google Scholar links, and research interests.',
      'Enter graduate and undergraduate degrees along with dissertation or thesis titles and advisors.',
      'List peer-reviewed publications, working papers, and conference presentations.',
      'Document teaching experience, research grants, fellowships, and academic committee service.',
      'Preview the scholarly typography and export your complete Academic CV to PDF.',
    ],
    example: {
      title: 'Doctoral Researcher Academic CV Excerpt',
      scenario: 'Postdoctoral fellowship applicant in Computational Biology.',
      snippet:
        'Ananya Deshmukh, Ph.D. — Computational Biology | ORCID: 0000-0002-1825-0097\nDissertation: "Graph-Based Protein Folding Approximations under Low-Data Regimes" (Advisor: Prof. R. Subramanian)\nSelected Publication: Deshmukh, A., & Rao, S. (2025). Scalable Motif Discovery. Journal of Bioinformatics, 41(3), 112–126.',
    },
    benefits: [
      'Purpose-built academic taxonomy: Publications, Grants, Teaching, Conferences, and Academic Service.',
      'Supports thesis/dissertation titles, advisor attribution, and scholarly profile identifiers.',
      'Formal serif-inspired and structured scholarly layouts respected by university review committees.',
      'Clean multi-page PDF pagination without cutting section headers awkwardly.',
    ],
    faqs: [
      {
        question: 'In what order should sections appear on an Academic CV?',
        answer:
          'Academic CVs typically lead with Education and Research Interests, followed by Publications, Grants/Awards, Teaching Experience, Presentations, and Academic Service.',
      },
      {
        question: 'Is there a page limit for an Academic CV?',
        answer:
          'Unlike corporate resumes, Academic CVs grow with your scholarly output and commonly span 3 to 6+ pages.',
      },
      {
        question: 'Can I include preprints or manuscripts under review?',
        answer:
          'Yes. You can label entries clearly as "Published", "In Press", or "Under Review" within the Publications section.',
      },
    ],
    relatedSlugs: ['cv-maker', 'professional-bio-generator', 'reference-letter-generator', 'resume-pdf-exporter'],
  },
  {
    id: 'resume-template-customizer',
    slug: 'resume-template-customizer',
    name: 'Resume Template Customizer',
    shortDescription:
      'Compare clean executive, classic editorial, modern split, and minimalist resume layouts live with custom accent colors, fonts, spacing, and PDF export.',
    categorySlug: 'resume-templates',
    toolType: 'formatter',
    icon: 'Layers',
    popular: true,
    featured: true,
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['resume templates', 'template customizer', 'layout', 'design', 'modern resume', 'minimalist'],
    seoTitle: 'Free Resume Template Customizer & Live Preview | RajResumeBox',
    seoDescription:
      'Preview and customize clean executive, classic, modern two-column, and minimalist resume templates with custom colors, typography, and PDF download.',
    howToUse: [
      'Pick one of four clean, structured template layouts from the top gallery strip.',
      'Choose a brand accent color, font family pairing, and page density (Compact, Standard, or Airy).',
      'Edit the sample header, summary, experience, education, and skills fields to test your real content.',
      'Compare how your content wraps across A4 or US Letter page proportions in real time.',
      'Export your customized layout directly as a PDF or open the full Resume Builder to add more sections.',
    ],
    example: {
      title: 'Modern Split Layout Preset',
      scenario: 'Product designer previewing a Royal Purple two-column resume style.',
      snippet:
        'Template: Modern Split · Accent: Royal Purple (#6D28D9) · Paper: A4 · Density: Balanced\nLeft Rail: Contact, Skills, Tools, Languages\nMain Column: Professional Summary, Work Experience, Selected Projects, Education',
    },
    benefits: [
      'Instant side-by-side layout switching without losing any text you entered.',
      'Fine-tune accent colors, font style, paper size (A4 / US Letter), and vertical spacing.',
      'Clean CSS/print geometry keeps lines readable on both screen and paper.',
      'Free browser-local PDF export with zero watermarks or forced account creation.',
    ],
    faqs: [
      {
        question: 'Are these templates easy to read on screen and in print?',
        answer:
          'Yes. Every preset uses clear typography, balanced margins, strong contrast ratios, and restrained color accents so the content stays front and center.',
      },
      {
        question: 'Which template should I pick for traditional or conservative industries?',
        answer:
          'Classic Editorial or ATS Minimalist works best for banking, legal, healthcare, government, and traditional engineering roles.',
      },
      {
        question: 'Can I switch between A4 and US Letter page previews?',
        answer:
          'Yes. Use the Page Size toggle to match regional expectations for India/UK/Europe (A4) or USA/Canada (US Letter).',
      },
    ],
    relatedSlugs: ['resume-builder', 'resume-format-generator', 'resume-pdf-exporter', 'ats-resume-checker'],
  },
  {
    id: 'cover-letter-generator',
    slug: 'cover-letter-generator',
    name: 'Cover Letter Generator',
    shortDescription:
      'Generate customized, role-specific cover letters aligned to the job title, company, your core skills, and standout achievements.',
    categorySlug: 'cover-letter-tools',
    toolType: 'generator',
    icon: 'Mail',
    popular: true,
    featured: true,
    countries: ALL_COUNTRIES,
    keywords: ['cover letter', 'application letter', 'hiring manager', 'job search', 'letter generator'],
    seoTitle: 'Free Cover Letter Generator with PDF & Print Export | RajResumeBox',
    seoDescription:
      'Generate tailored, professional cover letters customized with your job title, company name, skills, and achievements. Edit live and download as PDF or TXT.',
    howToUse: [
      'Enter your contact information, target job title, company name, and hiring manager name.',
      'Select your experience level and preferred writing tone (Professional, Enthusiastic, Executive, or Concise).',
      'List your core skills, one concrete achievement, and why the company interests you.',
      'Click Generate Cover Letter and fine-tune any sentence directly inside the editable preview.',
      'Copy the letter, download as a formatted PDF or TXT file, or print directly.',
    ],
    example: {
      title: 'UX Designer Cover Letter Opening',
      scenario: 'Mid-level designer applying to a fintech product team.',
      snippet:
        'Dear Hiring Team at FinBridge,\n\nI am writing to apply for the Senior UX Designer position at FinBridge. Over the past five years, I have led design systems and onboarding redesigns that improved self-serve activation by 31%, and I admire FinBridge’s commitment to transparent financial tools.',
    },
    benefits: [
      'Adapts letter structure to your chosen tone and seniority level without robotic filler.',
      'Fully editable document preview lets you personalize company research before exporting.',
      'Generates cleanly formatted letterhead PDFs that match standard corporate expectations.',
      'Works completely offline in your browser with instant copy, print, and download controls.',
    ],
    faqs: [
      {
        question: 'How long should a strong cover letter be?',
        answer:
          'Aim for 250 to 380 words across three to four focused paragraphs—enough to show specific fit without repeating your entire resume.',
      },
      {
        question: 'What if I do not know the hiring manager’s name?',
        answer:
          'Leave the Hiring Manager field blank and the generator automatically uses a polished "Dear Hiring Team" salutation.',
      },
      {
        question: 'Can I edit the generated cover letter before downloading?',
        answer:
          'Yes. The preview panel includes an inline edit mode so every sentence can be customized before copying or exporting to PDF.',
      },
    ],
    relatedSlugs: ['cover-letter-formatter', 'job-application-letter-generator', 'job-application-email-generator', 'resume-builder'],
  },
  {
    id: 'cover-letter-formatter',
    slug: 'cover-letter-formatter',
    name: 'Cover Letter Formatter',
    shortDescription:
      'Turn any rough cover letter draft into a crisp, properly spaced business letterhead document with clean margins, date block, and PDF export.',
    categorySlug: 'cover-letter-tools',
    toolType: 'formatter',
    icon: 'FileText',
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['cover letter format', 'letterhead', 'business letter', 'pdf cover letter', 'spacing'],
    seoTitle: 'Cover Letter Formatter & Letterhead PDF Tool | RajResumeBox',
    seoDescription:
      'Format existing cover letter drafts into crisp executive, classic, or modern letterhead layouts with live word count and instant browser-local PDF export.',
    howToUse: [
      'Enter your sender header details, contact links, date, and optional recipient block.',
      'Paste your existing cover letter paragraphs into the text box.',
      'Select a visual header style (Royal Band, Classic Rule, or Minimal Line) and accent color.',
      'Inspect live word count, reading time, and paragraph spacing inside the formatted preview.',
      'Download as a print-ready PDF, copy the clean formatted text, or print directly.',
    ],
    example: {
      title: 'Clean Business Letterhead Layout',
      scenario: 'Applicant styling an existing plain-text draft to match their resume.',
      snippet:
        'ROHAN VERMA | Senior Data Engineer\nrohan.verma@example.com · +91 98XXX XXXXX · Pune, India\n\nDecember 2026\nHiring Manager, Analytics Platform Team\nDear Hiring Manager, ...',
    },
    benefits: [
      'Gives plain-text drafts consistent margins, alignment, and recruiter-friendly letterhead styling.',
      'Multiple visual header templates let you match your cover letter aesthetic with your resume.',
      'Tracks word count and paragraph pacing to keep letters concise and readable.',
      '100% browser-based export with no account or server uploads required.',
    ],
    faqs: [
      {
        question: 'Should my cover letter style match my resume header?',
        answer:
          'Yes. Using the same accent color and clean typographic hierarchy across both documents creates a cohesive application package.',
      },
      {
        question: 'Does this tool rewrite my words?',
        answer:
          'No. It preserves your exact message while organizing header details, dates, margins, and typography into a polished business letter format.',
      },
      {
        question: 'What page size should I choose when saving?',
        answer:
          'Choose A4 for India, UK, Europe, Australia, UAE, Singapore, and Japan, or US Letter for the United States and Canada.',
      },
    ],
    relatedSlugs: ['cover-letter-generator', 'job-application-letter-generator', 'resume-template-customizer', 'resume-pdf-exporter'],
  },
  {
    id: 'job-application-letter-generator',
    slug: 'job-application-letter-generator',
    name: 'Job Application Letter Generator',
    shortDescription:
      'Draft formal job application letters complete with subject line, vacancy reference, qualifications summary, and enclosure checklist.',
    categorySlug: 'cover-letter-tools',
    toolType: 'generator',
    icon: 'FileSignature',
    countries: ['india', 'uk', 'germany', 'france', 'uae', 'singapore', 'japan'],
    keywords: ['job application letter', 'formal application', 'vacancy', 'enclosures', 'employment letter'],
    seoTitle: 'Formal Job Application Letter Generator | RajResumeBox',
    seoDescription:
      'Write formal job application letters with proper business formatting, subject lines, job reference IDs, enclosures, and PDF export on RajResumeBox.',
    howToUse: [
      'Fill in sender details, recipient title, organization name, and office address.',
      'Enter the advertised position title, optional vacancy reference number, and where you saw the listing.',
      'Summarize your highest qualification, relevant experience, and earliest joining availability.',
      'Select enclosed documents (Resume, Academic Transcripts, Portfolio, or Certificates).',
      'Generate, review in formal business letter preview, and download as PDF or TXT.',
    ],
    example: {
      title: 'Formal Civil Engineer Application Subject & Closing',
      scenario: 'Candidate submitting a formal application to an infrastructure agency.',
      snippet:
        'Subject: Application for the Position of Junior Civil Engineer (Ref: INF-2026-14)\n\nWith a B.E. in Civil Engineering and two years supervising structural inspections, I respectfully submit my application and enclosed credentials for your consideration.',
    },
    benefits: [
      'Follows formal business correspondence structure preferred by public agencies, banks, schools, and large enterprises.',
      'Automatically formats subject lines, job reference numbers, and enclosure lists.',
      'Provides immediate editing, plain-text copy, print layout, and crisp PDF export.',
      'Zero external data collection—your personal address and phone remain strictly on your device.',
    ],
    faqs: [
      {
        question: 'How does a job application letter differ from a cover letter?',
        answer:
          'A job application letter follows a stricter formal business format with a formal subject line, recipient address block, and explicit list of enclosed credentials, often required for government, academic, or traditional corporate postings.',
      },
      {
        question: 'What should I include in the Enclosures section?',
        answer:
          'List only the documents you are actually attaching, such as your Resume/CV, portfolio link, degree certificates, or reference letters.',
      },
      {
        question: 'Can I send this letter by email instead of printing it?',
        answer:
          'Yes. You can copy the clean text directly into an email body or attach the generated PDF as a formal application document.',
      },
    ],
    relatedSlugs: ['cover-letter-generator', 'cover-letter-formatter', 'job-application-email-generator', 'reference-letter-generator'],
  },
  {
    id: 'resume-summary-generator',
    slug: 'resume-summary-generator',
    name: 'Resume Summary Generator',
    shortDescription:
      'Generate crisp, impact-oriented professional resume summaries tailored to your role, years of experience, core skills, and key achievements.',
    categorySlug: 'resume-writing-tools',
    toolType: 'generator',
    icon: 'AlignLeft',
    popular: true,
    countries: ALL_COUNTRIES,
    keywords: ['resume summary', 'professional summary', 'profile statement', 'about me resume'],
    seoTitle: 'Free Resume Summary Generator | RajResumeBox',
    seoDescription:
      'Write concise, recruiter-ready resume summaries customized to your job title, experience level, key skills, and measurable achievements on RajResumeBox.',
    howToUse: [
      'Enter your target job title, industry, and years of experience.',
      'List your 3 to 6 strongest domain skills separated by commas.',
      'Add one standout accomplishment or measurable business outcome.',
      'Select your preferred writing style and click Generate Summaries.',
      'Compare four distinct summary variations, edit your favorite, and copy it into your resume.',
    ],
    example: {
      title: 'Impact-Focused Resume Summary',
      scenario: 'Digital Marketing Specialist with 5 years of SaaS acquisition experience.',
      snippet:
        'Performance-focused Digital Marketing Specialist with 5+ years of experience scaling B2B SaaS acquisition through SEO, paid search, and lifecycle analytics. Recognized for increasing qualified pipeline by 48% while lowering cost per lead across three product launches.',
    },
    benefits: [
      'Produces four distinct summary formats: Impact-Focused, Keyword-Rich, Concise 2-Line, and Leadership.',
      'Tracks live word and character counts so your top-of-page profile stays crisp.',
      'Eliminates vague buzzwords in favor of specific skills and real user-supplied achievements.',
      'Instant copy and plain-text export ready to paste directly into the Resume Builder.',
    ],
    faqs: [
      {
        question: 'How many lines should a resume summary be?',
        answer:
          'A strong resume summary is typically 2 to 4 lines (roughly 40 to 70 words), allowing recruiters to grasp your expertise in under 10 seconds.',
      },
      {
        question: 'Should I use first-person pronouns like "I" in a resume summary?',
        answer:
          'Standard resume convention omits first-person pronouns ("Results-driven analyst with..." rather than "I am a results-driven analyst..."). Our generator follows this standard automatically.',
      },
      {
        question: 'When should I use a Resume Summary vs. a Resume Objective?',
        answer:
          'Use a Resume Summary if you have relevant work experience; use a Resume Objective if you are a fresh graduate, student, or changing careers.',
      },
    ],
    relatedSlugs: ['work-experience-generator', 'resume-objective-generator', 'resume-builder', 'ats-resume-checker'],
  },
  {
    id: 'work-experience-generator',
    slug: 'work-experience-generator',
    name: 'Work Experience Generator',
    shortDescription:
      'Convert plain job duties into crisp, action-verb-led resume experience bullets complete with tools, scope, and measurable outcomes.',
    categorySlug: 'resume-writing-tools',
    toolType: 'generator',
    icon: 'PenTool',
    popular: true,
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['work experience', 'resume bullets', 'action verbs', 'achievements', 'accomplishments'],
    seoTitle: 'Work Experience Bullet Point Generator | RajResumeBox',
    seoDescription:
      'Turn everyday job responsibilities into structured, impact-focused resume experience bullets using action verbs, tools, and measurable outcomes.',
    howToUse: [
      'Enter your job title, company name (optional), and select your focus area (Engineering, Sales, Marketing, Operations, Finance, Design, etc.).',
      'List your main responsibility or task in plain language.',
      'Add the tools/methods you used and a measurable result or scale figure if available.',
      'Generate four structured bullet variations (Impact-First, Action + Tool, Scope-Led, and Concise).',
      'Copy selected bullets into your resume or export the complete work history block as TXT.',
    ],
    example: {
      title: 'Action-Verb Experience Bullet Comparison',
      scenario: 'Customer Operations Specialist improving ticket turnaround times.',
      snippet:
        '• Redesigned onboarding escalation workflows in Zendesk across 3 support tiers, reducing average resolution time by 34% while sustaining a 96% satisfaction rating.',
    },
    benefits: [
      'Encourages clear Action + Task + Tool + Result phrasing trusted by hiring managers.',
      'Never fabricates fake statistics—uses placeholders only if you choose not to supply metrics.',
      'Lets you stack and reorder multiple saved bullet points into a complete role block.',
      'One-click copy and TXT download directly in your browser.',
    ],
    faqs: [
      {
        question: 'How many bullet points should I list under each job?',
        answer:
          'Aim for 3 to 6 concise bullets for recent relevant positions and 2 to 3 bullets for older roles.',
      },
      {
        question: 'What if my role does not have exact revenue or percentage metrics?',
        answer:
          'You can still quantify scope—such as team size, weekly volume, turnaround speed, reliability, or adoption across departments.',
      },
      {
        question: 'Should I use past tense or present tense for bullets?',
        answer:
          'Use present tense for ongoing responsibilities in your current job and past tense for completed achievements and previous positions.',
      },
    ],
    relatedSlugs: ['resume-summary-generator', 'experienced-resume-builder', 'resume-checker', 'ats-resume-checker'],
  },
  {
    id: 'professional-bio-generator',
    slug: 'professional-bio-generator',
    name: 'Professional Bio Generator',
    shortDescription:
      'Create polished first-person or third-person professional biographies for LinkedIn About sections, speaker profiles, and company websites.',
    categorySlug: 'resume-writing-tools',
    toolType: 'generator',
    icon: 'UserCheck',
    countries: ALL_COUNTRIES,
    keywords: ['professional bio', 'biography', 'about me', 'speaker bio', 'author bio', 'portfolio'],
    seoTitle: 'Professional Bio Generator — Short, Medium & Full Bios | RajResumeBox',
    seoDescription:
      'Generate tailored first-person or third-person professional bios for LinkedIn, portfolios, speaking engagements, and team pages on RajResumeBox.',
    howToUse: [
      'Enter your full name, current role, organization (optional), industry, and years of experience.',
      'Add your core areas of expertise, notable achievements, and academic or professional credentials.',
      'Choose First Person ("I...") for personal portfolios/LinkedIn or Third Person ("She/He/They...") for speaker and company bios.',
      'Pick Short, Medium, or Full length and click Generate Bio.',
      'Refine directly in the preview, then copy, print, or download as TXT or PDF.',
    ],
    example: {
      title: 'Third-Person Conference Speaker Bio',
      scenario: 'Engineering Director submitting a biography for a technical panel.',
      snippet:
        'Vikram Nair is a Director of Platform Engineering with over 11 years of experience building resilient distributed systems in financial services. He specializes in cloud reliability, developer productivity, and engineering leadership, and holds an M.S. in Computer Science.',
    },
    benefits: [
      'Generates accurately structured first-person and third-person biographies with proper pronoun alignment.',
      'Includes length presets suited for social profiles, press kits, and full About pages.',
      'Tracks exact word counts for speaker forms and publication submission limits.',
      'Instant copy, print, and downloadable TXT/PDF copies with complete privacy.',
    ],
    faqs: [
      {
        question: 'Should my professional bio be written in first or third person?',
        answer:
          'Use first person ("I lead...") for LinkedIn About sections and personal websites, and third person ("Maya leads...") for company team pages, conference programs, and press releases.',
      },
      {
        question: 'How long should a standard speaker bio be?',
        answer:
          'Most conferences and guest articles request 75 to 150 words, which maps directly to our Short and Medium presets.',
      },
      {
        question: 'Should I include personal interests in a professional bio?',
        answer:
          'A single brief closing sentence about mentoring, community involvement, or a personal pursuit adds warmth without distracting from your credentials.',
      },
    ],
    relatedSlugs: ['linkedin-headline-generator', 'resume-summary-generator', 'interview-introduction-generator', 'cv-maker'],
  },
  {
    id: 'resume-format-generator',
    slug: 'resume-format-generator',
    name: 'Resume Format Generator',
    shortDescription:
      'Build a properly ordered resume skeleton in Chronological, Functional, Hybrid/Combination, or Academic format tailored to your career stage.',
    categorySlug: 'resume-formatting-tools',
    toolType: 'formatter',
    icon: 'LayoutGrid',
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['resume format', 'chronological', 'functional resume', 'hybrid resume', 'structure'],
    seoTitle: 'Resume Format Generator — Chronological, Functional & Hybrid | RajResumeBox',
    seoDescription:
      'Choose and generate the right resume format—chronological, functional, hybrid, or academic—with drag/reorder section controls and clean PDF/TXT export.',
    howToUse: [
      'Select a format style: Reverse-Chronological, Hybrid/Combination, Functional Skills-First, or Academic CV.',
      'Toggle optional sections such as Projects, Certifications, Publications, Languages, or References.',
      'Use Move Up / Move Down controls to tailor the exact section hierarchy to your background.',
      'Enter your target role and name to preview a realistic section-by-section blueprint.',
      'Download the formatted outline as a PDF or TXT template ready to fill in.',
    ],
    example: {
      title: 'Hybrid Resume Section Sequence',
      scenario: 'Mid-career specialist shifting from QA into Product Management.',
      snippet:
        '1. Contact Header & Target Title\n2. Professional Summary\n3. Core Competencies (Product Discovery, SQL, Roadmapping)\n4. Selected Achievements\n5. Chronological Work Experience\n6. Education & Certifications',
    },
    benefits: [
      'Helps candidates pick the best structural layout before investing time writing content.',
      'Includes practical pros, cons, and best-for guidance for all four major resume formats.',
      'Interactive section reordering updates the live formatted blueprint immediately.',
      'Export clean skeleton templates as PDF or TXT for offline editing.',
    ],
    faqs: [
      {
        question: 'Which resume format is most widely preferred by recruiters?',
        answer:
          'Reverse-chronological is the most universally expected format because reviewers can immediately trace your recent roles and growth.',
      },
      {
        question: 'When does a Hybrid (Combination) format make sense?',
        answer:
          'Hybrid works well for career changers, technical specialists, or consultants who want to lead with core skills before listing chronological experience.',
      },
      {
        question: 'Should fresh graduates use a Functional format?',
        answer:
          'An education-first chronological format showcasing projects, internships, and coursework is usually clearer for recruiters than a purely functional resume.',
      },
    ],
    relatedSlugs: ['resume-template-customizer', 'resume-builder', 'resume-checker', 'resume-pdf-exporter'],
  },
  {
    id: 'resume-checker',
    slug: 'resume-checker',
    name: 'Resume Checker & Analyzer',
    shortDescription:
      'Audit resume readability, length balance, weak phrasing, action verbs, quantified metrics, and missing sections locally in your browser.',
    categorySlug: 'resume-checker-analyzer',
    toolType: 'checker',
    icon: 'FileCheck2',
    popular: true,
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['resume checker', 'resume analyzer', 'resume audit', 'readability', 'weak verbs', 'review'],
    seoTitle: 'Free Browser-Local Resume Checker & Analyzer | RajResumeBox',
    seoDescription:
      'Audit your resume locally for section completeness, word count balance, action-verb strength, passive phrasing, and measurable outcomes with zero uploads.',
    howToUse: [
      'Paste your resume text or upload a supported local file (.txt, .docx, .md, .rtf, .html, or text-based .pdf).',
      'Click Run Resume Audit to evaluate essential quality signals locally.',
      'Review separate breakdowns for Structure, Readability, Action Verbs, Quantified Impact, and Phrasing Flags.',
      'Use the actionable checklist to tighten long paragraphs, replace weak verbs, and fill missing sections.',
      'Download your local review checklist as a TXT report.',
    ],
    example: {
      title: 'Sample Resume Quality Audit Findings',
      scenario: 'Checking a 2-page Project Manager resume before submission.',
      snippet:
        'Word Count: 540 words (Recommended range: 350–750)\nDetected Sections: Contact, Summary, Experience, Education, Skills\nWeak Phrases Found: "responsible for" (2×), "helped with" (1×)\nActionable Tip: Replace "responsible for" with specific verbs such as Led, Delivered, or Coordinated.',
    },
    benefits: [
      'Checks practical writing quality issues distinct from keyword matching.',
      'Flags cliché fillers, passive openings, missing contact links, and unquantified bullet runs.',
      'Provides transparent rule-based diagnostics with zero fake hiring promises.',
      'All file reading and text checks run strictly inside your browser memory.',
    ],
    faqs: [
      {
        question: 'How is this different from the ATS Resume Checker?',
        answer:
          'The Resume Checker & Analyzer focuses on writing quality, readability, phrasing strength, word count, and section balance, while the ATS Resume Checker emphasizes parsing risks and literal job-description keyword comparison.',
      },
      {
        question: 'Are my resume contents saved or sent anywhere?',
        answer:
          'Never. Every check runs locally in your browser session and clears completely when you reset or close the tab.',
      },
      {
        question: 'Does a high readability score guarantee an interview?',
        answer:
          'No automated tool can guarantee interviews. Use this report to eliminate avoidable formatting or writing gaps before a human recruiter reads your resume.',
      },
    ],
    relatedSlugs: ['ats-resume-checker', 'work-experience-generator', 'resume-keyword-optimizer', 'resume-builder'],
  },
  {
    id: 'ats-resume-checker',
    slug: 'ats-resume-checker',
    name: 'ATS Resume Checker',
    shortDescription:
      'Analyze your resume locally in the browser for section completeness, formatting issues, readability signals, and job-description keyword alignment.',
    categorySlug: 'ats-optimization-tools',
    toolType: 'checker',
    icon: 'ScanSearch',
    popular: true,
    featured: true,
    countries: ALL_COUNTRIES,
    keywords: ['ats', 'resume checker', 'keyword match', 'resume audit', 'ats compatibility', 'job description'],
    seoTitle: 'Free Browser-Based ATS Resume Checker & Keyword Analyzer | RajResumeBox',
    seoDescription:
      'Check your resume locally for ATS formatting risks, missing sections, action verbs, and job-description keyword overlap without uploading data to any server.',
    howToUse: [
      'Upload a supported resume file (.txt, .docx, .md, .rtf, .html, or text-based .pdf up to 5 MB) or paste your resume text directly.',
      'Optionally paste the target job description to evaluate keyword coverage and missing terms.',
      'Click Analyze Resume to run local structural, formatting, and keyword checks.',
      'Review detected sections, potential formatting flags, matched vs. missing keywords, and specific suggestions.',
      'Download your analysis summary as a TXT or CSV checklist to guide your edits.',
    ],
    example: {
      title: 'Local ATS Audit Snapshot',
      scenario: 'Checking a Software Engineer resume against a Full-Stack Developer posting.',
      snippet:
        'Detected Sections: Contact Info, Summary, Experience, Education, Skills, Projects\nMatched JD Keywords (11/14): React, TypeScript, REST APIs, PostgreSQL, CI/CD, Git...\nMissing JD Keywords: GraphQL, Docker, Accessibility\nSuggestions: Add measurable metrics to 2 experience bullets and remove decorative unicode dividers.',
    },
    benefits: [
      '100% client-side inspection—your resume file is read locally in memory and never sent to external servers.',
      'Detects common ATS parsing risks including missing standard headings, contact gaps, and decorative symbols.',
      'Compares your resume vocabulary directly against any job description you supply.',
      'Transparent, honest diagnostics without claiming to mimic proprietary employer software or guaranteeing outcomes.',
    ],
    faqs: [
      {
        question: 'Does this checker replicate a specific employer’s ATS system?',
        answer:
          'No. Employers configure different commercial ATS platforms with custom rules. This tool checks widely documented formatting best practices, section structure, and keyword overlap locally in your browser and does not guarantee a passing score.',
      },
      {
        question: 'Which file types work best for local text extraction?',
        answer:
          'Plain text (.txt), Word documents (.docx), Markdown (.md), and RTF files extract most reliably in the browser. For heavily stylized or scanned PDFs, copying and pasting the text gives the most accurate analysis.',
      },
      {
        question: 'Is my uploaded resume stored anywhere?',
        answer:
          'Never. File parsing and keyword matching run entirely inside your local browser tab and vanish when you reset or close the page.',
      },
    ],
    relatedSlugs: ['resume-keyword-optimizer', 'resume-checker', 'resume-builder', 'professional-skills-matcher'],
  },
  {
    id: 'resume-keyword-optimizer',
    slug: 'resume-keyword-optimizer',
    name: 'Resume Keyword Optimizer',
    shortDescription:
      'Extract key terms from a target job description, see which keywords appear in your resume, identify frequency gaps, and build an honest edit list.',
    categorySlug: 'ats-optimization-tools',
    toolType: 'checker',
    icon: 'SearchCheck',
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['keyword optimizer', 'job description keywords', 'resume keywords', 'gap analysis'],
    seoTitle: 'Resume Keyword Optimizer & Job Description Matcher | RajResumeBox',
    seoDescription:
      'Compare your resume text directly against any job description locally. Spot missing keywords, check term frequency, and export a prioritized edit checklist.',
    howToUse: [
      'Paste your current resume text into the left editor pane.',
      'Paste the target job description into the right editor pane.',
      'Click Compare Keywords to compute term overlap, exact frequency counts, and missing phrases.',
      'Review multi-word skill phrases and single keywords separately to spot natural phrasing opportunities.',
      'Check off only the terms that genuinely reflect your real experience and export your checklist as CSV or TXT.',
    ],
    example: {
      title: 'Job Description Term Coverage Summary',
      scenario: 'Tailoring a Data Analyst resume to a Product Analytics posting.',
      snippet:
        'Present in Resume: SQL (4×), Tableau (2×), A/B Testing (1×), Stakeholder Reporting (1×)\nMissing from Resume: Cohort Analysis, Funnel Metrics, BigQuery\nReminder: Add missing keywords only where they accurately describe your real hands-on work.',
    },
    benefits: [
      'Extracts both single technical terms and common two-word job phrases locally.',
      'Shows exact count side-by-side (Resume vs. Job Description) to prevent accidental keyword stuffing.',
      'Includes an interactive checkbox list to plan authentic updates without altering facts.',
      'Supports TXT and CSV export with zero external data sharing.',
    ],
    faqs: [
      {
        question: 'Should I add every missing keyword from a job description?',
        answer:
          'No. Only add terms that accurately reflect experience, tools, or knowledge you genuinely have and can discuss comfortably in an interview.',
      },
      {
        question: 'How often should an important keyword appear in my resume?',
        answer:
          'Naturally mention key skills once in your Skills section and reinforce top priorities inside relevant Experience or Project bullets—avoid unnatural repetition.',
      },
      {
        question: 'Does this tool send job descriptions or resumes to a server?',
        answer:
          'No. All tokenization and comparison happen locally inside your browser tab.',
      },
    ],
    relatedSlugs: ['ats-resume-checker', 'professional-skills-matcher', 'resume-skills-generator', 'resume-checker'],
  },
  {
    id: 'resume-skills-generator',
    slug: 'resume-skills-generator',
    name: 'Resume Skills Generator',
    shortDescription:
      'Discover and organize role-specific technical skills, industry tools, and workplace competencies formatted cleanly for modern resumes.',
    categorySlug: 'skills-experience-tools',
    toolType: 'generator',
    icon: 'Wrench',
    countries: ALL_COUNTRIES,
    keywords: ['resume skills', 'hard skills', 'soft skills', 'technical skills', 'skills section'],
    seoTitle: 'Resume Skills Generator by Profession | RajResumeBox',
    seoDescription:
      'Find relevant technical, tool-based, and soft skills by profession, curate your personalized skill set, and export formatted resume skills lists.',
    howToUse: [
      'Select your profession from the curated career directory or enter a custom role and focus area.',
      'Filter suggestions across Core Technical Skills, Software & Tools, and Workplace Skills.',
      'Click to select the skills you genuinely possess and add any custom skills of your own.',
      'Choose an output layout: Categorized Blocks, Inline Comma List, or Bullet Points.',
      'Copy your curated skills section directly or export as TXT or CSV.',
    ],
    example: {
      title: 'Categorized Resume Skills Block (Business Analyst)',
      scenario: 'Formatting a clean 3-line skills section for an operations role.',
      snippet:
        'Core Competencies: Requirements Gathering, Process Mapping, Stakeholder Management, UAT Coordination\nTools & Platforms: SQL, Microsoft Excel, Jira, Power BI, Confluence\nWorkplace Strengths: Cross-Functional Communication, Executive Reporting, Problem Solving',
    },
    benefits: [
      'Covers 16+ major career tracks with realistic, recruiter-recognized terminology.',
      'Separates technical capabilities, tools, and soft skills for cleaner resume readability.',
      'Interactive chip picker lets you include only skills you can defend in an interview.',
      'Supports TXT and CSV exports for easy reuse across multiple tailored resumes.',
    ],
    faqs: [
      {
        question: 'How many skills should I include on my resume?',
        answer:
          'Most effective resumes feature 8 to 15 tightly relevant skills grouped into 2 to 3 clear categories rather than an unfocused wall of 40 keywords.',
      },
      {
        question: 'Should I list soft skills like "Communication" in my skills section?',
        answer:
          'Prioritize verifiable hard skills and tools in your skills block, and include 2 to 3 targeted workplace competencies that you also demonstrate in your experience bullets.',
      },
      {
        question: 'Can I add custom skills not shown in the suggestions?',
        answer:
          'Yes. Use the Add Custom Skill field to include niche frameworks, certifications, or domain tools specific to your work.',
      },
    ],
    relatedSlugs: ['professional-skills-matcher', 'ats-resume-checker', 'resume-builder', 'work-experience-generator'],
  },
  {
    id: 'professional-skills-matcher',
    slug: 'professional-skills-matcher',
    name: 'Professional Skills Matcher',
    shortDescription:
      'Match your comma-separated skill inventory against a target role or job description to separate matched strengths, gaps, and extra differentiators.',
    categorySlug: 'skills-experience-tools',
    toolType: 'checker',
    icon: 'CheckCircle2',
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['skills matcher', 'skill gap', 'job fit', 'resume skills match', 'competency'],
    seoTitle: 'Professional Skills Matcher & Gap Analyzer | RajResumeBox',
    seoDescription:
      'Compare your current skills against any job description locally. See matched strengths, skill gaps to prioritize, and additional differentiators.',
    howToUse: [
      'Enter your current skills as a comma-separated list (or load a quick profession sample).',
      'Paste the target job description or required skills list into the second box.',
      'Click Match Skills to calculate matched strengths, potential gaps, and bonus skills.',
      'Use the generated prioritized learning notes to prepare interview talking points or upskilling plans.',
      'Copy or download the complete skill match matrix as TXT or CSV.',
    ],
    example: {
      title: 'Role Fit Skill Matrix',
      scenario: 'Frontend engineer evaluating fit for a Design Systems role.',
      snippet:
        'Matched (6): React, TypeScript, CSS, Accessibility, Figma, Git\nGap to Address (2): Storybook, Visual Regression Testing\nBonus Strengths (3): Performance Profiling, REST APIs, Node.js',
    },
    benefits: [
      'Instant side-by-side breakdown of matched, missing, and extra skills.',
      'Normalizes capitalization, punctuation, and common aliases locally.',
      'Helps you decide which verified skills to spotlight near the top of your resume.',
      'Zero external tracking or cloud storage—runs purely in your browser.',
    ],
    faqs: [
      {
        question: 'What should I do about matched bonus skills?',
        answer:
          'Highlight bonus skills that directly complement the core job responsibilities—they can differentiate you from candidates who only cover the baseline.',
      },
      {
        question: 'Should I skip applying if I have 1 or 2 skill gaps?',
        answer:
          'Often no. Many postings list preferred "nice-to-have" tools alongside core requirements. Focus on emphasizing closely related experience and eagerness to ramp up quickly.',
      },
      {
        question: 'Can I export the match table?',
        answer:
          'Yes. Download a clean CSV or TXT report to track which skills you want to emphasize or build next.',
      },
    ],
    relatedSlugs: ['resume-skills-generator', 'resume-keyword-optimizer', 'career-path-planner', 'ats-resume-checker'],
  },
  {
    id: 'resume-objective-generator',
    slug: 'resume-objective-generator',
    name: 'Resume Objective Generator',
    shortDescription:
      'Craft focused resume objectives for students, fresh graduates, interns, and career switchers highlighting skills and value to the employer.',
    categorySlug: 'career-objective-summary-tools',
    toolType: 'generator',
    icon: 'Target',
    countries: ALL_COUNTRIES,
    keywords: ['resume objective', 'fresher objective', 'career switch', 'entry level objective'],
    seoTitle: 'Free Resume Objective Generator for Freshers & Switchers | RajResumeBox',
    seoDescription:
      'Generate clear, employer-focused resume objectives for fresh graduates, students, interns, and career changers using RajResumeBox.',
    howToUse: [
      'Choose your current candidate stage (Fresh Graduate, Student/Intern, Career Changer, or Returning Professional).',
      'Enter your target job title, target company or industry, and educational or prior background.',
      'List the top skills you can contribute immediately.',
      'Click Generate Objectives to review four tailored versions.',
      'Edit any version inline and copy or download it for your resume header.',
    ],
    example: {
      title: 'Career Changer Resume Objective',
      scenario: 'Former high school math teacher transitioning into Data Analysis.',
      snippet:
        'Analytical educator transitioning into a Junior Data Analyst role, combining six years of quantitative curriculum tracking with newly honed SQL, Python, and Tableau skills to turn complex operational data into clear business insights.',
    },
    benefits: [
      'Shifts objectives away from generic self-centered phrasing toward concrete value for employers.',
      'Tailored templates for graduates, internship applicants, career changers, and returners.',
      'Provides multiple tone options from direct and concise to growth-focused.',
      'Fast local generation with zero sign-in or data storage.',
    ],
    faqs: [
      {
        question: 'Are resume objectives still relevant today?',
        answer:
          'Yes—especially for fresh graduates, interns, and career changers whose prior titles do not immediately explain their target role.',
      },
      {
        question: 'What makes a resume objective weak?',
        answer:
          'Vague statements like "Seeking a challenging role in a reputable company to grow my skills" tell employers nothing specific. Name the target role, concrete skills, and the value you deliver.',
      },
      {
        question: 'Should I customize my objective for each company?',
        answer:
          'Mentioning the exact job title and—when applicable—the company name makes your application feel intentional rather than mass-submitted.',
      },
    ],
    relatedSlugs: ['career-objective-generator', 'fresher-resume-builder', 'resume-summary-generator', 'internship-resume-builder'],
  },
  {
    id: 'career-objective-generator',
    slug: 'career-objective-generator',
    name: 'Career Objective Generator',
    shortDescription:
      'Generate industry-tailored career objective statements across 12+ job categories aligned with your career level and long-term direction.',
    categorySlug: 'career-objective-summary-tools',
    toolType: 'generator',
    icon: 'Compass',
    countries: ALL_COUNTRIES,
    keywords: ['career objective', 'career goal', 'industry objective', 'job category', 'resume goal'],
    seoTitle: 'Career Objective Generator by Industry & Job Category | RajResumeBox',
    seoDescription:
      'Create customized career objective statements across IT, Finance, Healthcare, Marketing, Engineering, and 12+ career fields on RajResumeBox.',
    howToUse: [
      'Select your job category from 12 structured industry tracks.',
      'Specify your target role, experience tier, and 2 to 4 key strengths.',
      'Describe your primary growth focus or the type of impact you want to make.',
      'Generate multiple industry-aligned career objectives and review them side by side.',
      'Customize your preferred statement and copy or download it for your CV or career profile.',
    ],
    example: {
      title: 'Healthcare Operations Career Objective',
      scenario: 'Early-career Hospital Administration graduate.',
      snippet:
        'Dedicated Healthcare Administration graduate seeking a Patient Operations Coordinator role to apply clinical scheduling, compliance documentation, and process improvement skills toward higher care quality and operational efficiency.',
    },
    benefits: [
      'Industry-specific phrasing tailored across Technology, Finance, Healthcare, Engineering, Education, Marketing, and more.',
      'Balances your personal career trajectory with tangible value for prospective teams.',
      'Produces multiple distinct angles (Value-First, Growth-Oriented, Specialist) in one click.',
      'Clean copy and TXT export with live character count.',
    ],
    faqs: [
      {
        question: 'Where can I use a career objective statement?',
        answer:
          'Career objectives work well at the top of fresher resumes, scholarship applications, graduate school profiles, and job portal headline summaries.',
      },
      {
        question: 'How is this different from the Resume Objective Generator?',
        answer:
          'This tool is organized around 12+ industry domains with field-specific goals and terminology, making it ideal when exploring roles across specific sectors.',
      },
      {
        question: 'How often should I update my career objective?',
        answer:
          'Refresh your objective whenever you target a new role, acquire a major certification, or transition into a new specialization.',
      },
    ],
    relatedSlugs: ['resume-objective-generator', 'fresher-resume-builder', 'resume-skills-generator', 'career-path-planner'],
  },
  {
    id: 'job-application-email-generator',
    slug: 'job-application-email-generator',
    name: 'Job Application Email Generator',
    shortDescription:
      'Draft crisp, ready-to-send job application emails with subject lines, attachment reminders, portfolio links, and professional sign-offs.',
    categorySlug: 'job-application-tools',
    toolType: 'generator',
    icon: 'Mail',
    popular: true,
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['job application email', 'email to recruiter', 'email subject line', 'resume email'],
    seoTitle: 'Job Application Email Generator with Subject Lines | RajResumeBox',
    seoDescription:
      'Generate professional job application emails with clear subject lines, concise highlights, attachment notes, and one-click copy or email client launch.',
    howToUse: [
      'Enter your name, target job title, company name, and recipient name (optional).',
      'Choose an email scenario: Standard Application, Cold Outreach, Referral Application, or Follow-Up.',
      'Add your top 2 strengths, one measurable highlight, and optional portfolio/LinkedIn URL.',
      'Check which files you are attaching (Resume PDF, Cover Letter, Portfolio).',
      'Copy the subject line and email body, download TXT, or click Open in Email App.',
    ],
    example: {
      title: 'Standard Recruiter Application Email',
      scenario: 'Candidate emailing a resume directly to a hiring lead.',
      snippet:
        'Subject: Application: Frontend Engineer — Rahul Nair\n\nDear Hiring Team,\nI am excited to apply for the Frontend Engineer opening at Nimbus Labs. With 4 years building accessible React and TypeScript interfaces, I have attached my resume PDF and portfolio link for your review.',
    },
    benefits: [
      'Generates tailored subject lines and concise bodies suited for mobile and desktop inboxes.',
      'Covers standard applications, referral intros, cold recruiter outreach, and status follow-ups.',
      'Includes one-click mailto launch without storing your email address anywhere.',
      'Reminds you to verify attachments before sending.',
    ],
    faqs: [
      {
        question: 'How long should a job application email be?',
        answer:
          'Keep it concise—roughly 100 to 180 words—so busy hiring managers can immediately see the role, your core fit, and your attached resume.',
      },
      {
        question: 'What is the best subject line format?',
        answer:
          'Lead with the word "Application" or the exact job title and your full name (for example, "Application: Data Analyst — Priya Patel").',
      },
      {
        question: 'Should I attach a PDF or a Word document?',
        answer:
          'PDF is usually safest for email outreach because it preserves layout and fonts consistently across devices, unless the posting specifically requests .docx.',
      },
    ],
    relatedSlugs: ['thank-you-email-generator', 'cover-letter-generator', 'job-application-letter-generator', 'resume-pdf-exporter'],
  },
  {
    id: 'thank-you-email-generator',
    slug: 'thank-you-email-generator',
    name: 'Thank You Email Generator',
    shortDescription:
      'Write thoughtful post-interview follow-up and thank-you emails that reinforce key conversation points and keep your candidacy top of mind.',
    categorySlug: 'job-application-tools',
    toolType: 'generator',
    icon: 'Send',
    countries: ALL_COUNTRIES,
    keywords: ['thank you email', 'interview follow up', 'post interview', 'recruiter email', 'gratitude'],
    seoTitle: 'Post-Interview Thank You Email Generator | RajResumeBox',
    seoDescription:
      'Generate polished post-interview thank-you and follow-up emails with ready-to-use subject lines tailored to phone, video, or panel interviews.',
    howToUse: [
      'Enter your name, the interviewer’s name, job title, and company name.',
      'Choose the interview format (Video, Phone, In-Person, or Panel) and tone.',
      'Add one memorable topic discussed during the conversation and a key strength you want to reinforce.',
      'Optionally include a follow-up portfolio link or answer to a question raised in the interview.',
      'Copy the subject line and email body, or launch directly in your default email app.',
    ],
    example: {
      title: 'Panel Interview Follow-Up Email',
      scenario: 'Product Analyst following up within 12 hours of a final-round interview.',
      snippet:
        'Subject: Thank you — Product Analyst interview\n\nHi Priya,\nThank you for speaking with me today about the Product Analyst role at Northstar. I especially enjoyed discussing how your team evaluates onboarding funnels, and I remain excited to bring my SQL and experimentation background to that roadmap.',
    },
    benefits: [
      'Produces three distinct variations—Concise, Warm & Detailed, and Executive—from one quick form.',
      'Generates clear, non-spammy subject lines that interviewers recognize immediately.',
      'Includes one-click Copy Subject, Copy Full Email, Download TXT, and Open in Email Client.',
      'Helps you follow up professionally within the ideal 24-hour window after an interview.',
    ],
    faqs: [
      {
        question: 'When should I send a thank-you email after an interview?',
        answer:
          'Ideally within 4 to 24 hours after your interview while the conversation is still fresh in the interviewer’s mind.',
      },
      {
        question: 'Should I email every person on an interview panel separately?',
        answer:
          'When you have individual email addresses, sending brief personalized notes to each interviewer is more memorable than a single group email.',
      },
      {
        question: 'Can I mention something I forgot to say during the interview?',
        answer:
          'Yes. Use the Optional Follow-Up Note field to add a concise clarification or helpful work sample link.',
      },
    ],
    relatedSlugs: ['job-application-email-generator', 'interview-introduction-generator', 'interview-question-generator', 'reference-letter-generator'],
  },
  {
    id: 'reference-letter-generator',
    slug: 'reference-letter-generator',
    name: 'Reference Letter Generator',
    shortDescription:
      'Generate formal, editable professional and academic recommendation letters with letterhead formatting, concrete endorsement examples, and PDF export.',
    categorySlug: 'job-application-tools',
    toolType: 'generator',
    icon: 'Award',
    countries: ALL_COUNTRIES,
    keywords: ['reference letter', 'recommendation letter', 'endorsement', 'manager reference', 'academic reference'],
    seoTitle: 'Free Professional Reference & Recommendation Letter Generator | RajResumeBox',
    seoDescription:
      'Draft structured, editable professional and academic reference letters with concrete achievements, formal letterhead preview, and instant PDF download.',
    howToUse: [
      'Enter the recommender’s name, job title, organization, and contact details.',
      'Provide the candidate’s name, role, how long you worked together, and the purpose of the letter.',
      'Highlight up to three key strengths and one concrete project or behavioral example.',
      'Generate the letter and review or refine any phrasing directly in the editable document preview.',
      'Download as a crisp PDF, copy the text, or print on official letterhead.',
    ],
    example: {
      title: 'Manager Reference Letter Excerpt',
      scenario: 'Engineering Manager recommending a former Senior Developer.',
      snippet:
        'It is a pleasure to recommend Meera Joshi for a Lead Frontend Engineer role. During the three years Meera reported to me at Crestline Digital, she consistently delivered accessible, high-reliability interfaces and mentored four junior engineers through a major platform migration.',
    },
    benefits: [
      'Adapts seamlessly for Employment References, Graduate School Recommendations, Scholarships, and Character References.',
      'Balances warm endorsement with specific factual evidence that hiring and admissions committees trust.',
      'Editable letterhead layout ready for immediate PDF export or printing for signature.',
      'Runs completely inside your browser so private contact details are never stored externally.',
    ],
    faqs: [
      {
        question: 'Who should write a professional reference letter?',
        answer:
          'Choose a direct manager, project lead, professor, or senior colleague who has closely observed your work quality and can cite specific examples.',
      },
      {
        question: 'Is it acceptable to draft a reference letter for a busy recommender to review?',
        answer:
          'Yes. Many managers and professors appreciate a well-structured draft with accurate dates and project reminders that they can edit, verify, and sign in their own words.',
      },
      {
        question: 'Can I customize the closing contact details for verification calls?',
        answer:
          'Yes. The letter automatically includes the recommender’s email and optional phone number in the signature block so recruiters can verify the endorsement.',
      },
    ],
    relatedSlugs: ['job-application-letter-generator', 'cv-maker', 'academic-cv-builder', 'thank-you-email-generator'],
  },
  {
    id: 'interview-question-generator',
    slug: 'interview-question-generator',
    name: 'Interview Question Generator',
    shortDescription:
      'Generate tailored behavioral, role-specific, and situational interview practice questions complete with STAR talking-point prompts and notes.',
    categorySlug: 'interview-preparation-tools',
    toolType: 'planner',
    icon: 'MessageSquare',
    popular: true,
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['interview questions', 'behavioral questions', 'star method', 'mock interview', 'prep'],
    seoTitle: 'Interview Question Generator with STAR Prompts | RajResumeBox',
    seoDescription:
      'Prepare tailored behavioral, technical, and leadership interview questions by role and experience level with practical STAR answer guides.',
    howToUse: [
      'Select your career track (Software, Product, Marketing, Sales, Finance, Operations, HR, Design, or Healthcare) and seniority level.',
      'Choose the interview round focus: Behavioral, Role-Specific, Situational, or Mixed Practice.',
      'Click Generate Questions to build a curated practice deck tailored to your selections.',
      'Expand each card to review what interviewers listen for and draft your STAR notes inline.',
      'Export your practice questions and personal notes as a TXT or PDF prep sheet.',
    ],
    example: {
      title: 'Behavioral Interview Prompt & STAR Guide',
      scenario: 'Mid-level candidate preparing for a cross-functional panel round.',
      snippet:
        'Question: "Tell me about a time priorities shifted suddenly mid-project. How did you adapt?"\nFocus: Stakeholder alignment, calm prioritization, transparent trade-offs, measurable delivery.',
    },
    benefits: [
      'Combines role-aware prompts across 9 career fields and 4 experience levels.',
      'Includes concise STAR (Situation, Task, Action, Result) cues plus personal scratchpad notes.',
      'Tracks which questions you have marked as Practiced during your prep session.',
      'Exports cleanly as a printable PDF or TXT study sheet.',
    ],
    faqs: [
      {
        question: 'What is the STAR interview method?',
        answer:
          'STAR stands for Situation, Task, Action, and Result—a simple structure that keeps behavioral answers concrete, focused on your contribution, and outcome-oriented.',
      },
      {
        question: 'Are my typed practice notes sent anywhere?',
        answer:
          'No. All notes stay strictly in your browser tab so you can rehearse confidential project stories privately.',
      },
      {
        question: 'How many stories should I prepare before an interview?',
        answer:
          'Preparing 5 to 7 versatile project stories usually covers leadership, conflict resolution, problem solving, ambiguity, and achievement questions.',
      },
    ],
    relatedSlugs: ['interview-introduction-generator', 'thank-you-email-generator', 'career-path-planner', 'work-experience-generator'],
  },
  {
    id: 'interview-introduction-generator',
    slug: 'interview-introduction-generator',
    name: 'Interview Introduction Generator',
    shortDescription:
      'Build a structured Present–Past–Future self-introduction script for "Tell me about yourself" interview questions with timed speaking estimates.',
    categorySlug: 'interview-preparation-tools',
    toolType: 'generator',
    icon: 'Mic',
    countries: ALL_COUNTRIES,
    keywords: ['interview introduction', 'tell me about yourself', 'self introduction', 'elevator pitch', 'interview prep'],
    seoTitle: 'Interview Self-Introduction Generator ("Tell Me About Yourself") | RajResumeBox',
    seoDescription:
      'Generate structured Present-Past-Future interview self-introduction scripts with speaking time estimates and cue cards for 30, 60, or 90-second pitches.',
    howToUse: [
      'Enter your name, target role, current role or student status, and educational background.',
      'Add your core skills, one standout achievement, and what draws you to the target role.',
      'Select your target speaking length: 30-Second Pitch, 60-Second Standard, or 90-Second Detailed.',
      'Generate your personalized script along with scannable Present–Past–Future cue cards.',
      'Practice aloud using the word count and speaking-time guide, or print/download your notes.',
    ],
    example: {
      title: '60-Second Interview Self-Introduction',
      scenario: 'Software QA Engineer interviewing for an Automation Lead position.',
      snippet:
        'Present: "I’m Siddharth Rao, currently a QA Engineer focusing on Playwright test automation for e-commerce checkout flows."\nPast: "Over the last four years, I transitioned our manual regression suite into automated CI checks, cutting pre-release defects by 38%."\nFuture: "I’m excited about this role because your team is scaling multi-region releases where reliable test architecture makes an immediate difference."',
    },
    benefits: [
      'Applies the proven Present–Past–Future framework favored by hiring managers.',
      'Calculates estimated speaking time at a natural 135 words-per-minute pace.',
      'Provides bulleted talking-point cue cards so you sound conversational rather than memorized.',
      'Supports direct script editing, printing, TXT download, and PDF export for interview prep.',
    ],
    faqs: [
      {
        question: 'How long should my "Tell me about yourself" answer be?',
        answer:
          'For most job interviews, 60 to 90 seconds is the sweet spot—long enough to establish credibility without turning into a monologue.',
      },
      {
        question: 'Should I memorize the script word for word?',
        answer:
          'No. Practice the Present–Past–Future cue cards until you can deliver the key points naturally in your own voice.',
      },
      {
        question: 'What if I am a fresh graduate with limited work experience?',
        answer:
          'Focus the Present on your degree and technical focus, the Past on a meaningful capstone project or internship, and the Future on why this specific team interests you.',
      },
    ],
    relatedSlugs: ['interview-question-generator', 'thank-you-email-generator', 'fresher-resume-builder', 'professional-bio-generator'],
  },
  {
    id: 'career-path-planner',
    slug: 'career-path-planner',
    name: 'Career Path Planner',
    shortDescription:
      'Map structured 3-stage career progression roadmaps with skill priorities, milestone checklists, timeline estimates, and printable PDF plans.',
    categorySlug: 'career-planning-tools',
    toolType: 'planner',
    icon: 'TrendingUp',
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['career path', 'career planner', 'career roadmap', 'skill milestones', 'promotion plan'],
    seoTitle: 'Interactive Career Path Planner & Roadmap Tool | RajResumeBox',
    seoDescription:
      'Plan your next promotion or career transition with a structured 3-stage milestone roadmap, skill checklist, and printable PDF plan on RajResumeBox.',
    howToUse: [
      'Enter your current role, target destination role, career track, and planning horizon (6, 12, or 24 months).',
      'List your strongest existing skills and add any specific certifications or projects you plan to complete.',
      'Generate a staged roadmap covering Foundation, Applied Portfolio & Proof, and Transition & Readiness.',
      'Check off completed milestones interactively and customize action notes for each stage.',
      'Download your roadmap as a crisp PDF or TXT guide to revisit quarterly.',
    ],
    example: {
      title: '12-Month Transition Roadmap Snapshot',
      scenario: 'Business Analyst moving toward Product Manager.',
      snippet:
        'Stage 1 (Months 1–3): Deepen product discovery, PRD writing, and funnel analytics.\nStage 2 (Months 4–8): Ship a measurable cross-functional feature case study.\nStage 3 (Months 9–12): Update resume, LinkedIn positioning, and run mock PM interviews.',
    },
    benefits: [
      'Turns broad career ambitions into concrete, checkable quarterly milestones.',
      'Tracks completion progress locally with a clean horizontal progress bar.',
      'Includes editable milestone notes tailored to your actual schedule and budget.',
      'Exports printable PDF and TXT plans with zero account sign-up.',
    ],
    faqs: [
      {
        question: 'Can I use this planner for a complete industry switch?',
        answer:
          'Yes. Enter your current background and destination role, then use the Foundation stage to identify transferable skills and priority gaps.',
      },
      {
        question: 'How often should I review my career roadmap?',
        answer:
          'Reviewing progress every 4 to 6 weeks keeps momentum high and lets you swap out completed milestones for new stretch goals.',
      },
      {
        question: 'Does the planner save data on a server?',
        answer:
          'No. Everything remains private inside your browser, and you can export a PDF or TXT copy anytime.',
      },
    ],
    relatedSlugs: ['professional-skills-matcher', 'career-objective-generator', 'interview-question-generator', 'linkedin-headline-generator'],
  },
  {
    id: 'linkedin-headline-generator',
    slug: 'linkedin-headline-generator',
    name: 'LinkedIn Headline Generator',
    shortDescription:
      'Create high-clarity, searchable LinkedIn headlines within the 220-character limit with live profile card preview and proven formulas.',
    categorySlug: 'linkedin-profile-tools',
    toolType: 'generator',
    icon: 'Globe',
    popular: true,
    countries: ALL_COUNTRIES,
    keywords: ['linkedin headline', 'linkedin profile', 'personal branding', 'recruiter search', 'headline'],
    seoTitle: 'Free LinkedIn Headline Generator (220-Character Checker) | RajResumeBox',
    seoDescription:
      'Generate recruiter-friendly LinkedIn headlines under 220 characters with live character counting, multiple proven formulas, and instant profile preview.',
    howToUse: [
      'Enter your current or target job title and core area of specialization.',
      'Add searchable skills or tools recruiters look for in your field.',
      'Include one concrete outcome or value proposition (optional) and select your career goal.',
      'Click Generate Headlines to compare six proven headline styles with exact character counts.',
      'Preview how your favorite headline looks on a LinkedIn profile card and copy it with one click.',
    ],
    example: {
      title: 'Searchable LinkedIn Headline (148 / 220 chars)',
      scenario: 'Product Manager open to B2B SaaS growth opportunities.',
      snippet:
        'Senior Product Manager | B2B SaaS & Billing Systems | Driving Self-Serve Activation & Retention | SQL, Experimentation & Roadmap Strategy',
    },
    benefits: [
      'Built-in 220-character counter ensures every headline fits cleanly without awkward truncation.',
      'Generates six distinct formulas: Value-Driven, Keyword-Rich, Achievement-Led, Executive, Specialist, and Transition.',
      'Interactive LinkedIn profile header preview lets you verify readability before pasting.',
      'Helps recruiters understand both what you do and the impact you create at a glance.',
    ],
    faqs: [
      {
        question: 'What is the maximum length of a LinkedIn headline?',
        answer:
          'LinkedIn allows up to 220 characters in a profile headline. Keeping the most important role title and specialty inside the first 80–100 characters ensures clarity on mobile feeds.',
      },
      {
        question: 'Should I include keywords in my LinkedIn headline?',
        answer:
          'Yes. LinkedIn search weighs headlines heavily, so including your target title and 2 to 3 core domain skills improves discoverability.',
      },
      {
        question: 'Should job seekers write "Unemployed" or "Looking for a job" in their headline?',
        answer:
          'It is usually stronger to lead with your target role and core strengths (for example, "Data Analyst | SQL, Power BI & Forecasting") so recruiters immediately see the value you bring.',
      },
    ],
    relatedSlugs: ['professional-bio-generator', 'resume-summary-generator', 'resume-skills-generator', 'interview-introduction-generator'],
  },
  {
    id: 'resume-pdf-exporter',
    slug: 'resume-pdf-exporter',
    name: 'Resume PDF Formatter & Exporter',
    shortDescription:
      'Convert pasted resume or CV text into a clean, selectable-text A4 or US Letter PDF document with custom accent styling and margins.',
    categorySlug: 'pdf-document-tools',
    toolType: 'formatter',
    icon: 'FileDown',
    popular: true,
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['resume pdf', 'pdf export', 'cv to pdf', 'a4 pdf', 'us letter pdf', 'text to pdf'],
    seoTitle: 'Free Resume PDF Formatter & Exporter (A4 / US Letter) | RajResumeBox',
    seoDescription:
      'Turn any plain-text resume or CV draft into a crisp, selectable-text A4 or US Letter PDF document directly inside your browser on RajResumeBox.',
    howToUse: [
      'Enter your full name, target job title, and contact line for the PDF header.',
      'Paste your resume or CV sections (use uppercase headings like SUMMARY, EXPERIENCE, SKILLS and "- " for bullet lines).',
      'Choose your paper size (A4 or US Letter), accent color, and file name.',
      'Review the formatted document preview to confirm headings and bullets break cleanly.',
      'Click Download Vector PDF or Print to save your finished document locally.',
    ],
    example: {
      title: 'Clean Text-to-PDF Resume Formatting',
      scenario: 'Converting a Markdown or plain-text resume into a recruiter-ready A4 PDF.',
      snippet:
        'Header: Priya Deshmukh | Senior UX Researcher | priya@example.com\nSUMMARY\nUser researcher with 6 years guiding B2B product discovery...\nEXPERIENCE\n- Led 30+ usability studies that reduced onboarding friction by 28%.',
    },
    benefits: [
      'Produces selectable-text vector PDFs (not blurry screenshots) directly in your browser.',
      'Automatically formats uppercase section headers, ruled dividers, and bullet lists.',
      'Supports both A4 (international) and US Letter (North America) paper dimensions.',
      'Zero watermarks, zero sign-ups, and 100% client-side document privacy.',
    ],
    faqs: [
      {
        question: 'Will text inside the exported PDF be selectable and searchable?',
        answer:
          'Yes. The exporter generates native vector PDF text rather than rasterized images, so recruiters and document viewers can search, copy, and highlight text accurately.',
      },
      {
        question: 'How does the exporter detect section headings and bullet points?',
        answer:
          'Short ALL-CAPS lines (such as EXPERIENCE, EDUCATION, SKILLS) are rendered as styled section headings with horizontal rules, while lines starting with "-", "•", or "*" become clean bullet items.',
      },
      {
        question: 'Which paper size should I export?',
        answer:
          'Select A4 for India, UK, Europe, Australia, UAE, Singapore, and Japan. Select US Letter for applications in the United States and Canada.',
      },
    ],
    relatedSlugs: ['resume-builder', 'resume-template-customizer', 'resume-format-generator', 'cover-letter-formatter'],
  },
  {
    id: 'professional-resume-builder',
    slug: 'professional-resume-builder',
    name: 'Professional Resume Builder',
    shortDescription:
      'Polished corporate preset emphasizing measurable achievements, clean career progression, and 8 selectable templates across 10 country standards.',
    categorySlug: 'resume-builder-tools',
    toolType: 'builder',
    icon: 'Briefcase',
    popular: true,
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['professional resume', 'corporate resume', 'business resume', 'a4 resume', 'us letter resume'],
    seoTitle: 'Free Professional Resume Builder Online – Corporate Templates | RajResumeBox',
    seoDescription:
      'Build a polished corporate resume online with RajResumeBox. Select country defaults, customize 8 templates, preview live, and download a selectable-text PDF free.',
    howToUse: [
      'Select your target country, language, and paper size (A4 or US Letter).',
      'Add contact details, professional title, and LinkedIn profile URL.',
      'Write a focused summary and add quantified work experience achievements.',
      'Pick Professional, Executive, or Minimal template styling.',
      'Preview live and download your print-ready PDF.',
    ],
    example: {
      title: 'Corporate Operations Analyst Resume',
      scenario: 'Preparing a crisp 1–2 page corporate resume for UK, US, or APAC employers.',
      snippet:
        'Operations Analyst Lead with 6 years improving SLA governance across SaaS accounts. Cut onboarding turnaround from 14 days to 6 days.',
    },
    benefits: [
      'Balanced corporate typography tailored for business, finance, and consulting.',
      'Supports 10 country defaults with zero loss of content when switching.',
      'Real selectable-text PDF export without watermarks or login.',
    ],
    faqs: [
      {
        question: 'Is this powered by the same engine as the International Resume Builder?',
        answer: 'Yes. It preloads the Professional preset with corporate-first section ordering and template styling.',
      },
    ],
    relatedSlugs: ['resume-builder', 'experienced-resume-builder', 'cover-letter-generator', 'ats-resume-checker'],
  },
  {
    id: 'student-resume-builder',
    slug: 'student-resume-builder',
    name: 'Student Resume Builder',
    shortDescription:
      'Education-first builder for undergraduates and college students highlighting coursework, clubs, volunteering, and projects.',
    categorySlug: 'resume-builder-tools',
    toolType: 'builder',
    icon: 'BookOpen',
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['student resume', 'college resume', 'undergraduate resume', 'university resume', 'first resume'],
    seoTitle: 'Free Student Resume Builder – College & University Templates | RajResumeBox',
    seoDescription:
      'Create a clean 1-page student resume highlighting degree coursework, academic projects, volunteering, and skills with free PDF export on RajResumeBox.',
    howToUse: [
      'Choose your country and confirm Student preset in Step 1.',
      'Enter contact details plus optional GitHub or portfolio link.',
      'List your degree, expected graduation year, coursework, and GPA (optional).',
      'Add campus clubs, volunteering, and 1–3 practical projects.',
      'Download a crisp 1-page PDF ready for job fairs and internships.',
    ],
    example: {
      title: 'Undergraduate Economics & Analytics Student',
      scenario: 'Applying for campus research roles or part-time analyst positions.',
      snippet:
        'Junior-year Economics student with Python, Excel, and econometrics coursework seeking a summer analyst role.',
    },
    benefits: [
      'Places Education and Projects cleanly above optional work history.',
      'Encourages clean 1-page readability suited to campus hiring.',
      'Includes built-in objective starters and action verb helpers.',
    ],
    faqs: [
      {
        question: 'Can I make a student resume with no work experience?',
        answer: 'Yes. Simply skip Work Experience and highlight coursework, academic projects, volunteering, and clubs.',
      },
    ],
    relatedSlugs: ['fresher-resume-builder', 'internship-resume-builder', 'career-objective-generator', 'resume-builder'],
  },
  {
    id: 'executive-resume-builder',
    slug: 'executive-resume-builder',
    name: 'Executive Resume Builder',
    shortDescription:
      'Commanding leadership resume preset for Directors, VPs, and C-suite executives emphasizing P&L scope, governance, and global results.',
    categorySlug: 'resume-builder-tools',
    toolType: 'builder',
    icon: 'Award',
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['executive resume', 'vp resume', 'director resume', 'c-suite resume', 'leadership resume'],
    seoTitle: 'Free Executive Resume Builder – Director, VP & Senior Templates | RajResumeBox',
    seoDescription:
      'Craft an authoritative executive resume highlighting P&L ownership, board reporting, and multi-region outcomes with free A4/Letter PDF export.',
    howToUse: [
      'Select your country and Executive preset.',
      'Lead with a strategic summary quantifying team size, budget, and markets.',
      'Detail leadership roles focusing on multi-quarter transformation outcomes.',
      'Add board memberships, advisory roles, and speaking highlights under Additional Sections.',
      'Export using the Executive or Classic editorial layout.',
    ],
    example: {
      title: 'VP of Global Operations Summary',
      scenario: 'Targeting regional VP or COO leadership positions.',
      snippet:
        'VP of Operations steering $120M+ APAC & EMEA budgets and 350+ staff; reduced annual operating spend by $18.4M.',
    },
    benefits: [
      'Frames strategic leadership outcomes cleanly for executive search firms.',
      'Dedicated Additional Sections support board and advisory appointments.',
      'Private browser-local processing protects sensitive career data.',
    ],
    faqs: [
      {
        question: 'How long should an executive resume be?',
        answer: 'Most executive resumes span 2 clean, well-structured pages focusing on the last 10–15 years of leadership scope.',
      },
    ],
    relatedSlugs: ['experienced-resume-builder', 'professional-resume-builder', 'linkedin-headline-generator', 'resume-builder'],
  },
  {
    id: 'academic-resume-builder',
    slug: 'academic-resume-builder',
    name: 'Academic Resume Builder',
    shortDescription:
      'Scholarly resume & CV preset prioritizing degrees, dissertations, peer-reviewed publications, grants, and university teaching.',
    categorySlug: 'resume-builder-tools',
    toolType: 'builder',
    icon: 'Library',
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['academic resume', 'research cv', 'phd resume', 'faculty resume', 'publications cv'],
    seoTitle: 'Free Academic Resume & Research CV Builder | RajResumeBox',
    seoDescription:
      'Build a structured academic resume or research CV with education, publications, fellowships, and teaching experience. Free multi-page PDF export.',
    howToUse: [
      'Select your target country and Academic preset.',
      'Add optional ORCID or Google Scholar links inside Personal Info.',
      'Enter PhD/graduate degrees with dissertation titles and honors.',
      'Add peer-reviewed publications, grants, and awards in Additional Sections.',
      'Export a crisp multi-page serif Academic PDF.',
    ],
    example: {
      title: 'Postdoctoral Fellow Research Profile',
      scenario: 'Applying to university fellowships or international research labs.',
      snippet:
        'Computational biologist researching protein structure modeling; published 2 peer-reviewed manuscripts and supervised 3 PhD candidates.',
    },
    benefits: [
      'Classic scholarly typography built for multi-page university dossiers.',
      'Clean pagination with automatic page numbering on multi-page PDFs.',
      'Supports optional German, French, and Japanese localized headings.',
    ],
    faqs: [
      {
        question: 'Does the Academic PDF support multiple pages?',
        answer: 'Yes. The vector PDF generator adds clean page breaks and running page numbers automatically.',
      },
    ],
    relatedSlugs: ['academic-cv-builder', 'cv-maker', 'resume-pdf-exporter', 'resume-builder'],
  },
  {
    id: 'career-change-resume-builder',
    slug: 'career-change-resume-builder',
    name: 'Career Change Resume Builder',
    shortDescription:
      'Skills-forward preset connecting transferable strengths, transition projects, and new certifications to your target industry.',
    categorySlug: 'resume-builder-tools',
    toolType: 'builder',
    icon: 'RefreshCw',
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['career change resume', 'career pivot', 'transferable skills resume', 'hybrid resume'],
    seoTitle: 'Free Career Change Resume Builder – Transferable Skills Layout | RajResumeBox',
    seoDescription:
      'Pivot smoothly into a new industry with a skills-first career change resume highlighting transferable strengths, projects, and certifications.',
    howToUse: [
      'Select Career Change preset to place Skills & Projects near the top.',
      'Frame your summary around transferable strengths + new domain readiness.',
      'Highlight relevant coursework, bootcamps, or portfolio case studies.',
      'Reframe prior jobs using achievements relevant to your target function.',
      'Download a clean PDF tailored to the new industry.',
    ],
    example: {
      title: 'Customer Success to UX Research Pivot',
      scenario: 'Connecting 6 years of customer interviewing to UX Research roles.',
      snippet:
        'Transitioning from B2B Customer Success into UX Research, pairing 60+ enterprise discovery interviews with hands-on usability studies.',
    },
    benefits: [
      'Hybrid section ordering spotlights transferable skills and new projects first.',
      'Built-in career-change summary templates save drafting time.',
      'Zero lock-in—reorder sections freely via drag-and-drop.',
    ],
    faqs: [
      {
        question: 'What layout works best for career changers?',
        answer: 'A hybrid (combination) order placing Summary, Skills, and Projects above reverse-chronological Work Experience works well for most career pivots.',
      },
    ],
    relatedSlugs: ['resume-builder', 'resume-format-generator', 'professional-skills-matcher', 'cover-letter-generator'],
  },
  {
    id: 'entry-level-resume-builder',
    slug: 'entry-level-resume-builder',
    name: 'Entry-Level Resume Builder',
    shortDescription:
      'Balanced 1-page format for early-career professionals (0–2 years experience) combining core skills, initial roles, and education.',
    categorySlug: 'resume-builder-tools',
    toolType: 'builder',
    icon: 'UserCheck',
    recentlyAdded: true,
    countries: ALL_COUNTRIES,
    keywords: ['entry level resume', 'junior resume', 'early career resume', '0-2 years resume'],
    seoTitle: 'Free Entry-Level Resume Builder (0–2 Years Experience) | RajResumeBox',
    seoDescription:
      'Build a sharp 1-page entry-level resume balancing practical skills, first roles, certifications, and education with free PDF download.',
    howToUse: [
      'Confirm your target country and Entry-Level preset.',
      'Add a short summary focused on tools, reliability, and measurable early wins.',
      'List your first roles, traineeships, or freelance work with quantified bullets.',
      'Keep your resume focused on one clean printable page.',
      'Export selectable-text PDF or print directly.',
    ],
    example: {
      title: 'Junior Marketing Associate Summary',
      scenario: 'Applying for associate roles with 1–2 years of practical experience.',
      snippet:
        'Marketing associate with 1.5 years managing SEO content and GA4 reporting; lifted newsletter open rates from 24% to 33%.',
    },
    benefits: [
      'Balanced spacing makes early-career experience look structured and complete.',
      'Checklist flags missing metrics or contact fields before exporting.',
      'Works seamlessly across Android, iPhone, tablet, and desktop browsers.',
    ],
    faqs: [
      {
        question: 'How is Entry-Level different from Fresher?',
        answer: 'Fresher prioritizes Education and Projects for new graduates, while Entry-Level brings Skills and initial work experience higher up for candidates with 0–2 years on the job.',
      },
    ],
    relatedSlugs: ['fresher-resume-builder', 'professional-resume-builder', 'ats-resume-checker', 'resume-builder'],
  },
];

export function getToolBySlug(slug: string): ToolMeta | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(categorySlug: string): ToolMeta[] {
  return TOOLS.filter((t) => t.categorySlug === categorySlug);
}

export function getPopularTools(): ToolMeta[] {
  return TOOLS.filter((t) => t.popular);
}

export function getFeaturedTools(): ToolMeta[] {
  return TOOLS.filter((t) => t.featured);
}

export function getRecentlyAddedTools(): ToolMeta[] {
  return TOOLS.filter((t) => t.recentlyAdded);
}

export function getToolsByCountry(countrySlug: string): ToolMeta[] {
  return TOOLS.filter((t) => t.countries.includes(countrySlug));
}

export function getRelatedTools(slugs: string[]): ToolMeta[] {
  return slugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolMeta => Boolean(t));
}

export function searchTools(query: string): ToolMeta[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return TOOLS;
  const terms = normalized.split(/\s+/).filter(Boolean);
  return TOOLS.filter((tool) => {
    const category = getCategoryBySlug(tool.categorySlug);
    const haystack = [
      tool.name,
      tool.shortDescription,
      tool.toolType,
      tool.categorySlug.replace(/-/g, ' '),
      category?.name || '',
      category?.shortName || '',
      ...tool.countries,
      ...tool.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}

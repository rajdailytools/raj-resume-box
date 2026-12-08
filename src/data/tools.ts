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
  icon: string;
  popular?: boolean;
  keywords: string[];
  seoTitle: string;
  seoDescription: string;
  howToUse: string[];
  example: ToolExample;
  benefits: string[];
  faqs: ToolFaq[];
  relatedSlugs: string[];
}

export const TOOLS: ToolMeta[] = [
  {
    id: 'resume-builder',
    slug: 'resume-builder',
    name: 'Resume Builder',
    shortDescription:
      'Create a complete, job-ready resume with multiple professional templates, live preview, section controls, and instant PDF export.',
    categorySlug: 'resume-builder-tools',
    icon: 'FileText',
    popular: true,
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
    relatedSlugs: ['ats-resume-checker', 'cover-letter-generator', 'resume-summary-generator', 'cv-maker'],
  },
  {
    id: 'fresher-resume-builder',
    slug: 'fresher-resume-builder',
    name: 'Fresher Resume Builder',
    shortDescription:
      'Build an entry-level resume focused on academic strengths, capstone projects, certifications, and core skills for candidates without prior full-time jobs.',
    categorySlug: 'resume-builder-tools',
    icon: 'GraduationCap',
    popular: true,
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
    icon: 'Briefcase',
    popular: true,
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
    relatedSlugs: ['resume-summary-generator', 'ats-resume-checker', 'linkedin-headline-generator', 'cover-letter-generator'],
  },
  {
    id: 'internship-resume-builder',
    slug: 'internship-resume-builder',
    name: 'Internship Resume Builder',
    shortDescription:
      'Create a targeted student resume for summer internships, co-ops, and research assistantships with coursework, projects, and availability.',
    categorySlug: 'resume-builder-tools',
    icon: 'BookMarked',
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
    relatedSlugs: ['fresher-resume-builder', 'cover-letter-generator', 'resume-objective-generator', 'thank-you-email-generator'],
  },
  {
    id: 'cv-maker',
    slug: 'cv-maker',
    name: 'CV Maker',
    shortDescription:
      'Generate a comprehensive Curriculum Vitae covering career history, education, achievements, memberships, languages, and references.',
    categorySlug: 'cv-maker-tools',
    icon: 'BookOpen',
    popular: true,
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
    icon: 'Library',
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
    relatedSlugs: ['cv-maker', 'professional-bio-generator', 'reference-letter-generator', 'cover-letter-generator'],
  },
  {
    id: 'cover-letter-generator',
    slug: 'cover-letter-generator',
    name: 'Cover Letter Generator',
    shortDescription:
      'Generate customized, role-specific cover letters aligned to the job title, company, your core skills, and standout achievements.',
    categorySlug: 'cover-letter-tools',
    icon: 'Mail',
    popular: true,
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
    relatedSlugs: ['job-application-letter-generator', 'thank-you-email-generator', 'resume-builder', 'ats-resume-checker'],
  },
  {
    id: 'job-application-letter-generator',
    slug: 'job-application-letter-generator',
    name: 'Job Application Letter Generator',
    shortDescription:
      'Draft formal job application letters complete with subject line, vacancy reference, qualifications summary, and enclosure checklist.',
    categorySlug: 'cover-letter-tools',
    icon: 'FileSignature',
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
    relatedSlugs: ['cover-letter-generator', 'cv-maker', 'reference-letter-generator', 'resume-builder'],
  },
  {
    id: 'thank-you-email-generator',
    slug: 'thank-you-email-generator',
    name: 'Thank You Email Generator',
    shortDescription:
      'Write thoughtful post-interview follow-up and thank-you emails that reinforce key conversation points and keep your candidacy top of mind.',
    categorySlug: 'cover-letter-tools',
    icon: 'Send',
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
    relatedSlugs: ['interview-introduction-generator', 'cover-letter-generator', 'reference-letter-generator', 'linkedin-headline-generator'],
  },
  {
    id: 'ats-resume-checker',
    slug: 'ats-resume-checker',
    name: 'ATS Resume Checker',
    shortDescription:
      'Analyze your resume locally in the browser for section completeness, formatting issues, readability signals, and job-description keyword alignment.',
    categorySlug: 'ats-optimization-tools',
    icon: 'ScanSearch',
    popular: true,
    keywords: ['ats', 'resume checker', 'keyword match', 'resume audit', 'ats score', 'job description'],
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
    relatedSlugs: ['resume-builder', 'resume-skills-generator', 'resume-summary-generator', 'cover-letter-generator'],
  },
  {
    id: 'resume-summary-generator',
    slug: 'resume-summary-generator',
    name: 'Resume Summary Generator',
    shortDescription:
      'Generate crisp, impact-oriented professional resume summaries tailored to your role, years of experience, core skills, and key achievements.',
    categorySlug: 'ats-optimization-tools',
    icon: 'AlignLeft',
    popular: true,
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
    relatedSlugs: ['resume-objective-generator', 'resume-builder', 'experienced-resume-builder', 'ats-resume-checker'],
  },
  {
    id: 'resume-objective-generator',
    slug: 'resume-objective-generator',
    name: 'Resume Objective Generator',
    shortDescription:
      'Craft focused resume objectives for students, fresh graduates, interns, and career switchers highlighting skills and value to the employer.',
    categorySlug: 'ats-optimization-tools',
    icon: 'Target',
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
    relatedSlugs: ['fresher-resume-builder', 'career-objective-generator', 'resume-summary-generator', 'internship-resume-builder'],
  },
  {
    id: 'resume-skills-generator',
    slug: 'resume-skills-generator',
    name: 'Resume Skills Generator',
    shortDescription:
      'Discover and organize role-specific technical skills, industry tools, and workplace competencies formatted cleanly for modern resumes.',
    categorySlug: 'ats-optimization-tools',
    icon: 'Layers',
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
    relatedSlugs: ['ats-resume-checker', 'resume-builder', 'resume-summary-generator', 'linkedin-headline-generator'],
  },
  {
    id: 'professional-bio-generator',
    slug: 'professional-bio-generator',
    name: 'Professional Bio Generator',
    shortDescription:
      'Create polished first-person or third-person professional biographies for LinkedIn About sections, speaker profiles, and company websites.',
    categorySlug: 'career-writing-tools',
    icon: 'UserCheck',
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
    id: 'career-objective-generator',
    slug: 'career-objective-generator',
    name: 'Career Objective Generator',
    shortDescription:
      'Generate industry-tailored career objective statements across 12+ job categories aligned with your career level and long-term direction.',
    categorySlug: 'career-writing-tools',
    icon: 'Compass',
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
    relatedSlugs: ['resume-objective-generator', 'fresher-resume-builder', 'resume-skills-generator', 'professional-bio-generator'],
  },
  {
    id: 'linkedin-headline-generator',
    slug: 'linkedin-headline-generator',
    name: 'LinkedIn Headline Generator',
    shortDescription:
      'Create high-clarity, searchable LinkedIn headlines within the 220-character limit with live profile card preview and proven formulas.',
    categorySlug: 'career-writing-tools',
    icon: 'Sparkles',
    popular: true,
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
    id: 'interview-introduction-generator',
    slug: 'interview-introduction-generator',
    name: 'Interview Introduction Generator',
    shortDescription:
      'Build a structured Present–Past–Future self-introduction script for "Tell me about yourself" interview questions with timed speaking estimates.',
    categorySlug: 'interview-preparation-tools',
    icon: 'Mic',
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
    relatedSlugs: ['thank-you-email-generator', 'fresher-resume-builder', 'professional-bio-generator', 'cover-letter-generator'],
  },
  {
    id: 'reference-letter-generator',
    slug: 'reference-letter-generator',
    name: 'Reference Letter Generator',
    shortDescription:
      'Generate formal, editable professional and academic recommendation letters with letterhead formatting, concrete endorsement examples, and PDF export.',
    categorySlug: 'interview-preparation-tools',
    icon: 'Award',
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
    const haystack = [
      tool.name,
      tool.shortDescription,
      tool.categorySlug.replace(/-/g, ' '),
      ...tool.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}

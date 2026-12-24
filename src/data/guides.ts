export type GuideTopicGroup =
  | 'writing'
  | 'career-stage'
  | 'applications'
  | 'global';

export interface GuideArticle {
  slug: string;
  title: string;
  summary: string;
  readTime: string;
  keyTakeaways: string[];
  sections: Array<{
    heading: string;
    body: string;
  }>;
}

export interface GuideTopic {
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  gradient: string;
  group: GuideTopicGroup;
  relatedToolSlugs: Array<{ label: string; to: string }>;
  publishedGuides: GuideArticle[];
}

export const GUIDE_GROUPS: Array<{ id: 'all' | GuideTopicGroup; label: string }> = [
  { id: 'all', label: 'All Topics' },
  { id: 'writing', label: 'Writing & Formatting' },
  { id: 'career-stage', label: 'Career Stage' },
  { id: 'applications', label: 'Applications & Interviews' },
  { id: 'global', label: 'International & Skills' },
];

export const GUIDE_TOPICS: GuideTopic[] = [
  {
    slug: 'resume-writing-guides',
    title: 'Resume Writing Guides',
    shortDescription:
      'Step-by-step advice on structuring summaries, writing achievement-focused bullets, and keeping resumes concise and scannable.',
    icon: 'FileText',
    gradient: 'from-[#6D28D9] via-[#7C3AED] to-[#A78BFA]',
    group: 'writing',
    relatedToolSlugs: [
      { label: 'International Resume Builder', to: '/resume-builder' },
      { label: 'Resume Summary Generator', to: '/tools/resume-summary-generator' },
      { label: 'Work Experience Generator', to: '/tools/work-experience-generator' },
    ],
    publishedGuides: [
      {
        slug: 'how-to-write-a-clear-professional-resume',
        title: 'How to Write a Clear, High-Impact Resume',
        summary: 'A practical blueprint covering header details, summaries, action-oriented bullets, and proofreading.',
        readTime: '4 min read',
        keyTakeaways: [
          'Lead every bullet with a strong verb and explain the concrete result or scope.',
          'Keep contact headers clean: name, city/region, email, phone, and optional portfolio/LinkedIn.',
          'Tailor your top summary and top skills to mirror the exact role you are applying for.',
        ],
        sections: [
          {
            heading: 'Start With a Focused Summary',
            body: 'Your summary sits at the top of the page and gives a recruiter immediate context in 2 to 3 crisp sentences. State your core role identity, strongest domain skills, and one concrete area where you create value rather than using vague adjectives.',
          },
          {
            heading: 'Turn Job Duties Into Outcomes',
            body: 'Instead of listing daily responsibilities like "responsible for reports," write what changed because of your work: "automated weekly KPI reporting in SQL and spreadsheets, cutting manual prep time from 6 hours to 45 minutes." Even without percentages, naming the tool, audience, or problem solved adds credibility.',
          },
          {
            heading: 'Edit Tightly Before Exporting',
            body: 'Remove outdated high-school details once you have college or work history, fix inconsistent date ranges, and check spelling of company names and technologies. Reading the document aloud catches awkward phrasing quickly.',
          },
        ],
      },
    ],
  },
  {
    slug: 'cv-writing-guides',
    title: 'CV Writing Guides',
    shortDescription:
      'Learn when to send a full Curriculum Vitae instead of a resume, and how to organize research, publications, and academic appointments.',
    icon: 'BookOpen',
    gradient: 'from-[#EC4899] via-[#DB2777] to-[#BE185D]',
    group: 'writing',
    relatedToolSlugs: [
      { label: 'CV Maker', to: '/tools/cv-maker' },
      { label: 'Academic CV Builder', to: '/tools/academic-cv-builder' },
      { label: 'Academic Resume Builder', to: '/tools/academic-resume-builder' },
    ],
    publishedGuides: [
      {
        slug: 'resume-vs-cv-structure-guide',
        title: 'CV vs. Resume: How to Structure a Complete Curriculum Vitae',
        summary: 'Understand the differences in length, academic sections, and regional terminology across global hiring markets.',
        readTime: '4 min read',
        keyTakeaways: [
          'In academia and research, a CV documents your full scholarly record and often exceeds two pages.',
          'In regions such as the UK, Europe, and parts of Asia, "CV" commonly refers to a concise 1–2 page job application document.',
          'Group publications, teaching, grants, and conference presentations under clear reverse-chronological headings.',
        ],
        sections: [
          {
            heading: 'Clarify What the Employer Expects',
            body: 'Always match the role type and location. A faculty, fellowship, or lab position usually expects full citations, research areas, and teaching history. A corporate position asking for a CV outside North America usually expects a tight two-page career summary.',
          },
          {
            heading: 'Maintain Consistent Citations',
            body: 'Pick one citation style across your entire publications and presentations list, bold your own name in multi-author papers, and separate peer-reviewed articles from preprints or posters so committees can scan accurately.',
          },
          {
            heading: 'Keep Navigation Effortless',
            body: 'Add clean section rules, consistent margins, and page numbers on multi-page CVs. Including your name and "Curriculum Vitae" in a subtle footer helps printed packets stay organized.',
          },
        ],
      },
    ],
  },
  {
    slug: 'fresher-resume-guides',
    title: 'Fresher Resume Guides',
    shortDescription:
      'Build confidence with no full-time experience by featuring academic projects, internships, certifications, and practical skills.',
    icon: 'GraduationCap',
    gradient: 'from-[#10B981] via-[#059669] to-[#047857]',
    group: 'career-stage',
    relatedToolSlugs: [
      { label: 'Fresher Resume Builder', to: '/tools/fresher-resume-builder' },
      { label: 'Student Resume Builder', to: '/tools/student-resume-builder' },
      { label: 'Internship Resume Builder', to: '/tools/internship-resume-builder' },
    ],
    publishedGuides: [
      {
        slug: 'strong-fresher-resume-without-full-time-experience',
        title: 'How to Build a Strong Fresher Resume With No Full-Time Experience',
        summary: 'Put education, coursework, capstones, and volunteer projects to work on a crisp one-page resume.',
        readTime: '4 min read',
        keyTakeaways: [
          'Keep your fresher resume cleanly focused on one well-spaced page.',
          'Place Education and Relevant Projects directly beneath your career objective.',
          'Describe the problem, stack/method, and final result for every project or internship.',
        ],
        sections: [
          {
            heading: 'Lead With Potential and Preparation',
            body: 'Employers hiring freshers look for fundamentals, curiosity, and evidence that you can finish projects. Place your degree, institution, graduation year, and optional strong GPA/honors near the top.',
          },
          {
            heading: 'Document Projects Like Mini Roles',
            body: 'Treat capstone projects, hackathons, and lab builds like work experience. Name the project, list the tools used, explain your specific contribution, and link to a live demo or clean repository if public.',
          },
          {
            heading: 'Skip Irrelevant Filler',
            body: 'Avoid listing generic traits such as "hardworking" or "team player" without proof. Instead, mention club leadership, peer tutoring, or event coordination that demonstrates collaboration naturally.',
          },
        ],
      },
    ],
  },
  {
    slug: 'experienced-professional-resume-guides',
    title: 'Experienced Professional Resume Guides',
    shortDescription:
      'Highlight career growth, promotions, team leadership, and measurable impact across mid-level, senior, and executive roles.',
    icon: 'Briefcase',
    gradient: 'from-[#3B82F6] via-[#2563EB] to-[#1E40AF]',
    group: 'career-stage',
    relatedToolSlugs: [
      { label: 'Experienced Resume Builder', to: '/tools/experienced-resume-builder' },
      { label: 'Executive Resume Builder', to: '/tools/executive-resume-builder' },
      { label: 'Career Change Resume Builder', to: '/tools/career-change-resume-builder' },
    ],
    publishedGuides: [
      {
        slug: 'showcasing-progression-and-leadership',
        title: 'Showcasing Career Progression & Impact on an Experienced Resume',
        summary: 'Learn how to condense older roles, highlight promotions, and quantify business outcomes credibly.',
        readTime: '5 min read',
        keyTakeaways: [
          'Give your most recent 5–8 years the richest detail; summarize earlier roles briefly.',
          'Show internal promotions under the same company header so upward growth stands out.',
          'Prioritize outcomes in revenue, reliability, quality, speed, cost, or team capability.',
        ],
        sections: [
          {
            heading: 'Focus on Scope and Ownership',
            body: 'As you grow more senior, hiring managers care less about routine tasks and more about decisions you owned. Specify team size, budgets, stakeholder levels, or cross-functional complexity when truthful.',
          },
          {
            heading: 'Curate Instead of Accumulating',
            body: 'A strong experienced resume is edited, not exhaustive. Two tightly curated pages outperform a four-page history filled with outdated tools and early-career duties unrelated to your target position.',
          },
          {
            heading: 'Frame Career Transitions Clearly',
            body: 'If pivoting industries, use your summary and top 3 bullets per role to foreground transferable methods—project delivery, analysis, client communication, or operations—rather than insider jargon from your prior sector.',
          },
        ],
      },
    ],
  },
  {
    slug: 'ats-resume-optimization',
    title: 'ATS Resume Optimization',
    shortDescription:
      'Make your resume easy to parse for applicant tracking software with standard headings, selectable text, and honest keyword clarity.',
    icon: 'ScanSearch',
    gradient: 'from-[#0EA5E9] via-[#2563EB] to-[#1D4ED8]',
    group: 'writing',
    relatedToolSlugs: [
      { label: 'ATS Resume Checker', to: '/tools/ats-resume-checker' },
      { label: 'Resume Keyword Optimizer', to: '/tools/resume-keyword-optimizer' },
      { label: 'Resume Checker', to: '/tools/resume-checker' },
    ],
    publishedGuides: [
      {
        slug: 'practical-ats-readability-checklist',
        title: 'Practical ATS Readability Checklist (Without Myths or Gimmicks)',
        summary: 'Understand how applicant tracking software reads files and how to avoid real parsing pitfalls.',
        readTime: '4 min read',
        keyTakeaways: [
          'Export real selectable-text PDFs instead of flattened screenshots or image scans.',
          'Use conventional section labels: Summary, Experience, Education, Skills, Certifications.',
          'Weave job-description terms naturally inside truthful bullets—never stuff hidden keywords.',
        ],
        sections: [
          {
            heading: 'Prioritize Structure Over Tricks',
            body: 'Applicant tracking systems organize your document into structured profile fields for recruiters to search and review. Clean typography, predictable headings, and simple single-column or clean two-column layouts reduce misreads.',
          },
          {
            heading: 'Mirror Exact Role Vocabulary Honestly',
            body: 'If a posting writes "SQL" and "Stakeholder Management" and you genuinely hold those skills, include those exact terms in your Skills section and work bullets rather than relying solely on indirect synonyms.',
          },
          {
            heading: 'Test Selectability Before Sending',
            body: 'Open your exported PDF, press Ctrl+A / Cmd+A, and paste into a plain text editor. If the words appear in a clean reading order without garbled characters or missing contact details, your file is readable by both software and humans.',
          },
        ],
      },
    ],
  },
  {
    slug: 'cover-letter-guides',
    title: 'Cover Letter Guides',
    shortDescription:
      'Write concise, tailored cover letters that open with purpose, connect proof to the job, and close with confidence.',
    icon: 'Mail',
    gradient: 'from-[#FB923C] via-[#F97316] to-[#EA580C]',
    group: 'applications',
    relatedToolSlugs: [
      { label: 'Cover Letter Generator', to: '/tools/cover-letter-generator' },
      { label: 'Cover Letter Formatter', to: '/tools/cover-letter-formatter' },
      { label: 'Job Application Letter', to: '/tools/job-application-letter-generator' },
    ],
    publishedGuides: [
      {
        slug: 'four-paragraph-cover-letter-formula',
        title: 'The 4-Paragraph Cover Letter Formula That Respects Recruiter Time',
        summary: 'Draft targeted 250–350 word cover letters that complement your resume instead of repeating it.',
        readTime: '3 min read',
        keyTakeaways: [
          'Keep the entire letter under one page—ideally 250 to 350 words.',
          'Paragraph 2 should connect one concrete achievement directly to the employer’s priorities.',
          'Use matching name, header contact line, and accent color across your resume and letter.',
        ],
        sections: [
          {
            heading: 'Skip Generic Openers',
            body: 'Open directly with the role title, where your background fits, and a specific reason the company or team interests you. Named salutations ("Dear Ms. Nair,") feel more thoughtful when the hiring contact is listed.',
          },
          {
            heading: 'Prove Fit With One Focused Story',
            body: 'Choose one or two highlights from your resume and add the brief context a bullet cannot carry: what challenge existed, how you approached it, and what improved as a result.',
          },
          {
            heading: 'Match Regional Closing Norms',
            body: 'In North America, "Sincerely," works across nearly all settings. In the UK, India, Australia, and Singapore, "Yours sincerely," is standard when writing to a named person and "Yours faithfully," when the name is unknown.',
          },
        ],
      },
    ],
  },
  {
    slug: 'linkedin-profile-guides',
    title: 'LinkedIn Profile Guides',
    shortDescription:
      'Align your headline, About summary, experience bullets, and featured projects with your resume for a consistent professional presence.',
    icon: 'UserCheck',
    gradient: 'from-[#0284C7] via-[#0369A1] to-[#075985]',
    group: 'applications',
    relatedToolSlugs: [
      { label: 'LinkedIn Headline Generator', to: '/tools/linkedin-headline-generator' },
      { label: 'Professional Bio Generator', to: '/tools/professional-bio-generator' },
      { label: 'Resume Skills Generator', to: '/tools/resume-skills-generator' },
    ],
    publishedGuides: [
      {
        slug: 'align-linkedin-profile-with-resume',
        title: 'How to Align Your LinkedIn Profile With Your Resume',
        summary: 'Craft a searchable headline, readable About narrative, and consistent employment timeline.',
        readTime: '3 min read',
        keyTakeaways: [
          'Combine your role focus, top skills, and target value in a crisp headline.',
          'Keep job titles, employers, and date ranges consistent with your resume.',
          'Write your About section in a natural first-person voice broken into short paragraphs.',
        ],
        sections: [
          {
            heading: 'Make Your Headline Do Real Work',
            body: 'Your headline appears in search results and next to every comment. Move past just a job title by adding 2–3 core areas of expertise, such as "Frontend Developer | React, TypeScript & Accessible UI Systems."',
          },
          {
            heading: 'Use the About Section for Context',
            body: 'Where a resume is telegraphic and third-person, LinkedIn lets you explain what problems energize you, key career themes, and how recruiters or collaborators should reach out.',
          },
          {
            heading: 'Keep Timeline Accuracy High',
            body: 'Verify that employer names, roles, and months match your resume PDF so hiring managers reviewing both side-by-side see one trustworthy career story.',
          },
        ],
      },
    ],
  },
  {
    slug: 'interview-preparation-guides',
    title: 'Interview Preparation Guides',
    shortDescription:
      'Structure confident self-introductions, STAR behavioral answers, smart questions for interviewers, and polite follow-up notes.',
    icon: 'Mic',
    gradient: 'from-[#9333EA] via-[#7C3AED] to-[#6D28D9]',
    group: 'applications',
    relatedToolSlugs: [
      { label: 'Interview Introduction', to: '/tools/interview-introduction-generator' },
      { label: 'Interview Question Generator', to: '/tools/interview-question-generator' },
      { label: 'Thank You Email Generator', to: '/tools/thank-you-email-generator' },
    ],
    publishedGuides: [
      {
        slug: 'star-method-and-self-introduction-guide',
        title: 'Preparing Confident Introductions & STAR Behavioral Answers',
        summary: 'Build 5 reusable stories and a 60-second introduction that handle most modern job interviews.',
        readTime: '4 min read',
        keyTakeaways: [
          'Structure "Tell me about yourself" as Present → Past → Future in about 60–90 seconds.',
          'Use STAR (Situation, Task, Action, Result) to keep behavioral answers grounded and concise.',
          'Prepare 2–3 thoughtful questions about role success, team workflow, and upcoming priorities.',
        ],
        sections: [
          {
            heading: 'Master the Opening Minute',
            body: 'Briefly state what you currently do or study, share one or two relevant highlights from your background, and connect why this exact role is the logical next step.',
          },
          {
            heading: 'Build a Reusable Story Bank',
            body: 'Write down five real examples covering problem solving, teamwork conflict, tight deadline delivery, learning something new, and a mistake you corrected. Practice saying each out loud in two minutes without memorizing scripts word-for-word.',
          },
          {
            heading: 'Follow Up Promptly and Politely',
            body: 'Send a concise thank-you email within 24 hours referencing one specific topic from the conversation and reiterating your interest.',
          },
        ],
      },
    ],
  },
  {
    slug: 'career-development-guides',
    title: 'Career Development Guides',
    shortDescription:
      'Plan practical skill milestones, quarterly career goals, role transitions, and sustainable long-term professional growth.',
    icon: 'TrendingUp',
    gradient: 'from-[#7C3AED] via-[#6D28D9] to-[#4C1D95]',
    group: 'career-stage',
    relatedToolSlugs: [
      { label: 'Career Path Planner', to: '/tools/career-path-planner' },
      { label: 'Career Objective Generator', to: '/tools/career-objective-generator' },
      { label: 'Professional Skills Matcher', to: '/tools/professional-skills-matcher' },
    ],
    publishedGuides: [
      {
        slug: 'planning-90-day-skill-and-career-milestones',
        title: 'Planning Practical 90-Day Skill & Career Growth Milestones',
        summary: 'Turn vague career goals into focused quarterly learning projects and measurable progress checks.',
        readTime: '4 min read',
        keyTakeaways: [
          'Compare 5–10 target job postings to identify the 2–3 skill gaps that matter most.',
          'Pair learning with one tangible output (project, write-up, or workflow improvement).',
          'Update your resume quarterly while achievements and metrics are still fresh.',
        ],
        sections: [
          {
            heading: 'Audit Target Roles Before Studying Randomly',
            body: 'Instead of jumping between unrelated courses, read real postings for the next role you want. Notice repeating tools, responsibilities, and credentials so your energy compounds in the right direction.',
          },
          {
            heading: 'Keep a Monthly Impact Log',
            body: 'Save a quick private note each month listing problems you solved, feedback received, and numbers you influenced. When it is time to refresh your resume or prepare for a review, you already have accurate facts ready.',
          },
          {
            heading: 'Review Progress Every Quarter',
            body: 'Evaluate what worked, retire habits that stalled, and pick one clear priority for the next 90 days.',
          },
        ],
      },
    ],
  },
  {
    slug: 'international-resume-guides',
    title: 'International Resume Guides',
    shortDescription:
      'Prepare applications across global hiring regions using appropriate paper sizes, date formats, phone codes, and local conventions.',
    icon: 'Globe',
    gradient: 'from-[#6366F1] via-[#4F46E5] to-[#4338CA]',
    group: 'global',
    relatedToolSlugs: [
      { label: 'International Resume Builder', to: '/resume-builder' },
      { label: 'CV Maker', to: '/tools/cv-maker' },
      { label: 'Cover Letter Generator', to: '/tools/cover-letter-generator' },
    ],
    publishedGuides: [
      {
        slug: 'adapting-resumes-for-international-applications',
        title: 'Adapting One Resume for International Applications',
        summary: 'Adjust paper sizing, date formats, contact codes, and optional personal fields accurately by region.',
        readTime: '4 min read',
        keyTakeaways: [
          'Use US Letter for the USA and Canada, and A4 across the UK, Europe, India, Australia, UAE, Singapore, and Japan.',
          'Always include your international calling code (e.g., +91, +1, +44) and unambiguous date labels (e.g., "May 2024").',
          'Use the built-in Target Country dropdown inside our Resume Builder, CV Maker, and Cover Letter tools to adjust formats automatically.',
        ],
        sections: [
          {
            heading: 'Eliminate Regional Ambiguity',
            body: 'Numeric dates like "04/07/2025" mean April 7 in the US and July 4 elsewhere. Writing month names ("Apr 2025") keeps timelines crystal clear for international reviewers.',
          },
          {
            heading: 'Respect Privacy Expectations',
            body: 'In the USA, Canada, UK, and Australia, resumes typically omit photos, date of birth, and marital status. In parts of Germany or Japan, conventions differ by employer—confirm directly with the posting rather than assuming.',
          },
          {
            heading: 'Translate Local Terms Into Clear Context',
            body: 'Explain regional degree acronyms or grading scales briefly when applying abroad so recruiters outside your home country understand your qualifications immediately.',
          },
        ],
      },
    ],
  },
  {
    slug: 'resume-formatting-guides',
    title: 'Resume Formatting Guides',
    shortDescription:
      'Choose balanced margins, readable typography, clear section hierarchy, and print-ready A4 or US Letter PDF exports.',
    icon: 'Layers',
    gradient: 'from-[#F97316] via-[#EA580C] to-[#C2410C]',
    group: 'writing',
    relatedToolSlugs: [
      { label: 'Resume Template Customizer', to: '/tools/resume-template-customizer' },
      { label: 'Resume Format Generator', to: '/tools/resume-format-generator' },
      { label: 'Resume PDF Exporter', to: '/tools/resume-pdf-exporter' },
    ],
    publishedGuides: [
      {
        slug: 'clean-layout-and-pdf-export-standards',
        title: 'Clean Resume Layout, Typography & PDF Export Standards',
        summary: 'Practical visual rules that keep resumes effortless to read on screen and crisp when printed.',
        readTime: '3 min read',
        keyTakeaways: [
          'Use 10–11pt body text, generous line spacing, and clean 0.5–0.75 inch margins.',
          'Limit yourself to one readable font family (or one heading + body pairing) and one calm accent color.',
          'Always save final files with a clear filename like Firstname-Lastname-Resume.pdf.',
        ],
        sections: [
          {
            heading: 'Design for the Six-Second Scan',
            body: 'Strong visual hierarchy relies on contrast in size, weight, and spacing—not heavy boxes or bright backgrounds. Make your name, section headings, job titles, and dates immediately distinguishable.',
          },
          {
            heading: 'Check Page Breaks Before Exporting',
            body: 'Avoid stranding a section heading at the bottom of page one while its content starts on page two. Adjust vertical padding slightly or trim a redundant line so pages balance cleanly.',
          },
          {
            heading: 'Choose PDF Unless Asked Otherwise',
            body: 'PDF locks layout across Mac, Windows, and mobile viewers. Keep a plain-text or JSON backup so future updates take minutes.',
          },
        ],
      },
    ],
  },
  {
    slug: 'professional-skills-guides',
    title: 'Professional Skills Guides',
    shortDescription:
      'Organize technical, domain, tool, and interpersonal skills accurately so recruiters see strengths quickly without clutter.',
    icon: 'Compass',
    gradient: 'from-[#14B8A6] via-[#0D9488] to-[#0F766E]',
    group: 'global',
    relatedToolSlugs: [
      { label: 'Resume Skills Generator', to: '/tools/resume-skills-generator' },
      { label: 'Professional Skills Matcher', to: '/tools/professional-skills-matcher' },
      { label: 'Work Experience Generator', to: '/tools/work-experience-generator' },
    ],
    publishedGuides: [
      {
        slug: 'how-to-group-and-prove-skills-on-a-resume',
        title: 'How to Group, Prioritize & Prove Professional Skills',
        summary: 'Replace cluttered skill clouds and arbitrary progress bars with clear categorized skill lists.',
        readTime: '3 min read',
        keyTakeaways: [
          'Group skills cleanly by category (e.g., Technical Tools, Analysis & Strategy, Languages).',
          'Skip subjective star ratings or percentage bars—show proficiency through real work bullets instead.',
          'Order the most job-relevant skills first within each row.',
        ],
        sections: [
          {
            heading: 'Categorize for Instant Scanning',
            body: 'A flat list of 25 keywords forces the reader to hunt. Splitting into 2–4 clean categories lets hiring managers spot exact tools and domain strengths in seconds.',
          },
          {
            heading: 'Back Key Skills With Evidence',
            body: 'Any skill listed in your Skills section should ideally appear at least once inside an experience, project, or certification bullet explaining how you actually applied it.',
          },
          {
            heading: 'Keep Proficiency Claims Honest',
            body: 'Use plain labels like Native, Fluent, or Conversational for spoken languages, and avoid listing tools you have only glanced at—expect technical or practical follow-up questions during interviews.',
          },
        ],
      },
    ],
  },
];

export function getTotalPublishedGuides(): number {
  return GUIDE_TOPICS.reduce((sum, topic) => sum + topic.publishedGuides.length, 0);
}

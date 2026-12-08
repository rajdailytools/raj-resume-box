import type { BuilderMode, BuilderModeConfig, ResumeDocumentData } from './resumeTypes';

function createEmptyData(): ResumeDocumentData {
  return {
    personal: {
      fullName: '',
      headline: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: '',
      extraField: '',
    },
    summary: '',
    experiences: [],
    education: [],
    skills: '',
    projects: [],
    certifications: [],
    languages: [],
    references: [],
    publications: [],
    activities: '',
  };
}

export const BUILDER_PRESETS: Record<BuilderMode, BuilderModeConfig> = {
  resume: {
    mode: 'resume',
    storageKey: 'rajresumebox-draft-resume',
    defaultTemplate: 'executive',
    summaryLabel: 'Professional Summary',
    summaryPlaceholder: 'Summarize your experience, key competencies, and measurable career outcomes in 2–4 lines.',
    experienceLabel: 'Work Experience',
    educationDetailsLabel: 'Honors / Key Coursework (Optional)',
    extraPersonalLabel: 'Portfolio / GitHub (Optional)',
    extraPersonalPlaceholder: 'github.com/username',
    activitiesLabel: 'Additional Achievements / Volunteering',
    activitiesPlaceholder: 'List notable awards, volunteering, or community leadership (one per line).',
    sectionOrder: [
      'summary',
      'experience',
      'projects',
      'education',
      'skills',
      'certifications',
      'languages',
      'references',
    ],
    defaultVisibility: {
      summary: true,
      experience: true,
      education: true,
      skills: true,
      projects: true,
      certifications: true,
      languages: true,
      references: false,
      publications: false,
      activities: false,
    },
    emptyData: createEmptyData(),
    sampleData: {
      personal: {
        fullName: 'Aarav Mehta',
        headline: 'Full-Stack Software Engineer',
        email: 'aarav.mehta@example.com',
        phone: '+91 98765 43210',
        location: 'Bengaluru, India',
        linkedin: 'linkedin.com/in/aaravmehta',
        website: 'aaravmehta.dev',
        extraField: 'github.com/aaravmehta',
      },
      summary:
        'Full-Stack Software Engineer with 4+ years of experience building responsive web applications and scalable APIs using React, TypeScript, and Node.js. Proven record of improving checkout conversion, reducing backend latency, and mentoring junior developers in agile product teams.',
      experiences: [
        {
          id: 'exp-1',
          role: 'Software Engineer II',
          organization: 'ClearGrid Technologies',
          location: 'Bengaluru, India',
          period: 'Jul 2023 – Present',
          highlights:
            'Led frontend migration from legacy templates to React and TypeScript, reducing page load times by 34%.\nDesigned PostgreSQL indexing and caching strategies that lowered peak API response latency from 420ms to 145ms.\nPartnered with product and QA to establish automated release checks across 12 microservices.',
        },
        {
          id: 'exp-2',
          role: 'Junior Software Developer',
          organization: 'Verve Commerce Solutions',
          location: 'Pune, India',
          period: 'Jun 2021 – Jun 2023',
          highlights:
            'Built reusable customer dashboard components and analytics charts serving 60,000+ monthly active users.\nIntegrated invoice PDF generation and role-based access workflows for B2B merchant accounts.',
        },
      ],
      education: [
        {
          id: 'edu-1',
          degree: 'B.Tech in Computer Science & Engineering',
          institution: 'National Institute of Technology, Bhopal',
          location: 'Bhopal, India',
          period: '2017 – 2021',
          score: 'CGPA: 8.6 / 10',
          details: 'Data Structures, Operating Systems, Database Management Systems',
        },
      ],
      skills:
        'TypeScript, React, Next.js, Node.js, Express, PostgreSQL, Tailwind CSS, REST APIs, Git, Docker, Automated Testing',
      projects: [
        {
          id: 'proj-1',
          name: 'FinTrack Expense Ledger',
          techOrRole: 'React, TypeScript, IndexedDB',
          period: '2025',
          link: 'github.com/aaravmehta/fintrack',
          description:
            'Built an offline-first personal budgeting app with CSV import/export and category variance charts.',
        },
      ],
      certifications: [
        {
          id: 'cert-1',
          name: 'AWS Certified Developer – Associate',
          issuer: 'Amazon Web Services',
          date: '2024',
        },
      ],
      languages: [
        { id: 'lang-1', language: 'English', proficiency: 'Full Professional' },
        { id: 'lang-2', language: 'Hindi', proficiency: 'Native' },
      ],
      references: [
        {
          id: 'ref-1',
          name: 'Priya Nair',
          title: 'Engineering Manager',
          organization: 'ClearGrid Technologies',
          contact: 'Available upon request',
        },
      ],
      publications: [],
      activities: '',
    },
  },

  fresher: {
    mode: 'fresher',
    storageKey: 'rajresumebox-draft-fresher',
    defaultTemplate: 'modern',
    summaryLabel: 'Career Objective',
    summaryPlaceholder: 'State your target entry-level role, core academic/project strengths, and the value you aim to contribute.',
    experienceLabel: 'Training, Volunteering or Short Internships (Optional)',
    educationDetailsLabel: 'Relevant Coursework & Academic Honors',
    extraPersonalLabel: 'GitHub / Portfolio URL',
    extraPersonalPlaceholder: 'github.com/yourprofile',
    activitiesLabel: 'Extracurricular Activities & Achievements',
    activitiesPlaceholder: 'Hackathon finalist, technical club coordinator, scholarship recipient (one per line).',
    sectionOrder: [
      'summary',
      'education',
      'projects',
      'skills',
      'certifications',
      'experience',
      'activities',
      'languages',
    ],
    defaultVisibility: {
      summary: true,
      education: true,
      projects: true,
      skills: true,
      certifications: true,
      experience: true,
      activities: true,
      languages: true,
      references: false,
      publications: false,
    },
    emptyData: createEmptyData(),
    sampleData: {
      personal: {
        fullName: 'Riya Sharma',
        headline: 'Computer Science Graduate — Entry-Level Software Developer',
        email: 'riya.sharma@example.com',
        phone: '+91 91234 56789',
        location: 'Noida, India',
        linkedin: 'linkedin.com/in/riyasharma-dev',
        website: 'riyasharma.dev',
        extraField: 'github.com/riyasharma',
      },
      summary:
        'Detail-oriented B.Tech Computer Science graduate with strong foundations in JavaScript, React, SQL, and problem solving. Built full-stack academic projects focused on usability and clean architecture; seeking an entry-level Software Developer position to contribute reliable code and grow within an engineering team.',
      education: [
        {
          id: 'f-edu-1',
          degree: 'B.Tech in Computer Science & Engineering',
          institution: 'Jaypee Institute of Information Technology',
          location: 'Noida, India',
          period: '2022 – 2026',
          score: 'CGPA: 8.8 / 10',
          details: 'Coursework: Algorithms, Web Development, DBMS, Software Engineering, Cloud Fundamentals',
        },
        {
          id: 'f-edu-2',
          degree: 'Senior Secondary (Class XII, CBSE)',
          institution: 'Delhi Public School',
          location: 'Noida, India',
          period: '2022',
          score: '94.2%',
          details: 'Physics, Chemistry, Mathematics, Computer Science',
        },
      ],
      projects: [
        {
          id: 'f-proj-1',
          name: 'Campus Library Seat & Book Tracker',
          techOrRole: 'React, Node.js, PostgreSQL',
          period: 'Jan 2026 – Apr 2026',
          link: 'github.com/riyasharma/library-tracker',
          description:
            'Designed a real-time seat reservation and overdue alert portal tested by 180 students during finals week, cutting desk lookup delays.',
        },
        {
          id: 'f-proj-2',
          name: 'Personal Budget & Bill Splitter',
          techOrRole: 'TypeScript, Tailwind CSS',
          period: 'Aug 2025 – Oct 2025',
          link: 'github.com/riyasharma/split-ledger',
          description:
            'Created a mobile-responsive hostel expense tracker with automated balance settlement and CSV export.',
        },
      ],
      skills:
        'JavaScript, TypeScript, React, HTML5, CSS3, Tailwind CSS, Python, SQL, Git & GitHub, REST APIs, Problem Solving, Technical Documentation',
      certifications: [
        {
          id: 'f-cert-1',
          name: 'Meta Front-End Developer Professional Certificate',
          issuer: 'Coursera',
          date: '2025',
        },
        {
          id: 'f-cert-2',
          name: 'SQL for Data Analysis',
          issuer: 'HackerRank Verified',
          date: '2025',
        },
      ],
      experiences: [
        {
          id: 'f-exp-1',
          role: 'Web Development Trainee (Summer Industrial Training)',
          organization: 'TechVista Learning Labs',
          location: 'Remote',
          period: 'Jun 2025 – Jul 2025',
          highlights:
            'Completed a 6-week hands-on web engineering bootcamp covering responsive layouts, API integration, and Git workflows.\nCollaborated in a 3-student team to ship an inventory dashboard prototype on schedule.',
        },
      ],
      activities:
        'Core Member, University Coding Society — Organized 4 peer workshops on Git and responsive web design.\nFinalist, Smart Campus Hackathon 2025 (Top 5 out of 64 teams).',
      languages: [
        { id: 'f-lang-1', language: 'English', proficiency: 'Fluent' },
        { id: 'f-lang-2', language: 'Hindi', proficiency: 'Native' },
      ],
      references: [],
      publications: [],
    },
  },

  experienced: {
    mode: 'experienced',
    storageKey: 'rajresumebox-draft-experienced',
    defaultTemplate: 'executive',
    summaryLabel: 'Executive Summary',
    summaryPlaceholder: 'Highlight years of leadership, domain scope, strategic outcomes, and budget/team scale.',
    experienceLabel: 'Professional Experience & Quantified Impact',
    educationDetailsLabel: 'Honors / Specialization',
    extraPersonalLabel: 'Executive Profile / Notice Period',
    extraPersonalPlaceholder: 'Open to Senior Leadership Roles',
    activitiesLabel: 'Key Leadership Awards & Board / Advisory Roles',
    activitiesPlaceholder: 'Industry awards, keynote panels, advisory memberships (one per line).',
    sectionOrder: [
      'summary',
      'skills',
      'experience',
      'projects',
      'certifications',
      'education',
      'activities',
      'references',
    ],
    defaultVisibility: {
      summary: true,
      skills: true,
      experience: true,
      projects: true,
      certifications: true,
      education: true,
      activities: true,
      languages: false,
      references: false,
      publications: false,
    },
    emptyData: createEmptyData(),
    sampleData: {
      personal: {
        fullName: 'Vikramaditya Rao',
        headline: 'Senior Product & Operations Manager | B2B SaaS',
        email: 'vikram.rao@example.com',
        phone: '+91 98110 22448',
        location: 'Mumbai, India',
        linkedin: 'linkedin.com/in/vikramadityarao',
        website: 'vikramrao.in',
        extraField: '10+ Years Experience',
      },
      summary:
        'Results-driven Senior Product & Operations Manager with 10+ years scaling B2B SaaS delivery, pricing architecture, and cross-functional teams across India and APAC. Directed multi-quarter platform modernizations generating $6.4M in retained enterprise ARR while improving net retention from 104% to 118%.',
      skills:
        'Product Strategy, P&L Ownership, Enterprise SaaS, Go-To-Market Execution, OKR Governance, Stakeholder Alignment, SQL & BI Analytics, Agile Transformation, Vendor Negotiation',
      experiences: [
        {
          id: 'e-exp-1',
          role: 'Senior Product Operations Manager',
          organization: 'Meridian Cloud Systems',
          location: 'Mumbai, India',
          period: 'Apr 2022 – Present',
          highlights:
            'Managed a 14-person product operations and analytics group supporting 120+ engineers across four business units.\nRedesigned enterprise onboarding playbooks, cutting average client go-live duration from 46 days to 24 days.\nIntroduced quarterly roadmap capacity scoring that lifted on-time release predictability from 68% to 92%.',
        },
        {
          id: 'e-exp-2',
          role: 'Product Manager — Billing & Subscriptions',
          organization: 'FinBridge Technologies',
          location: 'Bengaluru, India',
          period: 'Aug 2018 – Mar 2022',
          highlights:
            'Owned self-serve subscription and invoicing modules processing $18M+ in annual transaction volume.\nLaunched usage-based tiering that expanded mid-market expansion revenue by 29% within two quarters.\nPartnered with Legal and Finance to achieve 100% GST and regional tax invoice compliance.',
        },
        {
          id: 'e-exp-3',
          role: 'Business Analyst',
          organization: 'StratEdge Consulting',
          location: 'Gurugram, India',
          period: 'Jul 2015 – Jul 2018',
          highlights:
            'Delivered market sizing, CRM workflow redesigns, and KPI dashboards for 9 retail and logistics clients.',
        },
      ],
      projects: [
        {
          id: 'e-proj-1',
          name: 'APAC Multi-Currency Billing Rollout',
          techOrRole: 'Program Lead — 5 Cross-Functional Teams',
          period: '2024',
          link: '',
          description:
            'Coordinated engineering, finance, and customer success to launch automated multi-currency invoicing across Singapore, UAE, and Australia.',
        },
      ],
      certifications: [
        {
          id: 'e-cert-1',
          name: 'Project Management Professional (PMP)',
          issuer: 'Project Management Institute',
          date: '2021',
        },
        {
          id: 'e-cert-2',
          name: 'Certified Scrum Product Owner (CSPO)',
          issuer: 'Scrum Alliance',
          date: '2019',
        },
      ],
      education: [
        {
          id: 'e-edu-1',
          degree: 'MBA in Strategy & Operations',
          institution: 'SP Jain Institute of Management & Research',
          location: 'Mumbai, India',
          period: '2013 – 2015',
          score: 'Dean’s Merit List',
          details: 'Corporate Strategy, Operations Research, Enterprise Analytics',
        },
      ],
      activities:
        'Speaker, SaaS Operations Forum Mumbai 2025 — "Scaling Release Governance Without Slowing Teams".\nMentor to 15+ early-career product managers through annual community cohorts.',
      languages: [{ id: 'e-lang-1', language: 'English', proficiency: 'Full Professional' }],
      references: [],
      publications: [],
    },
  },

  internship: {
    mode: 'internship',
    storageKey: 'rajresumebox-draft-internship',
    defaultTemplate: 'ats',
    summaryLabel: 'Internship Objective',
    summaryPlaceholder: 'Specify your target internship role, expected graduation, key skills, and availability window.',
    experienceLabel: 'Campus Leadership, Lab & Prior Internships',
    educationDetailsLabel: 'Relevant Coursework & Expected Graduation Details',
    extraPersonalLabel: 'Internship Availability',
    extraPersonalPlaceholder: 'Available May – Aug 2027 (Full-Time)',
    activitiesLabel: 'Student Clubs, Hackathons & Volunteer Work',
    activitiesPlaceholder: 'List student chapters, case competitions, or campus roles (one per line).',
    sectionOrder: [
      'summary',
      'education',
      'projects',
      'skills',
      'experience',
      'activities',
      'certifications',
    ],
    defaultVisibility: {
      summary: true,
      education: true,
      projects: true,
      skills: true,
      experience: true,
      activities: true,
      certifications: true,
      languages: false,
      references: false,
      publications: false,
    },
    emptyData: createEmptyData(),
    sampleData: {
      personal: {
        fullName: 'Karan Verma',
        headline: 'Data Analytics Intern Candidate | B.Sc. Economics & Data Science',
        email: 'karan.verma@example.com',
        phone: '+91 98990 11223',
        location: 'New Delhi, India',
        linkedin: 'linkedin.com/in/karanverma-data',
        website: 'github.com/karanverma-ds',
        extraField: 'Available May – August 2027 (Full-Time)',
      },
      summary:
        'Third-year Economics & Data Science undergraduate passionate about turning messy datasets into clear business recommendations. Skilled in Python, SQL, Excel modeling, and Tableau; seeking a Summer 2027 Data Analytics Internship to support product, marketing, or operations reporting.',
      education: [
        {
          id: 'i-edu-1',
          degree: 'B.Sc. (Hons) Economics & Data Science (Expected May 2028)',
          institution: 'University of Delhi',
          location: 'New Delhi, India',
          period: '2025 – 2028',
          score: 'GPA: 8.9 / 10',
          details: 'Relevant Coursework: Applied Econometrics, SQL Databases, Probability & Statistics, Data Visualization',
        },
      ],
      projects: [
        {
          id: 'i-proj-1',
          name: 'Metro Commuter Demand Analysis',
          techOrRole: 'Python (Pandas, Matplotlib), SQL',
          period: 'Feb 2026',
          link: 'github.com/karanverma-ds/metro-demand',
          description:
            'Cleaned 140,000+ public transit records to identify weekday congestion windows and built an interactive summary workbook.',
        },
        {
          id: 'i-proj-2',
          name: 'E-Commerce Funnel Cohort Dashboard',
          techOrRole: 'SQL, Tableau, Excel',
          period: 'Nov 2025',
          link: 'github.com/karanverma-ds/cohort-dashboard',
          description:
            'Modeled 90-day customer retention cohorts across 5 product categories to pinpoint checkout drop-off stages.',
        },
      ],
      skills:
        'SQL (PostgreSQL), Python (Pandas, NumPy), Microsoft Excel (Pivot Tables, VLOOKUP), Tableau, Power BI, Statistical Analysis, Presentation Design',
      experiences: [
        {
          id: 'i-exp-1',
          role: 'Undergraduate Research Assistant',
          organization: 'Department of Economics Lab',
          location: 'New Delhi, India',
          period: 'Sep 2025 – Present',
          highlights:
            'Compiled and validated district-level household survey datasets covering 35,000 records for faculty publications.\nAutomated recurring weekly data cleaning checks in Python, saving 5 hours per week.',
        },
      ],
      activities:
        'Analytics Lead, University Finance & Economics Society — Led a 4-member team for the National Data Case Challenge.\nVolunteer Tutor, Peer Quantitative Skills Desk (4 hours/week).',
      certifications: [
        {
          id: 'i-cert-1',
          name: 'Google Data Analytics Certificate',
          issuer: 'Coursera',
          date: '2026',
        },
      ],
      languages: [{ id: 'i-lang-1', language: 'English', proficiency: 'Fluent' }],
      references: [],
      publications: [],
    },
  },

  cv: {
    mode: 'cv',
    storageKey: 'rajresumebox-draft-cv',
    defaultTemplate: 'classic',
    summaryLabel: 'Personal Profile & Career Summary',
    summaryPlaceholder: 'Provide a thorough overview of your career trajectory, core expertise, and international qualifications.',
    experienceLabel: 'Full Career History',
    educationDetailsLabel: 'Distinctions, Thesis or Specialization',
    extraPersonalLabel: 'Work Authorization / Nationality (Optional)',
    extraPersonalPlaceholder: 'Eligible to work in UK & India',
    activitiesLabel: 'Professional Memberships & Honours',
    activitiesPlaceholder: 'List chartered memberships, industry fellowships, and major awards (one per line).',
    sectionOrder: [
      'summary',
      'experience',
      'education',
      'skills',
      'projects',
      'certifications',
      'activities',
      'languages',
      'references',
    ],
    defaultVisibility: {
      summary: true,
      experience: true,
      education: true,
      skills: true,
      projects: true,
      certifications: true,
      activities: true,
      languages: true,
      references: true,
      publications: false,
    },
    emptyData: createEmptyData(),
    sampleData: {
      personal: {
        fullName: 'Dr. Neha Kulkarni',
        headline: 'Clinical Operations & Healthcare Compliance Lead',
        email: 'neha.kulkarni@example.com',
        phone: '+44 7700 900412',
        location: 'London, United Kingdom',
        linkedin: 'linkedin.com/in/nehakulkarni-health',
        website: '',
        extraField: 'Full UK Right to Work',
      },
      summary:
        'Healthcare operations specialist with 9 years of experience leading clinical governance, multi-site patient throughput, and regulatory audit readiness across public and private hospital groups. Skilled in bridging clinical teams with executive reporting to raise care standards and reduce administrative delays.',
      experiences: [
        {
          id: 'cv-exp-1',
          role: 'Clinical Operations Manager',
          organization: 'Thames Valley Health Partners',
          location: 'London, UK',
          period: 'Jan 2022 – Present',
          highlights:
            'Oversee daily outpatient operations across 4 clinics serving 3,800+ patients per month.\nLed digital intake standardization that reduced appointment check-in times by 28% and improved audit documentation completeness to 99.2%.\nManage annual departmental operational budget of £2.4M and a multidisciplinary roster of 36 staff.',
        },
        {
          id: 'cv-exp-2',
          role: 'Healthcare Quality & Compliance Specialist',
          organization: 'Apollo Specialty Care Network',
          location: 'Hyderabad, India',
          period: 'May 2017 – Dec 2021',
          highlights:
            'Coordinated NABH and ISO 9001 accreditation audits across surgical and diagnostic units.\nDeveloped quarterly incident-review dashboards used by medical directors to lower readmission variances.',
        },
      ],
      education: [
        {
          id: 'cv-edu-1',
          degree: 'M.Sc. in Health Policy, Planning & Financing',
          institution: 'London School of Hygiene & Tropical Medicine',
          location: 'London, UK',
          period: '2019 – 2020',
          score: 'Merit',
          details: 'Dissertation: Operational Bottlenecks in Urban Outpatient Referral Systems',
        },
        {
          id: 'cv-edu-2',
          degree: 'Bachelor of Hospital Administration (BHA)',
          institution: 'Tata Institute of Social Sciences',
          location: 'Mumbai, India',
          period: '2014 – 2017',
          score: 'First Class with Distinction',
          details: 'Clinical Governance, Hospital Operations, Healthcare Economics',
        },
      ],
      skills:
        'Clinical Governance, Regulatory Compliance (CQC / ISO 9001), Hospital Operations, Workforce Planning, Healthcare Budgeting, Quality Improvement (PDSA), Stakeholder Leadership, EHR Workflow Audits',
      projects: [
        {
          id: 'cv-proj-1',
          name: 'Multi-Site Outpatient Triage Redesign',
          techOrRole: 'Lead Operational Architect',
          period: '2024',
          link: '',
          description:
            'Standardized pre-visit screening forms across 4 sites, decreasing missed appointments by 19% over six months.',
        },
      ],
      certifications: [
        {
          id: 'cv-cert-1',
          name: 'Lean Six Sigma Green Belt (Healthcare)',
          issuer: 'ASQ',
          date: '2023',
        },
      ],
      activities:
        'Member, Institute of Health and Social Care Management (IHSCM).\nRecipient, Regional Operational Excellence Commendation (2024).',
      languages: [
        { id: 'cv-lang-1', language: 'English', proficiency: 'Full Professional' },
        { id: 'cv-lang-2', language: 'Marathi', proficiency: 'Native' },
        { id: 'cv-lang-3', language: 'Hindi', proficiency: 'Fluent' },
      ],
      references: [
        {
          id: 'cv-ref-1',
          name: 'Dr. Jonathan Miles',
          title: 'Medical Director',
          organization: 'Thames Valley Health Partners',
          contact: 'Available upon request',
        },
      ],
      publications: [],
    },
  },

  academic: {
    mode: 'academic',
    storageKey: 'rajresumebox-draft-academic',
    defaultTemplate: 'classic',
    summaryLabel: 'Research Interests & Academic Profile',
    summaryPlaceholder: 'State your primary research fields, methodological approaches, and scholarly focus.',
    experienceLabel: 'Academic Appointments, Teaching & Research Experience',
    educationDetailsLabel: 'Dissertation / Thesis Title & Faculty Advisor',
    extraPersonalLabel: 'ORCID / Google Scholar ID',
    extraPersonalPlaceholder: 'ORCID: 0000-0002-1825-0097',
    activitiesLabel: 'Grants, Fellowships, Academic Service & Memberships',
    activitiesPlaceholder: 'List research fellowships, peer-reviewing roles, and academic committees (one per line).',
    sectionOrder: [
      'summary',
      'education',
      'publications',
      'experience',
      'activities',
      'projects',
      'skills',
      'languages',
      'references',
    ],
    defaultVisibility: {
      summary: true,
      education: true,
      publications: true,
      experience: true,
      activities: true,
      projects: true,
      skills: true,
      certifications: false,
      languages: true,
      references: true,
    },
    emptyData: createEmptyData(),
    sampleData: {
      personal: {
        fullName: 'Ananya Deshmukh, Ph.D.',
        headline: 'Postdoctoral Research Fellow — Computational Biology',
        email: 'a.deshmukh@university.edu',
        phone: '+91 98201 44556',
        location: 'Department of Biological Sciences, Bengaluru',
        linkedin: 'linkedin.com/in/ananyadeshmukh-phd',
        website: 'scholar.google.com/ananyadeshmukh',
        extraField: 'ORCID: 0000-0002-1825-0097',
      },
      summary:
        'Computational biologist investigating graph-based protein structure representations, low-data sequence modeling, and reproducible bioinformatics workflows. Experienced in leading interdisciplinary laboratory collaborations, mentoring graduate researchers, and teaching quantitative biology.',
      education: [
        {
          id: 'ac-edu-1',
          degree: 'Ph.D. in Computational Biology & Bioinformatics',
          institution: 'Indian Institute of Science (IISc)',
          location: 'Bengaluru, India',
          period: '2020 – 2025',
          score: 'Thesis Defended with Commendation',
          details:
            'Dissertation: "Graph-Based Protein Folding Approximations under Low-Data Regimes" | Advisor: Prof. R. Subramanian',
        },
        {
          id: 'ac-edu-2',
          degree: 'M.Sc. in Biotechnology',
          institution: 'Savitribai Phule Pune University',
          location: 'Pune, India',
          period: '2018 – 2020',
          score: 'First Class (9.2 / 10)',
          details: 'Thesis: Comparative Motif Discovery in Thermophilic Enzymes',
        },
      ],
      publications: [
        {
          id: 'pub-1',
          citation:
            'Deshmukh, A., & Subramanian, R. Scalable Graph Attention for Sparse Protein Interaction Networks.',
          venue: 'Journal of Computational Bioinformatics, 41(3), 112–126',
          year: '2025',
          status: 'Peer-Reviewed',
        },
        {
          id: 'pub-2',
          citation:
            'Deshmukh, A., Menon, K., & Rao, S. Benchmarking Open-Source Sequence Alignment Pipelines for Metagenomic Datasets.',
          venue: 'ISMB Annual Proceedings',
          year: '2024',
          status: 'Conference Paper',
        },
        {
          id: 'pub-3',
          citation:
            'Deshmukh, A. Reproducible Containerized Workflows for Structural Genomics.',
          venue: 'Bioinformatics Methods Quarterly',
          year: '2026',
          status: 'Under Review',
        },
      ],
      experiences: [
        {
          id: 'ac-exp-1',
          role: 'Postdoctoral Research Fellow',
          organization: 'Centre for Quantitative Biology',
          location: 'Bengaluru, India',
          period: 'Sep 2025 – Present',
          highlights:
            'Lead computational modeling for an interdisciplinary 6-researcher antimicrobial peptide discovery grant.\nCo-supervise 3 Ph.D. candidates and 2 master’s thesis students on reproducible Python pipelines.',
        },
        {
          id: 'ac-exp-2',
          role: 'Graduate Teaching Assistant — Quantitative Genomics (BIO-304)',
          organization: 'Indian Institute of Science',
          location: 'Bengaluru, India',
          period: '2021 – 2024',
          highlights:
            'Facilitated weekly computational lab sessions for 55 undergraduate and graduate students across 6 semesters.\nAuthored open lab notebooks covering R biostatistics, sequence alignment, and hypothesis testing.',
        },
      ],
      activities:
        'National Postdoctoral Fellowship Awardee (2025–2027), Funding Grant INR 24 Lakhs.\nPeer Reviewer for Journal of Bioinformatics & Computational Biology (2024–Present).\nInvited Talk, Asia-Pacific Bioinformatics Symposium (2025): "Lightweight Graph Models for Protein Contacts".',
      projects: [
        {
          id: 'ac-proj-1',
          name: 'OpenMotif-Py Research Toolkit',
          techOrRole: 'Lead Maintainer — Python, PyTorch, Biopython',
          period: '2023 – Present',
          link: 'github.com/adeshmukh-lab/openmotif-py',
          description:
            'Open-source statistical motif benchmarking library adopted by 4 university bioinformatics labs.',
        },
      ],
      skills:
        'Python, R (Bioconductor), PyTorch, Biopython, High-Performance Computing (SLURM), LaTeX, Statistical Modeling, Grant Writing, Scientific Visualization',
      certifications: [],
      languages: [
        { id: 'ac-lang-1', language: 'English', proficiency: 'Academic & Publication Fluency' },
        { id: 'ac-lang-2', language: 'Marathi', proficiency: 'Native' },
      ],
      references: [
        {
          id: 'ac-ref-1',
          name: 'Prof. R. Subramanian',
          title: 'Professor of Computational Biology',
          organization: 'Indian Institute of Science, Bengaluru',
          contact: 'r.subramanian@university.edu',
        },
        {
          id: 'ac-ref-2',
          name: 'Dr. Kavita Menon',
          title: 'Associate Professor of Genomics',
          organization: 'Centre for Quantitative Biology',
          contact: 'k.menon@university.edu',
        },
      ],
    },
  },
};

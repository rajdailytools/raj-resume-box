import { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileUp,
  Info,
  RotateCcw,
  ScanSearch,
  XCircle,
} from 'lucide-react';
import { FormField, TextAreaInput } from '../components/FormPrimitives';
import { downloadTextFile, extractResumeFileText } from '../utils/exportUtils';

const STOP_WORDS = new Set([
  'about', 'above', 'after', 'again', 'against', 'all', 'also', 'and', 'any', 'are', 'because',
  'been', 'before', 'being', 'between', 'both', 'but', 'can', 'could', 'did', 'does', 'doing',
  'down', 'during', 'each', 'few', 'for', 'from', 'further', 'had', 'has', 'have', 'having',
  'here', 'how', 'into', 'its', 'just', 'more', 'most', 'must', 'not', 'now', 'off', 'once',
  'only', 'other', 'our', 'out', 'over', 'own', 'same', 'she', 'should', 'some', 'such', 'than',
  'that', 'the', 'their', 'them', 'then', 'there', 'these', 'they', 'this', 'those', 'through',
  'under', 'until', 'very', 'was', 'were', 'what', 'when', 'where', 'which', 'while', 'who',
  'will', 'with', 'work', 'working', 'would', 'you', 'your', 'role', 'team', 'company', 'strong',
  'experience', 'years', 'ability', 'skills', 'including', 'required', 'preferred', 'position',
  'responsibilities', 'qualifications', 'candidate', 'looking', 'ideal', 'join', 'using',
]);

const ACTION_VERBS = [
  'led', 'built', 'designed', 'developed', 'managed', 'created', 'improved', 'reduced',
  'increased', 'implemented', 'launched', 'automated', 'coordinated', 'delivered', 'analyzed',
  'optimized', 'architected', 'mentored', 'streamlined', 'spearheaded', 'established', 'drove',
];

interface SectionCheck {
  label: string;
  found: boolean;
}

interface DiagnosticItem {
  severity: 'pass' | 'warning' | 'issue';
  title: string;
  detail: string;
}

interface AtsReport {
  wordCount: number;
  lineCount: number;
  sections: SectionCheck[];
  diagnostics: DiagnosticItem[];
  matchedKeywords: string[];
  missingKeywords: string[];
  keywordCoveragePct: number | null;
  readinessIndex: number;
  suggestions: string[];
}

const SAMPLE_RESUME = `Aarav Mehta
Full-Stack Software Engineer
Bengaluru, India | aarav.mehta@example.com | +91 98765 43210 | linkedin.com/in/aaravmehta

PROFESSIONAL SUMMARY
Full-Stack Software Engineer with 4+ years of experience building React, TypeScript, and Node.js web applications. Delivered measurable performance improvements and scalable REST APIs for B2B SaaS products.

WORK EXPERIENCE
Software Engineer II — ClearGrid Technologies (Jul 2023 – Present)
• Led frontend migration to React and TypeScript, reducing page load time by 34%.
• Optimized PostgreSQL indexing and caching, cutting peak API latency from 420ms to 145ms.
• Implemented automated CI/CD release tests across 12 services using GitHub Actions.

Junior Software Developer — Verve Commerce (Jun 2021 – Jun 2023)
• Built analytics dashboard components serving 60,000+ monthly active users.
• Developed invoice PDF export workflows with Node.js and Express.

EDUCATION
B.Tech in Computer Science & Engineering — NIT Bhopal (2017 – 2021) | CGPA: 8.6/10

SKILLS
TypeScript, React, Node.js, PostgreSQL, REST APIs, Tailwind CSS, Git, Automated Testing

PROJECTS
FinTrack Expense Ledger — Built offline-first budgeting tool in React and TypeScript.`;

const SAMPLE_JD = `We are hiring a Full-Stack Engineer to build modern SaaS dashboards and reliable backend services.
Required skills: React, TypeScript, Node.js, PostgreSQL, REST APIs, GraphQL, Docker, AWS, Git, CI/CD, Automated Testing, Accessibility.`;

function extractKeywords(jdText: string): string[] {
  const cleaned = jdText
    .replace(/[(),;:!?[\]{}"']/g, ' ')
    .replace(/\s+/g, ' ');
  const tokens = cleaned.split(' ');
  const freq = new Map<string, { raw: string; count: number }>();

  for (const rawToken of tokens) {
    const token = rawToken.replace(/^\.+|\.+$/g, '');
    const lower = token.toLowerCase();
    if (lower.length < 2 || STOP_WORDS.has(lower) || /^\d+$/.test(lower)) continue;
    // Keep technical abbreviations like SQL, AWS, Git, API, CI/CD, C++
    if (lower.length < 3 && !/^(go|r|c#|js|ts|ui|ux|ai|ml|qa|hr|bi)$/i.test(lower)) continue;
    const existing = freq.get(lower);
    if (existing) {
      existing.count += 1;
    } else {
      freq.set(lower, { raw: token, count: 1 });
    }
  }

  return Array.from(freq.entries())
    .sort((a, b) => b[1].count - a[1].count || b[0].length - a[0].length)
    .slice(0, 24)
    .map(([, v]) => v.raw);
}

function analyzeResumeLocally(resumeText: string, jobDescription: string): AtsReport {
  const normalized = resumeText.trim();
  const lower = normalized.toLowerCase();
  const words = normalized.split(/\s+/).filter(Boolean);
  const lines = normalized.split('\n').filter((l) => l.trim().length > 0);

  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(normalized);
  const hasPhone = /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3,5}\)?[\s.-]?)?\d{3,5}[\s.-]?\d{3,5}/.test(normalized);
  const hasLink = /(linkedin\.com|github\.com|https?:\/\/|www\.|\.[a-z]{2,}\/)/i.test(normalized);

  const sections: SectionCheck[] = [
    { label: 'Contact Info (Email & Phone)', found: hasEmail && hasPhone },
    {
      label: 'Summary or Objective',
      found: /(summary|objective|profile|about me)/i.test(normalized),
    },
    {
      label: 'Experience / Employment',
      found: /(experience|employment|work history|internship|career history)/i.test(normalized),
    },
    {
      label: 'Education',
      found: /(education|academic|university|b\.tech|b\.sc|m\.sc|bachelor|master|degree|cgpa|gpa)/i.test(
        normalized
      ),
    },
    {
      label: 'Skills / Competencies',
      found: /(skills|competencies|technologies|tech stack|tools)/i.test(normalized),
    },
    {
      label: 'Projects or Certifications',
      found: /(projects|certifications|licenses|publications|awards)/i.test(normalized),
    },
  ];

  const diagnostics: DiagnosticItem[] = [];
  const suggestions: string[] = [];

  // Contact check
  if (hasEmail && hasPhone) {
    diagnostics.push({
      severity: 'pass',
      title: 'Contact Details Detected',
      detail: `Email and phone number found${hasLink ? ', along with a portfolio/LinkedIn link.' : '.'}`,
    });
  } else {
    diagnostics.push({
      severity: 'issue',
      title: 'Incomplete Contact Header',
      detail: 'Ensure both a professional email address and phone number appear in plain text at the top.',
    });
    suggestions.push('Add a clear email address and phone number in plain text (avoid placing them inside header/footer graphics).');
  }

  // Word length check
  if (words.length < 180) {
    diagnostics.push({
      severity: 'warning',
      title: 'Resume Text Appears Very Short',
      detail: `Detected ${words.length} words. Most competitive resumes contain 320–750 words.`,
    });
    suggestions.push('Expand your experience or project bullets with specific responsibilities, tools used, and outcomes.');
  } else if (words.length > 1050) {
    diagnostics.push({
      severity: 'warning',
      title: 'Resume Length May Be Dense',
      detail: `Detected ${words.length} words. Unless writing an Academic CV, tightening to 450–800 words improves readability.`,
    });
    suggestions.push('Trim older or repetitive bullets to keep recruiter scanning crisp.');
  } else {
    diagnostics.push({
      severity: 'pass',
      title: 'Balanced Word Count',
      detail: `Detected ${words.length} words across ${lines.length} lines, within a clean scannable range.`,
    });
  }

  // Quantified metrics check
  const metricMatches = normalized.match(/\b\d+(?:\.\d+)?%|\$\d[\d,.]*[kmb]?|\b\d+\+\s*(?:years|users|clients|projects|engineers|teams)/gi) || [];
  if (metricMatches.length >= 2) {
    diagnostics.push({
      severity: 'pass',
      title: 'Quantified Achievements Present',
      detail: `Found ${metricMatches.length} measurable indicators (percentages, scale metrics, or financial figures).`,
    });
  } else {
    diagnostics.push({
      severity: 'warning',
      title: 'Limited Quantified Metrics',
      detail: 'Only minimal numerical outcomes were detected. Quantified bullets strengthen recruiter impact.',
    });
    suggestions.push('Quantify at least 2–3 achievements with percentages, time saved, team size, or volume handled.');
  }

  // Action verbs check
  const foundVerbs = ACTION_VERBS.filter((verb) => new RegExp(`\\b${verb}\\b`, 'i').test(lower));
  if (foundVerbs.length >= 4) {
    diagnostics.push({
      severity: 'pass',
      title: 'Strong Action Verbs Used',
      detail: `Detected strong verbs including: ${foundVerbs.slice(0, 6).join(', ')}.`,
    });
  } else {
    diagnostics.push({
      severity: 'warning',
      title: 'Strengthen Bullet Action Verbs',
      detail: 'Few standard impact action verbs were found in your resume text.',
    });
    suggestions.push('Start experience and project bullets with direct action verbs such as Built, Led, Reduced, Optimized, or Delivered.');
  }

  // Formatting / special characters risk
  const fancyChars = normalized.match(/[★☆✓✔✦❖➤➢➔→⇒│┃║═╔╗╚╝■▪▫●]/g) || [];
  const pipeHeavyLines = lines.filter((l) => (l.match(/\|/g) || []).length >= 4).length;
  if (fancyChars.length > 6 || pipeHeavyLines > 3) {
    diagnostics.push({
      severity: 'warning',
      title: 'Potential Formatting / Symbol Clutter',
      detail: 'Detected decorative symbols or dense table-like separators that some text parsers flatten unpredictably.',
    });
    suggestions.push('Replace decorative icons, star ratings, or multi-column text tables with clean standard bullets and single-column headings.');
  } else {
    diagnostics.push({
      severity: 'pass',
      title: 'Clean Plain-Text Readability',
      detail: 'No excessive decorative symbols or broken multi-column artifacts were detected.',
    });
  }

  // First-person pronoun check
  const firstPersonCount = (normalized.match(/\b(I|me|my|myself)\b/g) || []).length;
  if (firstPersonCount >= 4) {
    diagnostics.push({
      severity: 'warning',
      title: 'First-Person Pronouns Detected',
      detail: `Found ${firstPersonCount} uses of "I/me/my". Standard resumes omit personal pronouns for tighter phrasing.`,
    });
    suggestions.push('Remove first-person pronouns ("Built a reporting pipeline" instead of "I built a reporting pipeline").');
  }

  // Missing standard sections
  const missingSections = sections.filter((s) => !s.found).map((s) => s.label);
  if (missingSections.length > 0) {
    suggestions.push(`Consider adding standard clearly labeled headings for: ${missingSections.join(', ')}.`);
  }

  // Job description keyword check
  let matchedKeywords: string[] = [];
  let missingKeywords: string[] = [];
  let keywordCoveragePct: number | null = null;

  if (jobDescription.trim().length > 15) {
    const jdKeywords = extractKeywords(jobDescription);
    for (const kw of jdKeywords) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i');
      if (regex.test(normalized)) {
        matchedKeywords.push(kw);
      } else {
        missingKeywords.push(kw);
      }
    }
    keywordCoveragePct =
      jdKeywords.length > 0 ? Math.round((matchedKeywords.length / jdKeywords.length) * 100) : 0;

    if (missingKeywords.length > 0) {
      suggestions.push(
        `Review missing job-description terms and naturally incorporate any you genuinely possess: ${missingKeywords
          .slice(0, 8)
          .join(', ')}.`
      );
    }
  }

  // Honest local checklist readiness indicator (explicitly NOT an employer ATS guarantee)
  const sectionRatio = sections.filter((s) => s.found).length / sections.length;
  const diagPassRatio =
    diagnostics.filter((d) => d.severity === 'pass').length / Math.max(1, diagnostics.length);
  const baseIndex = Math.round((sectionRatio * 0.55 + diagPassRatio * 0.45) * 100);
  const readinessIndex =
    keywordCoveragePct !== null
      ? Math.round(baseIndex * 0.6 + keywordCoveragePct * 0.4)
      : baseIndex;

  return {
    wordCount: words.length,
    lineCount: lines.length,
    sections,
    diagnostics,
    matchedKeywords,
    missingKeywords,
    keywordCoveragePct,
    readinessIndex,
    suggestions,
  };
}

export function AtsResumeCheckerTool() {
  const [resumeText, setResumeText] = useState(SAMPLE_RESUME);
  const [jobDescription, setJobDescription] = useState(SAMPLE_JD);
  const [report, setReport] = useState<AtsReport | null>(() =>
    analyzeResumeLocally(SAMPLE_RESUME, SAMPLE_JD)
  );
  const [fileName, setFileName] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [uploadNotice, setUploadNotice] = useState('');
  const [formError, setFormError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    setUploadNotice('');
    try {
      const result = await extractResumeFileText(file);
      setFileName(file.name);
      if (result.text) {
        setResumeText(result.text);
      }
      if (result.warning) {
        setUploadNotice(result.warning);
      } else {
        setUploadNotice(`Extracted readable text from "${file.name}" locally in your browser.`);
      }
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to read this file.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (resumeText.trim().length < 40) {
      setFormError('Please upload a supported resume file or paste at least 40 characters of resume text.');
      return;
    }
    setFormError('');
    setReport(analyzeResumeLocally(resumeText, jobDescription));
  };

  const handleReset = () => {
    setResumeText('');
    setJobDescription('');
    setFileName('');
    setUploadError('');
    setUploadNotice('');
    setFormError('');
    setReport(null);
  };

  const handleDownloadTxtReport = () => {
    if (!report) return;
    const lines = [
      'RAJRESUMEBOX — LOCAL ATS & FORMATTING CHECKLIST REPORT',
      '======================================================',
      `Word Count: ${report.wordCount} | Lines: ${report.lineCount}`,
      `Local Checklist Readiness Indicator: ${report.readinessIndex}%`,
      report.keywordCoveragePct !== null
        ? `Job Description Keyword Overlap: ${report.keywordCoveragePct}% (${report.matchedKeywords.length} matched, ${report.missingKeywords.length} missing)`
        : 'Job Description Keyword Overlap: Not supplied',
      '',
      'SECTION COMPLETENESS:',
      ...report.sections.map((s) => `- [${s.found ? 'FOUND' : 'MISSING'}] ${s.label}`),
      '',
      'DIAGNOSTICS:',
      ...report.diagnostics.map((d) => `- [${d.severity.toUpperCase()}] ${d.title}: ${d.detail}`),
      '',
      'MATCHED KEYWORDS:',
      report.matchedKeywords.join(', ') || 'None',
      '',
      'MISSING KEYWORDS:',
      report.missingKeywords.join(', ') || 'None',
      '',
      'SUGGESTED IMPROVEMENTS:',
      ...report.suggestions.map((s, i) => `${i + 1}. ${s}`),
      '',
      'Note: This local browser analysis checks common formatting and keyword best practices. It does not replicate proprietary employer ATS software or guarantee interview selection.',
    ];
    downloadTextFile('ats-resume-check-report.txt', lines.join('\n'));
  };

  const handleDownloadCsvKeywords = () => {
    if (!report) return;
    const rows = [
      'Keyword,Status',
      ...report.matchedKeywords.map((k) => `"${k.replace(/"/g, '""')}",Matched`),
      ...report.missingKeywords.map((k) => `"${k.replace(/"/g, '""')}",Missing`),
    ];
    downloadTextFile('ats-keyword-comparison.csv', rows.join('\n'), 'text/csv;charset=utf-8');
  };

  return (
    <div className="space-y-6">
      {/* Honest Browser-Based Disclaimer */}
      <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-4 flex items-start gap-3">
        <Info className="w-4 h-4 text-[#6D4AFF] dark:text-[#A78BFA] shrink-0 mt-0.5" />
        <p className="text-xs text-[#64748B] dark:text-slate-300 leading-relaxed">
          <strong className="text-[#172033] dark:text-[#F8FAFC]">Transparent Local Audit:</strong>{' '}
          All file reading and keyword checks run strictly inside your browser with zero server
          uploads. This checklist evaluates common formatting, section, and keyword practices—it
          does not simulate a specific employer&apos;s proprietary ATS software or guarantee a
          passing score.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Inputs */}
        <form
          onSubmit={handleAnalyze}
          className="lg:col-span-5 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 space-y-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#172033] dark:text-[#F8FAFC]">
              Upload or Paste Resume
            </h2>
            <button
              type="button"
              onClick={() => {
                setResumeText(SAMPLE_RESUME);
                setJobDescription(SAMPLE_JD);
                setReport(analyzeResumeLocally(SAMPLE_RESUME, SAMPLE_JD));
                setUploadError('');
                setUploadNotice('');
                setFormError('');
              }}
              className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
            >
              Load sample
            </button>
          </div>

          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.docx,.md,.html,.htm,.rtf,.pdf"
              onChange={handleFileChange}
              className="hidden"
              id="ats-file-upload"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full rounded-xl border border-dashed border-slate-300 dark:border-slate-700 hover:border-[#6D4AFF] dark:hover:border-[#A78BFA] bg-[#F8FAFC] dark:bg-[#0B1220] p-5 text-center transition-colors"
            >
              <FileUp className="w-6 h-6 text-[#6D4AFF] dark:text-[#A78BFA] mx-auto" />
              <p className="mt-2 text-sm font-semibold text-[#172033] dark:text-[#F8FAFC]">
                {fileName ? `Loaded: ${fileName}` : 'Upload Resume File (Local Only)'}
              </p>
              <p className="mt-1 text-xs text-[#64748B]">
                Supports .docx, .txt, .md, .rtf, .html, and text-based .pdf (max 5 MB)
              </p>
            </button>

            {uploadError && (
              <p role="alert" className="mt-2 text-xs font-medium text-rose-600 dark:text-rose-400">
                {uploadError}
              </p>
            )}
            {uploadNotice && (
              <p className="mt-2 text-xs text-[#172554] dark:text-[#A78BFA] leading-relaxed">
                {uploadNotice}
              </p>
            )}
          </div>

          <FormField
            label="Resume Text"
            htmlFor="ats-resume-text"
            required
            error={formError}
          >
            <TextAreaInput
              id="ats-resume-text"
              rows={9}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your plain resume text here or upload a supported file above..."
            />
          </FormField>

          <FormField
            label="Target Job Description"
            htmlFor="ats-jd-text"
            hint="Optional for keyword match"
          >
            <TextAreaInput
              id="ats-jd-text"
              rows={5}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job posting to check keyword overlap and missing terms..."
            />
          </FormField>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95 transition-opacity"
            >
              <ScanSearch className="w-4 h-4" />
              <span>Analyze Resume</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-slate-700 text-[#64748B] hover:text-[#172033] dark:hover:text-white"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </form>

        {/* Right Analysis Results */}
        <div className="lg:col-span-7 space-y-5">
          {report ? (
            <>
              {/* Metrics Strip */}
              <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <h2 className="text-base font-bold text-[#172033] dark:text-[#F8FAFC]">
                      Local Check Summary
                    </h2>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Formatting, section coverage, and keyword alignment diagnostics
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadTxtReport}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-[#172033] dark:text-slate-200 hover:border-[#6D4AFF]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Report TXT</span>
                    </button>
                    {report.keywordCoveragePct !== null && (
                      <button
                        type="button"
                        onClick={handleDownloadCsvKeywords}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-[#172033] dark:text-slate-200 hover:border-[#6D4AFF]"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Keywords CSV</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-3.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200/80 dark:border-slate-800">
                    <p className="text-xs text-[#64748B]">Checklist Index</p>
                    <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-[#172554] dark:text-[#A78BFA]">
                      {report.readinessIndex}%
                    </p>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200/80 dark:border-slate-800">
                    <p className="text-xs text-[#64748B]">Sections Found</p>
                    <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-[#172033] dark:text-[#F8FAFC]">
                      {report.sections.filter((s) => s.found).length}/{report.sections.length}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200/80 dark:border-slate-800">
                    <p className="text-xs text-[#64748B]">Word Count</p>
                    <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-[#172033] dark:text-[#F8FAFC]">
                      {report.wordCount}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200/80 dark:border-slate-800">
                    <p className="text-xs text-[#64748B]">JD Keyword Match</p>
                    <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-[#172033] dark:text-[#F8FAFC]">
                      {report.keywordCoveragePct !== null ? `${report.keywordCoveragePct}%` : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Section Presence */}
              <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6">
                <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                  Standard Section Coverage
                </h3>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {report.sections.map((sec) => (
                    <div
                      key={sec.label}
                      className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200/80 dark:border-slate-800 text-xs"
                    >
                      <span className="font-medium text-[#172033] dark:text-slate-200">
                        {sec.label}
                      </span>
                      {sec.found ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Found
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-400">
                          <XCircle className="w-3.5 h-3.5" />
                          Missing
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Keyword Alignment */}
              {report.keywordCoveragePct !== null && (
                <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                      Job Description Keyword Comparison
                    </h3>
                    <span className="text-xs font-mono tabular-nums text-[#64748B]">
                      {report.matchedKeywords.length} matched &middot; {report.missingKeywords.length}{' '}
                      missing
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1.5">
                      Matched Terms
                    </p>
                    <p className="text-xs text-[#172033] dark:text-slate-200 leading-relaxed">
                      {report.matchedKeywords.length > 0
                        ? report.matchedKeywords.join(' · ')
                        : 'No direct keyword overlaps detected yet.'}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1.5">
                      Missing Terms from Job Description
                    </p>
                    <p className="text-xs text-[#172033] dark:text-slate-200 leading-relaxed">
                      {report.missingKeywords.length > 0
                        ? report.missingKeywords.join(' · ')
                        : 'All top job description terms were found in your resume.'}
                    </p>
                  </div>
                </div>
              )}

              {/* Formatting & Content Diagnostics */}
              <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 space-y-3">
                <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                  Formatting &amp; Readability Checks
                </h3>
                {report.diagnostics.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 p-3.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200/80 dark:border-slate-800"
                  >
                    {item.severity === 'pass' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    ) : item.severity === 'warning' ? (
                      <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-xs font-bold text-[#172033] dark:text-[#F8FAFC]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-300 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Actionable Suggestions */}
              {report.suggestions.length > 0 && (
                <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6">
                  <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                    Recommended Improvements
                  </h3>
                  <ul className="mt-3 space-y-2 list-disc pl-5 text-xs text-[#172033] dark:text-slate-200 leading-relaxed">
                    {report.suggestions.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-14 text-center text-sm text-[#64748B]">
              Upload a resume file or paste your resume text, then click &ldquo;Analyze Resume&rdquo;
              to view local formatting and keyword diagnostics.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

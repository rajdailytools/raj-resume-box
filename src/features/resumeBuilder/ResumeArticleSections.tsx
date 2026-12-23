import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  Copy,
  Share2,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import type { CountryResumeConfig } from './types';
import { ToolIcon } from '../../components/ToolIcon';
import { copyToClipboard } from '../../utils/exportUtils';
import { AdsterraBanner300x250 } from '../../components/ads/AdsterraBanner300x250';

import step1Img from '../../assets/images/tutorial_step1_country_1798030626024.jpg';
import step2Img from '../../assets/images/tutorial_step2_personal_1798030626593.jpg';
import step3Img from '../../assets/images/tutorial_step3_experience_1798030641086.jpg';
import step4Img from '../../assets/images/tutorial_step4_template_1798030627113.jpg';
import step5Img from '../../assets/images/tutorial_step5_download_1798030627149.jpg';

const TUTORIAL_IMAGES = [
  step1Img,
  step2Img,
  step3Img,
  step4Img,
  step5Img,
];

const TUTORIAL_ALT_TEXTS = [
  'Illustration of Step 1: Select your country, paper size (A4 or US Letter), and date format in RajResumeBox',
  'Illustration of Step 2: Enter personal details like name, title, email, phone, and LinkedIn in the editor',
  'Illustration of Step 3: Add structured work experience bullets and education records with Add Entry button',
  'Illustration of Step 4: Choose between Modern, Classic, Executive, and ATS-friendly resume templates',
  'Illustration of Step 5: Preview your completed resume and download it as a selectable-text PDF',
];

const VERIFIED_RELATED_TOOLS = [
  { name: 'International CV Maker', to: '/tools/cv-maker', icon: 'BookOpen', desc: 'Detailed multi-page Curriculum Vitae builder.' },
  { name: 'Cover Letter Generator', to: '/tools/cover-letter-generator', icon: 'Mail', desc: 'Write a matching cover letter fast.' },
  { name: 'ATS Resume Checker', to: '/tools/ats-resume-checker', icon: 'ScanSearch', desc: 'Audit formatting & readability locally.' },
  { name: 'Resume Keyword Optimizer', to: '/tools/resume-keyword-optimizer', icon: 'Target', desc: 'Compare keywords to job postings.' },
  { name: 'Resume Summary Generator', to: '/tools/resume-summary-generator', icon: 'PenTool', desc: 'Draft focused opening summaries.' },
  { name: 'Career Objective Generator', to: '/tools/career-objective-generator', icon: 'Compass', desc: 'Create clear early-career goals.' },
  { name: 'Resume Format Generator', to: '/tools/resume-format-generator', icon: 'LayoutGrid', desc: 'Structure chronological or hybrid outlines.' },
  { name: 'Job Application Email Generator', to: '/tools/job-application-email-generator', icon: 'Send', desc: 'Draft concise recruiter outreach emails.' },
  { name: 'Interview Question Generator', to: '/tools/interview-question-generator', icon: 'MessageSquare', desc: 'Practice tailored role questions.' },
  { name: 'LinkedIn Headline Generator', to: '/tools/linkedin-headline-generator', icon: 'Globe', desc: 'Craft searchable headlines under 220 chars.' },
];

const FACTORS_TABLE = [
  {
    factor: 'Resume Structure',
    impact: 'Reverse-chronological layouts help recruiters scan recent roles fast; education-first suits freshers and academic CVs.',
    recommendation: 'Put your strongest relevant evidence in the top third of page 1.',
  },
  {
    factor: 'Relevant Keywords',
    impact: 'Matching tools, methods, and exact job terminology improves clarity for both human reviewers and automated parsers.',
    recommendation: 'Mirror honest skills from the job posting naturally inside bullets and Skills.',
  },
  {
    factor: 'Work Experience',
    impact: 'Quantified outcomes (scale, %, revenue, hours saved) communicate real impact far better than passive job duties.',
    recommendation: 'Pair action verbs with accurate numbers whenever available.',
  },
  {
    factor: 'Education',
    impact: 'Essential for campus placements, licensed professions, and academic fellowships; concise for experienced corporate roles.',
    recommendation: 'Include degree, field, institution, graduation year, and optional GPA/honors.',
  },
  {
    factor: 'Skills',
    impact: 'Grouped Technical, Industry, Soft, and Language skills help recruiters verify qualifications in seconds.',
    recommendation: 'Remove outdated tools and list real proficiency for languages.',
  },
  {
    factor: 'Formatting',
    impact: 'Consistent spacing, clear headings, and proper paper size (A4 vs US Letter) prevent clipping when printed or opened.',
    recommendation: 'Match paper size to the target country and avoid overcrowded walls of text.',
  },
  {
    factor: 'Readability',
    impact: 'Clean typography, generous margins, and 1–2 line bullet points improve scannability across desktop and mobile PDF viewers.',
    recommendation: 'Prefer selectable vector PDF text over flattened screenshot exports.',
  },
  {
    factor: 'Country-Specific Conventions',
    impact: 'Hiring norms differ across India, USA, UK, Germany, France, UAE, Singapore, Canada, Australia, and Japan.',
    recommendation: 'Start with the country preset and verify any employer-specific instructions.',
  },
];

interface ResumeArticleSectionsProps {
  title: string;
  intro: string;
  canonicalPath: string;
  countryConfig?: CountryResumeConfig;
  customFaqs?: Array<{ question: string; answer: string }>;
  placementKey: string;
}

export function ResumeArticleSections({
  title,
  intro,
  canonicalPath,
  countryConfig,
  customFaqs,
  placementKey,
}: ResumeArticleSectionsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const canonicalUrl = `https://rajresumebox.online${canonicalPath}`;
  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(title);

  const steps = countryConfig?.howToUseSteps || [
    'Select your target country, language, resume type, and paper size (A4 or US Letter).',
    'Enter essential contact details—name, job title, email, phone, city, and LinkedIn.',
    'Add work experience achievements, education records, projects, and categorized skills.',
    'Compare all 8 real templates and switch between Modern, Classic, Executive, or ATS-Friendly.',
    'Review the live preview and download your selectable-text PDF or print directly.',
  ];

  const faqs = customFaqs || countryConfig?.faqs || [
    {
      question: 'Is the RajResumeBox International Resume Builder completely free?',
      answer: 'Yes. All 10 country configurations, all 8 templates, live preview, local draft saving, and PDF downloads are completely free with no account required.',
    },
    {
      question: 'Does RajResumeBox store my personal resume data on a server?',
      answer: 'No. Your resume drafts and exported PDFs are generated strictly inside your web browser using local storage only when you save a draft.',
    },
    {
      question: 'Can I switch between A4 and US Letter without losing my edits?',
      answer: 'Yes. Switching country presets, paper dimensions, language labels, or templates updates formatting immediately while preserving everything you typed.',
    },
    {
      question: 'Are the downloaded PDFs selectable-text and ATS-readable?',
      answer: 'Yes. Standard Latin-script PDFs are generated as real vector text using jsPDF (not image screenshots). For Hindi, Arabic, or Japanese characters, use Browser Print / Save as PDF for crisp Unicode font embedding.',
    },
  ];

  const handleCopyLink = async () => {
    const ok = await copyToClipboard(canonicalUrl);
    if (ok) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url: canonicalUrl });
      } catch {
        // User dismissed native share dialog
      }
    } else {
      await handleCopyLink();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 space-y-12 no-print">
      {/* Section 3: Introduction */}
      <section className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
          About This {countryConfig ? `${countryConfig.name} ` : 'International '}Resume Builder
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#64748B] dark:text-violet-200/85 leading-relaxed max-w-4xl">
          {intro}
        </p>
        {countryConfig && (
          <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
            {countryConfig.conventions.map((conv) => (
              <li
                key={conv}
                className="flex items-start gap-2.5 text-sm text-[#1E1B4B] dark:text-violet-100 bg-[#F8F7FF] dark:bg-[#0F0D24]/70 border border-violet-100 dark:border-violet-800/60 rounded-xl p-3.5"
              >
                <Check className="w-4 h-4 text-[#6D28D9] dark:text-[#A78BFA] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{conv}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Section 4: Visual How to Use Tutorial (5 Illustrations) */}
      <section className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
            Step-by-Step Guide (Illustrative Tutorial)
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
            How to Use the {countryConfig ? `${countryConfig.shortName} ` : ''}Resume Builder
          </h2>
          <p className="mt-2 text-sm text-[#64748B] dark:text-violet-200/80">
            Visual illustrations styled after the RajResumeBox editor walk you through each stage from country setup to final PDF export.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.slice(0, 5).map((step, idx) => (
            <figure
              key={idx}
              className="rounded-2xl bg-[#F8F7FF] dark:bg-[#0F0D24]/80 border border-violet-100 dark:border-violet-800/60 overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-[#F5F3FF] dark:bg-[#13102C] overflow-hidden border-b border-violet-100 dark:border-violet-800/50">
                <img
                  src={TUTORIAL_IMAGES[idx]}
                  alt={TUTORIAL_ALT_TEXTS[idx]}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 flex items-start gap-3 flex-1">
                <span className="w-7 h-7 rounded-full bg-[#F97316] text-white text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums">
                  {idx + 1}
                </span>
                <div className="space-y-1">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#6D28D9] dark:text-[#C4B5FD]">
                    Step {idx + 1}
                  </p>
                  <p className="text-sm text-[#1E1B4B] dark:text-violet-100 leading-relaxed">
                    {step}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Section 5 & 6: Methodology + Practical Example */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple">
          <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
            Resume Generation Methodology &amp; Formatting Logic
          </h2>
          <p className="mt-2.5 text-sm text-[#64748B] dark:text-violet-200/85 leading-relaxed">
            There is no single mathematical formula for a winning resume. Instead, this universal engine applies deterministic document-engineering rules so every layout stays crisp, readable, and properly sized:
          </p>
          <ol className="mt-4 space-y-3 text-sm text-[#1E1B4B] dark:text-violet-100">
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-bold text-[#6D28D9] dark:text-[#A78BFA] mt-0.5 tabular-nums">01.</span>
              <span><strong>Locale Layer:</strong> Applies your selected country’s default paper size (A4: 595.28 × 841.89 pt or US Letter: 612 × 792 pt), date convention, privacy prompts, and localized section labels.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-bold text-[#6D28D9] dark:text-[#A78BFA] mt-0.5 tabular-nums">02.</span>
              <span><strong>Structured Section Ordering:</strong> Dynamically maps your chosen order (for example, Education-first for students or Experience-first for executives) identically to live preview, plain text, and PDF export.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-bold text-[#6D28D9] dark:text-[#A78BFA] mt-0.5 tabular-nums">03.</span>
              <span><strong>Vector Pagination Engine:</strong> Measures wrapped line heights before printing each block, automatically inserting clean page breaks and running page numbers without clipping headings.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-bold text-[#6D28D9] dark:text-[#A78BFA] mt-0.5 tabular-nums">04.</span>
              <span><strong>Local Privacy Guarantee:</strong> All editing, quality checks, JSON backups, and PDF generation run purely in browser memory—zero personal resume data leaves your device.</span>
            </li>
          </ol>
        </section>

        <section className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
            Practical Example
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-[#1E1B4B] dark:text-white">
            {countryConfig?.practicalExample.title || 'International Product & Tech Resume Example'}
          </h2>
          <p className="mt-1 text-xs font-semibold text-[#64748B] dark:text-violet-300/80">
            {countryConfig?.practicalExample.role || 'Software Engineer'} · {countryConfig?.practicalExample.city || 'Remote / Global'}
          </p>
          <div className="mt-4 rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 p-4 text-sm text-[#1E1B4B] dark:text-violet-100 leading-relaxed">
            {countryConfig?.practicalExample.summary ||
              'Full-Stack Engineer with 5 years building responsive web platforms and APIs across international product teams. Lowered page load latency by 34% and mentored junior developers.'}
          </div>
          <ul className="mt-4 space-y-2 text-xs text-[#64748B] dark:text-violet-200/80">
            {(countryConfig?.practicalExample.highlights || [
              'Switch paper size to US Letter for US/Canada or A4 for India/UK/EU/APAC.',
              'Keep contact headers concise with city, email, phone, and LinkedIn.',
              'Highlight quantified outcomes instead of passive task lists.',
            ]).map((h) => (
              <li key={h} className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-[#F97316] shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Section 7: Factors Affecting Results Table */}
      <section className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple overflow-hidden">
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
          Factors Affecting Resume Quality &amp; Shortlisting
        </h2>
        <p className="mt-1.5 text-sm text-[#64748B] dark:text-violet-200/80">
          Review these eight factors to tailor your draft thoughtfully for recruiters and online portals.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-violet-200 dark:border-violet-800 text-xs uppercase tracking-wide text-[#6D28D9] dark:text-[#C4B5FD]">
                <th className="py-3 pr-4 font-extrabold">Factor</th>
                <th className="py-3 pr-4 font-extrabold">Why It Matters</th>
                <th className="py-3 font-extrabold">Practical Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-violet-100 dark:divide-violet-800/50">
              {FACTORS_TABLE.map((row) => (
                <tr key={row.factor}>
                  <td className="py-3.5 pr-4 font-bold text-[#1E1B4B] dark:text-white whitespace-nowrap align-top">
                    {row.factor}
                  </td>
                  <td className="py-3.5 pr-4 text-[#64748B] dark:text-violet-200/85 leading-relaxed align-top">
                    {row.impact}
                  </td>
                  <td className="py-3.5 text-[#1E1B4B] dark:text-violet-100 leading-relaxed align-top">
                    {row.recommendation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 8: Benefits and Limitations + Adsterra strictly below tool */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white mb-4">
              Benefits of This Builder
            </h2>
            <ul className="space-y-2.5 text-sm text-[#1E1B4B] dark:text-violet-100">
              {[
                'One universal engine serving 10 countries with localized defaults.',
                '8 real selectable templates with instant live desktop & mobile previews.',
                'True selectable-text PDF export for both A4 and US Letter.',
                'Browser-local draft saving, undo/redo, JSON backup, and zero login.',
                'Optional sensitive-data fields aligned with modern privacy standards.',
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white mb-4">
              Honest Limitations
            </h2>
            <ul className="space-y-2.5 text-sm text-[#64748B] dark:text-violet-200/85">
              {[
                'No tool can guarantee ATS approval or an interview callback.',
                'Country conventions are starting defaults; individual employers vary.',
                'For Hindi, Arabic, or Japanese scripts, use Print / Save as PDF for best Unicode glyph rendering.',
                'Browser-saved drafts stay on one device unless exported as a JSON backup.',
              ].map((l) => (
                <li key={l} className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <div className="lg:col-span-4 flex justify-center">
          <AdsterraBanner300x250 placementId={`rb-${placementKey}-sidebar`} />
        </div>
      </div>

      {/* Section 9: FAQs */}
      <section className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple">
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
          Frequently Asked Questions
        </h2>
        <div className="mt-5 divide-y divide-violet-100 dark:divide-violet-800/60">
          {faqs.map((faq, idx) => {
            const open = openFaq === idx;
            return (
              <div key={faq.question} className="py-4 first:pt-1 last:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : idx)}
                  aria-expanded={open}
                  className="w-full flex items-center justify-between gap-4 text-left py-1"
                >
                  <span className="text-sm sm:text-base font-bold text-[#1E1B4B] dark:text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform ${
                      open ? 'rotate-180 text-[#6D28D9] dark:text-[#A78BFA]' : ''
                    }`}
                  />
                </button>
                {open && (
                  <p className="mt-2.5 text-sm text-[#64748B] dark:text-violet-200/85 leading-relaxed pr-6">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 10: Related Tools (Verified Live Links Only) */}
      <section>
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
            Related Career Tools
          </h2>
          <Link to="/tools" className="text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline">
            View all tools &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {VERIFIED_RELATED_TOOLS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group p-4 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 hover:border-[#6D28D9] transition-colors shadow-sm flex flex-col gap-2"
            >
              <span className="w-9 h-9 rounded-full bg-[#EDE9FE] dark:bg-[#6D28D9]/30 text-[#6D28D9] dark:text-[#C4B5FD] flex items-center justify-center group-hover:scale-105 transition-transform">
                <ToolIcon name={item.icon} className="w-4 h-4" />
              </span>
              <span className="text-sm font-extrabold text-[#1E1B4B] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] leading-snug">
                {item.name}
              </span>
              <span className="text-xs text-[#64748B] dark:text-violet-200/75 leading-relaxed">
                {item.desc}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 11: Functional Share Tools */}
      <section className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-soft-purple">
        <div>
          <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
            Share This Resume Builder
          </h2>
          <p className="text-xs text-[#64748B] dark:text-violet-200/80 mt-0.5 break-all">
            {canonicalUrl}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border border-violet-200 dark:border-violet-700 bg-[#F8F7FF] dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9] whitespace-nowrap"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Copied' : 'Copy Link'}</span>
          </button>
          <a
            href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full text-xs font-bold bg-[#25D366]/15 text-[#128C7E] dark:text-[#6EE7B7] hover:bg-[#25D366]/25 whitespace-nowrap"
          >
            WhatsApp
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full text-xs font-bold bg-[#1877F2]/12 text-[#1877F2] dark:text-[#93C5FD] hover:bg-[#1877F2]/20 whitespace-nowrap"
          >
            Facebook
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full text-xs font-bold bg-[#0A66C2]/12 text-[#0A66C2] dark:text-[#93C5FD] hover:bg-[#0A66C2]/20 whitespace-nowrap"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={handleNativeShare}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-[#6D28D9] text-white hover:brightness-110 whitespace-nowrap"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </section>

      {/* Section 12: Disclaimer & Privacy */}
      <section className="rounded-2xl bg-[#EDE9FE]/55 dark:bg-[#191638] border border-violet-200/80 dark:border-violet-800/60 p-6 flex flex-col sm:flex-row items-start gap-4">
        <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6D28D9] to-[#4C1D95] text-white flex items-center justify-center shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </span>
        <div className="space-y-1.5">
          <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
            Disclaimer &amp; Privacy Notice
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-violet-200/85 leading-relaxed">
            Country resume conventions, paper sizes, and section guidance provided by RajResumeBox are general educational starting defaults—not legal advice or mandatory employer requirements. No template or checklist guarantees job interviews or automated screening approval. Your resume information stays strictly inside your browser unless you export and share a file yourself.
          </p>
          <p className="text-xs font-semibold text-[#1E1B4B] dark:text-violet-200">
            &copy; Raj Singh Sengar | RajResumeBox ·{' '}
            <Link to="/privacy-policy" className="text-[#6D28D9] dark:text-[#A78BFA] hover:underline">
              Privacy Policy
            </Link>{' '}
            ·{' '}
            <Link to="/disclaimer" className="text-[#6D28D9] dark:text-[#A78BFA] hover:underline">
              Full Disclaimer
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}

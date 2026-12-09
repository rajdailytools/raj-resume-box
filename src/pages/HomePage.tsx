import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  FileCheck2,
  LayoutTemplate,
  Lock,
  Search,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { getPopularTools, getToolsByCategory, searchTools, TOOLS } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraBanner300x250';
import { AdsterraBanner320x50 } from '../components/ads/AdsterraBanner320x50';
import { useSeo } from '../hooks/useSeo';

const HERO_IMAGE = '/src/assets/images/career_editorial_banner_1796701785638.jpg';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Sparkles,
    title: 'Free Online Tools',
    description:
      'Access all 18 resume builders, CV makers, cover letter writers, and career tools without paywalls or account sign-ups.',
  },
  {
    icon: FileCheck2,
    title: 'Easy to Use',
    description:
      'Structured forms with clear placeholders, inline validation, and sample templates help you write without blank-page friction.',
  },
  {
    icon: LayoutTemplate,
    title: 'Professional Templates',
    description:
      'Switch between Executive Navy, Classic Editorial, Modern Two-Column, and ATS Minimalist layouts with instant live preview.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Friendly',
    description:
      'Edit drafts, switch between content and preview, and export documents smoothly on phones, tablets, and desktop screens.',
  },
  {
    icon: Lock,
    title: 'Privacy Focused',
    description:
      'Your resume text, uploaded files, and contact details are processed locally inside your browser—never uploaded to external servers.',
  },
  {
    icon: Zap,
    title: 'Fast Document Generation',
    description:
      'Generate crisp vector PDFs, print-ready layouts, plain-text copies, and CSV checklists in seconds directly on your device.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Select your preferred tool',
    description:
      'Pick a specialized builder or generator matched to your career stage—from fresher resumes to academic CVs or thank-you emails.',
  },
  {
    step: '02',
    title: 'Enter your information',
    description:
      'Fill in guided fields with your education, experience, skills, and achievements, or load a tailored sample to see how it works.',
  },
  {
    step: '03',
    title: 'Customize your document',
    description:
      'Adjust templates, accent colors, visible sections, writing tone, or directly edit sentences inside the document preview.',
  },
  {
    step: '04',
    title: 'Preview your result',
    description:
      'Inspect live formatting, typography, word count, or local ATS keyword alignment before finalizing your application.',
  },
  {
    step: '05',
    title: 'Download or print your document',
    description:
      'Export cleanly as a PDF, TXT, or CSV file, copy to clipboard in one click, or print directly from your browser.',
  },
];

const HOME_FAQS = [
  {
    question: 'Are all 18 tools on RajResumeBox free to use?',
    answer:
      'Yes. Every resume builder, CV maker, cover letter generator, ATS checker, and interview writing tool on RajResumeBox is available free online with no mandatory account registration.',
  },
  {
    question: 'Does RajResumeBox store my personal resume data on a server?',
    answer:
      'No. All builders, text generators, and file checks run directly in your browser. Optional drafts are saved only in your own device’s localStorage so you stay in full control of your information.',
  },
  {
    question: 'Can I download my resume or CV as a PDF?',
    answer:
      'Yes. Every resume, CV, cover letter, and reference letter tool provides direct browser-side PDF download as well as clean Print-to-PDF formatting.',
  },
  {
    question: 'What is the difference between RajResumeBox and RajToolBox?',
    answer:
      'RajResumeBox is a dedicated career and resume platform within the RajToolBox Network, founded by Raj Singh Sengar to deliver focused, practical online document tools.',
  },
  {
    question: 'Will the ATS Resume Checker guarantee that my resume passes every employer system?',
    answer:
      'No tool can guarantee employer outcomes because organizations configure commercial ATS platforms differently. Our local ATS Resume Checker audits standard formatting practices, section completeness, and job-description keyword overlap to help you prepare a clearer document.',
  },
];

export function HomePage() {
  const [heroQuery, setHeroQuery] = useState('');
  const [heroSearchFocused, setHeroSearchFocused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [imgError, setImgError] = useState(false);
  const navigate = useNavigate();

  const popularTools = useMemo(() => getPopularTools(), []);
  const quickMatches = useMemo(() => {
    if (!heroQuery.trim()) return [];
    return searchTools(heroQuery).slice(0, 6);
  }, [heroQuery]);

  useSeo({
    title: 'RajResumeBox — Free Online Resume, CV & Career Tools',
    description:
      'Create professional resumes, CVs, cover letters, and career documents with 18 free, privacy-focused online tools on RajResumeBox by RajToolBox Network.',
    canonicalPath: '/',
    faqs: HOME_FAQS,
  });

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickMatches.length === 1) {
      navigate(`/tools/${quickMatches[0].slug}`);
    } else {
      navigate(`/tools${heroQuery.trim() ? `?q=${encodeURIComponent(heroQuery.trim())}` : ''}`);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-white dark:bg-[#0E1729] border-b border-slate-200/90 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA]">
                <span>RajToolBox Network</span>
                <span aria-hidden="true" className="text-slate-400">
                  &middot;
                </span>
                <span className="text-[#64748B] dark:text-slate-400">
                  18 Free Browser-Local Career Tools
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC] leading-[1.12]">
                Build Your Professional Resume with Free Online Resume Tools
              </h1>

              <p className="text-base sm:text-lg text-[#64748B] dark:text-slate-300 leading-relaxed max-w-2xl">
                Create professional resumes, CVs, cover letters and career documents with
                easy-to-use online tools. Build your career profile and prepare for your next
                opportunity with RajResumeBox.
              </p>

              {/* Large Search Bar */}
              <div className="relative max-w-2xl">
                <form
                  onSubmit={handleHeroSearch}
                  className="flex items-center rounded-xl border border-slate-300 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#151F33] focus-within:border-[#6D4AFF] dark:focus-within:border-[#A78BFA] shadow-xs transition-colors p-1.5"
                >
                  <Search className="w-5 h-5 text-[#6D4AFF] dark:text-[#A78BFA] ml-3 shrink-0" />
                  <input
                    type="search"
                    value={heroQuery}
                    onFocus={() => setHeroSearchFocused(true)}
                    onBlur={() => setTimeout(() => setHeroSearchFocused(false), 180)}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Search resume builder, ATS checker, cover letter, CV maker..."
                    aria-label="Search career tools"
                    className="w-full bg-transparent px-3 py-2.5 text-sm sm:text-base text-[#172033] dark:text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 sm:px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
                  >
                    Search
                  </button>
                </form>

                {heroSearchFocused && heroQuery.trim().length > 0 && (
                  <div className="absolute left-0 right-0 mt-2 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200 dark:border-slate-700 shadow-xl z-30 overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
                    {quickMatches.length > 0 ? (
                      quickMatches.map((tool) => (
                        <Link
                          key={tool.slug}
                          to={`/tools/${tool.slug}`}
                          className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <ToolIcon
                              name={tool.icon}
                              className="w-4 h-4 text-[#6D4AFF] dark:text-[#A78BFA] shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#172033] dark:text-[#F8FAFC] truncate">
                                {tool.name}
                              </p>
                              <p className="text-xs text-[#64748B] truncate">
                                {tool.shortDescription}
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
                        </Link>
                      ))
                    ) : (
                      <div className="px-4 py-4 text-xs text-[#64748B]">
                        No direct tool match for &ldquo;{heroQuery}&rdquo;. Press Enter to browse
                        all 18 tools.
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/tools/resume-builder"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#6D4AFF] text-white hover:bg-[#5B37F2] transition-colors whitespace-nowrap"
                >
                  <span>Resume Builder</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/tools"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#151F33] text-[#172554] dark:text-[#F8FAFC] hover:border-[#6D4AFF] dark:hover:border-[#A78BFA] transition-colors whitespace-nowrap"
                >
                  <span>Explore All Tools</span>
                </Link>
              </div>
            </div>

            {/* Hero Editorial Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-800 bg-[#0B1535] shadow-lg">
                {!imgError ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Minimalist career planning workspace with structured resume pages, dark navy strategy notebook, and brass ruler"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-72 sm:h-80 lg:h-[360px] object-cover"
                  />
                ) : (
                  <div className="w-full h-72 sm:h-80 lg:h-[360px] bg-gradient-to-br from-[#0B1535] via-[#172554] to-[#6D4AFF] flex flex-col items-center justify-center p-8 text-white text-center">
                    <ToolIcon name="FileText" className="w-12 h-12 text-[#E5B84B] mb-3" />
                    <p className="text-lg font-bold">RajResumeBox Studio</p>
                    <p className="text-xs text-slate-300 mt-1">
                      Structured Resume, CV &amp; Career Document Suite
                    </p>
                  </div>
                )}
                <div className="px-5 py-4 bg-[#0B1535] text-white flex items-center justify-between gap-4 border-t border-white/10">
                  <div>
                    <p className="text-xs font-semibold text-[#E5B84B]">
                      Structured Career Workspace
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      4 Templates &middot; Live Preview &middot; Local PDF Export
                    </p>
                  </div>
                  <Link
                    to="/tools/resume-builder"
                    className="text-xs font-semibold text-white hover:text-[#A78BFA] whitespace-nowrap"
                  >
                    Start now &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Tools */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA]">
              Most Used Career Utilities
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
              Popular Resume &amp; Career Tools
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline whitespace-nowrap"
          >
            <span>View all {TOOLS.length} tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="bg-white dark:bg-[#0E1729] border-y border-slate-200/90 dark:border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA]">
              Organized by Career Workflow
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
              Browse Tools by Category
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300">
              Every category groups dedicated document builders and writing tools designed for a
              specific stage of your job search.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((category) => {
              const catTools = getToolsByCategory(category.slug);
              return (
                <div
                  key={category.slug}
                  className="rounded-xl bg-[#F8FAFC] dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#172554] dark:bg-[#6D4AFF]/20 text-white dark:text-[#A78BFA] flex items-center justify-center shrink-0">
                        <ToolIcon name={category.icon} className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono tabular-nums text-[#64748B] dark:text-slate-400">
                        {catTools.length} tools
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-[#172033] dark:text-[#F8FAFC]">
                      <Link
                        to={`/category/${category.slug}`}
                        className="hover:text-[#6D4AFF] dark:hover:text-[#A78BFA] transition-colors"
                      >
                        {category.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                      {category.description}
                    </p>

                    <ul className="mt-4 pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5">
                      {catTools.map((tool) => (
                        <li key={tool.slug}>
                          <Link
                            to={`/tools/${tool.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#172033] dark:text-slate-200 hover:text-[#6D4AFF] dark:hover:text-[#A78BFA] transition-colors"
                          >
                            <ArrowRight className="w-3 h-3 text-[#64748B]" />
                            <span>{tool.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-3">
                    <Link
                      to={`/category/${category.slug}`}
                      className="text-xs font-semibold text-[#172554] dark:text-[#A78BFA] hover:text-[#6D4AFF] transition-colors"
                    >
                      Explore {category.name} &rarr;
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advertisement Placement (Between Categories & Why Choose) */}
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 pt-10 no-print">
        <AdsterraBanner300x250 placementId="home-mid-content" />
        <AdsterraBanner320x50 placementId="home-mobile-banner" className="mt-6" />
      </div>

      {/* Why Choose RajResumeBox */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA]">
            Built for Clarity &amp; Privacy
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
            Why Choose RajResumeBox?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300">
            Designed around the RajToolBox standard: fast local execution, clean document
            typography, and respect for your personal career information.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6"
              >
                <div className="w-10 h-10 rounded-lg bg-[#6D4AFF]/10 dark:bg-[#6D4AFF]/20 text-[#6D4AFF] dark:text-[#A78BFA] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#172033] dark:text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[#0B1535] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#E5B84B]">Simple 5-Step Workflow</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              How RajResumeBox Works
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300">
              Go from blank screen to polished, print-ready career document in five predictable
              steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl bg-white/5 border border-white/10 p-5 flex flex-col"
              >
                <span className="font-mono text-sm font-semibold text-[#E5B84B] tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-3 text-sm font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Useful Career Document Guide + FAQs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA]">
              Practical Guidance
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
              Preparing Strong Career Documents
            </h2>
            <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
              Whether you are applying for your first campus internship, transitioning industries,
              or updating an academic Curriculum Vitae, clarity beats decorative complexity. Use
              standard section headings, quantify measurable results, and align your vocabulary with
              the actual role description.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/tools/ats-resume-checker"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
              >
                <span>Run the local ATS Resume Checker</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#172033] dark:text-[#F8FAFC]">
              Frequently Asked Questions
            </h2>
            <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="py-4 first:pt-1 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left py-1"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[#172033] dark:text-[#F8FAFC]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#6D4AFF] dark:text-[#A78BFA]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed pr-6">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

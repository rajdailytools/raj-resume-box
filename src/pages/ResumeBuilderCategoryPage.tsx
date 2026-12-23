import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Globe,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { COUNTRY_RESUME_CONFIGS } from '../features/resumeBuilder/countryConfigs';
import { RESUME_PRESETS } from '../features/resumeBuilder/presets';
import { CircularCategoryItem } from '../components/CircularCategoryItem';
import { CountryFlag } from '../components/CountryFlag';
import { ToolIcon } from '../components/ToolIcon';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraBanner300x250';
import { useSeo } from '../hooks/useSeo';

const CATEGORY_FAQS = [
  {
    question: 'Are all 10 Resume Builder Tools powered by one engine?',
    answer: 'Yes. Every preset—Fresher, Experienced, Student, Executive, Academic, Internship, Career Change, Entry-Level, Professional, and International—runs on our shared Universal Resume Builder Engine with tailored section ordering and templates.',
  },
  {
    question: 'Which countries have dedicated resume configurations?',
    answer: 'We provide dedicated localized pages and defaults for India, United States, United Kingdom, Canada, Australia, Germany, France, UAE, Singapore, and Japan.',
  },
  {
    question: 'Do I need an account or payment to download a PDF?',
    answer: 'No. Every builder works directly inside your browser without registration, subscriptions, or watermarks.',
  },
  {
    question: 'Will switching templates delete what I already typed?',
    answer: 'Never. You can switch between all 8 templates, paper sizes (A4 / US Letter), and country presets anytime without losing your information.',
  },
];

export function ResumeBuilderCategoryPage() {
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'popular' | 'recent' | 'early-career' | 'senior'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredPresets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESUME_PRESETS.filter((preset) => {
      if (filterMode === 'popular' && !preset.isPopular) return false;
      if (filterMode === 'recent' && !preset.isRecent) return false;
      if (
        filterMode === 'early-career' &&
        !['fresher', 'student', 'internship', 'entry-level'].includes(preset.slug)
      ) {
        return false;
      }
      if (
        filterMode === 'senior' &&
        !['experienced', 'executive', 'professional', 'academic'].includes(preset.slug)
      ) {
        return false;
      }
      if (!q) return true;
      return `${preset.name} ${preset.shortDescription} ${preset.slug} ${preset.defaultLevel}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, filterMode]);

  const popularPresets = useMemo(() => RESUME_PRESETS.filter((p) => p.isPopular), []);
  const recentPresets = useMemo(() => RESUME_PRESETS.filter((p) => p.isRecent), []);
  const relatedCategories = useMemo(
    () => CATEGORIES.filter((c) => c.slug !== 'resume-builder-tools').slice(0, 6),
    []
  );

  useSeo({
    title: 'Resume Builder Tools – 10 Free International & Preset Builders | RajResumeBox',
    description:
      'Explore 10 functional Resume Builder tools powered by one universal engine. Choose country defaults for India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore & Japan.',
    canonicalPath: '/resume-builder-tools',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Categories', path: '/categories' },
      { name: 'Resume Builder Tools', path: '/resume-builder-tools' },
    ],
    faqs: CATEGORY_FAQS,
  });

  const getToolHref = (slug: string, toolSlug: string) =>
    slug === 'international' ? '/resume-builder' : `/tools/${toolSlug}`;

  return (
    <div className="pb-24 lg:pb-16 animate-page-enter">
      {/* Hero Section */}
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-violet-300/80 mb-6"
          >
            <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/categories" className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA]">
              Categories
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-bold text-[#1E1B4B] dark:text-white">Resume Builder Tools</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#F97316] tabular-nums">
                {RESUME_PRESETS.length} Functional Tools · {COUNTRY_RESUME_CONFIGS.length} Country Configurations
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white leading-tight">
                Resume Builder Tools
              </h1>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-violet-200/85 max-w-2xl leading-relaxed">
                Build polished, country-aware resumes for every career stage—from student internships and fresher campus placements to executive leadership and academic CVs—using one private, browser-local engine with real selectable-text PDF export.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/resume-builder"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold text-white bg-gradient-to-r from-[#FB923C] to-[#EA580C] shadow-orange-cta hover:brightness-105 transition"
                >
                  <span>Open International Builder</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#country-builders"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold border border-violet-200 dark:border-violet-700 bg-white dark:bg-[#191638] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9] transition"
                >
                  <Globe className="w-4 h-4 text-[#6D28D9] dark:text-[#A78BFA]" />
                  <span>Choose Country</span>
                </a>
              </div>
            </div>

            {/* Featured International Resume Builder Spotlight Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-200/80 dark:border-violet-800/70 p-6 shadow-soft-purple space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 aspect-square rounded-full bg-gradient-to-br from-[#6D28D9] via-[#7C3AED] to-[#A78BFA] text-white flex items-center justify-center shrink-0 circle-3d-ring">
                    <ToolIcon name="Globe" className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#F97316]">
                      Featured Core Engine
                    </p>
                    <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white leading-snug">
                      International Resume Builder
                    </h2>
                  </div>
                </div>
                <p className="text-sm text-[#64748B] dark:text-violet-200/85 leading-relaxed">
                  12-step guided editor with 8 real templates, A4 &amp; US Letter sizing, localized headings, drag-and-drop section ordering, undo/redo, and local draft saving.
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-violet-100 dark:border-violet-800/60 text-xs font-semibold text-[#64748B] dark:text-violet-300">
                  <span>10 Countries · Free · No Login</span>
                  <Link
                    to="/resume-builder"
                    className="inline-flex items-center gap-1 font-extrabold text-[#6D28D9] dark:text-[#A78BFA] hover:text-[#F97316]"
                  >
                    <span>Start Building</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-14">
        {/* Search & Filter Controls */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
                All {RESUME_PRESETS.length} Resume Builder Tools
              </h2>
              <p className="text-sm text-[#64748B] dark:text-violet-200/80 mt-0.5 tabular-nums">
                Showing {filteredPresets.length} of {RESUME_PRESETS.length} real preset-powered builders
              </p>
            </div>

            <div className="w-full md:w-80 flex items-center gap-2.5 px-4 h-11 rounded-full bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 shadow-sm focus-within:border-[#6D28D9]">
              <Search className="w-4 h-4 text-[#6D28D9] dark:text-[#A78BFA] shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search resume builders..."
                aria-label="Search resume builder tools"
                className="w-full bg-transparent text-sm text-[#1E1B4B] dark:text-white placeholder:text-[#64748B] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="w-6 h-6 rounded-full bg-[#EDE9FE] dark:bg-white/10 text-[#6D28D9] flex items-center justify-center shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['all', 'All Tools'],
                ['popular', 'Popular'],
                ['recent', 'Recently Added'],
                ['early-career', 'Students & Freshers'],
                ['senior', 'Experienced & Executive'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setFilterMode(id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold border transition whitespace-nowrap ${
                  filterMode === id
                    ? 'bg-[#6D28D9] border-[#6D28D9] text-white shadow-purple-cta'
                    : 'bg-white dark:bg-[#191638] border-violet-200 dark:border-violet-800 text-[#1E1B4B] dark:text-violet-100 hover:border-[#6D28D9]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {filteredPresets.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-10 text-center">
              <p className="text-base font-bold text-[#1E1B4B] dark:text-white">
                No resume builder tools matched &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setFilterMode('all');
                }}
                className="mt-4 px-5 py-2 rounded-full text-xs font-bold text-white bg-[#6D28D9]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-10 justify-items-center pt-2">
              {filteredPresets.map((preset, index) => {
                const href = getToolHref(preset.slug, preset.toolSlug);
                const delaySec = `${((index % 6) * 0.42).toFixed(2)}s`;
                return (
                  <article
                    key={preset.slug}
                    className="group flex flex-col items-center text-center min-w-0"
                  >
                    <div
                      className="relative flex items-center justify-center animate-float-badge"
                      style={{ animationDelay: delaySec }}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#6D28D9]/26 via-[#A78BFA]/26 to-[#F97316]/30 blur-md animate-glow-ring"
                        style={{ animationDelay: delaySec }}
                      />
                      <Link
                        to={href}
                        aria-label={`Open ${preset.name}`}
                        className="relative w-[104px] h-[104px] sm:w-[118px] sm:h-[118px] shrink-0 aspect-square rounded-full bg-gradient-to-br from-[#6D28D9] via-[#7C3AED] to-[#A78BFA] circle-3d-badge flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.05]"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-2 inset-x-4 h-[35%] rounded-full bg-gradient-to-b from-white/45 via-white/15 to-transparent"
                        />
                        <span className="relative w-12 h-12 sm:w-14 sm:h-14 aspect-square rounded-full bg-white/95 shadow-md flex items-center justify-center">
                          <ToolIcon name={preset.icon} className="w-6 h-6 text-[#1E1B4B]" />
                        </span>
                      </Link>
                    </div>
                    <div className="mt-3.5 max-w-[205px] px-1 flex flex-col items-center">
                      <h3 className="text-[13px] sm:text-sm font-extrabold leading-snug text-[#1E1B4B] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA]">
                        <Link to={href}>{preset.name}</Link>
                      </h3>
                      <p className="mt-0.5 text-[11px] font-medium text-[#64748B] dark:text-violet-300/80">
                        {preset.countryAvailability} · {preset.statusLabel}
                      </p>
                      <p className="mt-1 text-[11.5px] text-[#64748B] dark:text-violet-200/80 line-clamp-2 leading-relaxed">
                        {preset.shortDescription}
                      </p>
                      <Link
                        to={href}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-[#6D28D9] dark:text-[#A78BFA] group-hover:text-[#F97316]"
                      >
                        <span>Open Tool</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Country Selection Grid (All 10 Dedicated Resume Builder Routes) */}
        <section
          id="country-builders"
          className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
                One Universal Engine · 10 Localized Guides
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
                Launch by Country Conventions
              </h2>
            </div>
            <Link
              to="/resume-builder"
              className="text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline whitespace-nowrap"
            >
              Or use global builder &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {COUNTRY_RESUME_CONFIGS.map((country) => (
              <Link
                key={country.slug}
                to={country.routePath}
                className="group p-4 rounded-2xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 hover:border-[#6D28D9] transition-all flex flex-col items-center text-center gap-2"
              >
                <CountryFlag
                  code={country.flagCode}
                  className="w-10 h-7 rounded shadow-sm group-hover:scale-105 transition-transform"
                />
                <span className="text-sm font-extrabold text-[#1E1B4B] dark:text-white">
                  {country.shortName}
                </span>
                <span className="text-[11px] font-medium text-[#64748B] dark:text-violet-300/80">
                  {country.defaultPaper} · {country.defaultDateFormat}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular & Recently Added Strips */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 shadow-soft-purple space-y-4">
            <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white">
              Popular Resume Builders
            </h2>
            <ul className="divide-y divide-violet-100 dark:divide-violet-800/60">
              {popularPresets.map((p) => (
                <li key={p.slug} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-full bg-[#EDE9FE] dark:bg-[#6D28D9]/30 text-[#6D28D9] dark:text-[#C4B5FD] flex items-center justify-center shrink-0">
                      <ToolIcon name={p.icon} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#1E1B4B] dark:text-white truncate">{p.name}</p>
                      <p className="text-xs text-[#64748B] truncate">{p.shortDescription}</p>
                    </div>
                  </div>
                  <Link
                    to={getToolHref(p.slug, p.toolSlug)}
                    className="text-xs font-extrabold text-[#6D28D9] dark:text-[#A78BFA] hover:text-[#F97316] whitespace-nowrap shrink-0"
                  >
                    Open &rarr;
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 shadow-soft-purple space-y-4">
            <h2 className="inline-flex items-center gap-2 text-lg font-extrabold text-[#1E1B4B] dark:text-white">
              <Sparkles className="w-4 h-4 text-[#F97316]" />
              <span>Recently Added Presets</span>
            </h2>
            <ul className="divide-y divide-violet-100 dark:divide-violet-800/60">
              {recentPresets.map((p) => (
                <li key={p.slug} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-full bg-[#FFF7ED] dark:bg-[#F97316]/20 text-[#F97316] flex items-center justify-center shrink-0">
                      <ToolIcon name={p.icon} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#1E1B4B] dark:text-white truncate">{p.name}</p>
                      <p className="text-xs text-[#64748B] truncate">{p.shortDescription}</p>
                    </div>
                  </div>
                  <Link
                    to={getToolHref(p.slug, p.toolSlug)}
                    className="text-xs font-extrabold text-[#6D28D9] dark:text-[#A78BFA] hover:text-[#F97316] whitespace-nowrap shrink-0"
                  >
                    Open &rarr;
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* FAQs */}
        <section className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple">
          <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="mt-5 divide-y divide-violet-100 dark:divide-violet-800/60">
            {CATEGORY_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-4 first:pt-1 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left py-1"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#1E1B4B] dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#6D28D9]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-sm text-[#64748B] dark:text-violet-200/85 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Related Categories (Circular 3D Badges) */}
        <section>
          <div className="flex items-center justify-between gap-4 mb-7">
            <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
              Related Categories
            </h2>
            <Link to="/categories" className="text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline">
              View All 15 &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8 justify-items-center">
            {relatedCategories.map((cat, idx) => (
              <CircularCategoryItem
                key={cat.slug}
                category={cat}
                index={idx}
                size="sm"
                showDescription={false}
                showCount
              />
            ))}
          </div>
        </section>

        <div className="flex justify-center">
          <AdsterraBanner300x250 placementId="resume-builder-tools-bottom" />
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  FileCheck2,
  FileText,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { CountryFlag } from '../components/CountryFlag';
import { HeroIllustration3D } from '../components/HeroIllustration3D';
import { ToolCard } from '../components/ToolCard';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraBanner300x250';
import { AdsterraBanner320x50 } from '../components/ads/AdsterraBanner320x50';
import { COUNTRIES } from '../data/countries';
import {
  getFeaturedTools,
  getPopularTools,
  getRecentlyAddedTools,
  TOOLS,
} from '../data/tools';
import { useSeo } from '../hooks/useSeo';

const ACTION_SHORTCUTS = [
  { label: 'Create Resume', to: '/tools/resume-builder', icon: FileText, color: 'text-[#6D28D9] bg-[#EDE9FE] dark:bg-[#6D28D9]/25 dark:text-[#C4B5FD]' },
  { label: 'Build CV', to: '/tools/cv-maker', icon: BookOpen, color: 'text-[#7C3AED] bg-[#F3E8FF] dark:bg-[#7C3AED]/25 dark:text-[#DDD6FE]' },
  { label: 'Cover Letter', to: '/tools/cover-letter-generator', icon: Mail, color: 'text-[#EA580C] bg-[#FFEDD5] dark:bg-[#F97316]/25 dark:text-[#FDBA74]' },
  { label: 'Job Tools', to: '/category/job-application-tools', icon: Briefcase, color: 'text-[#2563EB] bg-[#DBEAFE] dark:bg-[#2563EB]/25 dark:text-[#93C5FD]' },
  { label: 'Career Tools', to: '/category/career-planning-tools', icon: TrendingUp, color: 'text-[#7C3AED] bg-[#EDE9FE] dark:bg-[#7C3AED]/25 dark:text-[#C4B5FD]' },
  { label: 'Resume Templates', to: '/tools/resume-template-customizer', icon: Layers, color: 'text-[#6D28D9] bg-[#EDE9FE] dark:bg-[#6D28D9]/25 dark:text-[#C4B5FD]' },
];

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const featuredTools = getFeaturedTools().slice(0, 6);
  const popularTools = getPopularTools().slice(0, 8);
  const recentTools = getRecentlyAddedTools().slice(0, 4);

  useSeo({
    title: 'RajResumeBox — Build Your Resume. Shape Your Future.',
    description:
      `Build professional resumes, CVs, cover letters, and career documents with ${TOOLS.length} free, privacy-focused online tools across 15 categories and 10 country formats.`,
    canonicalPath: '/',
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/tools${searchQuery.trim() ? `?q=${encodeURIComponent(searchQuery.trim())}` : ''}`);
  };

  return (
    <div className="bg-[#F8F7FF] dark:bg-[#0F0D24]">
      {/* 1. HERO SECTION (Matching attached reference image closely) */}
      <section className="hero-lavender-bg overflow-x-clip border-b border-violet-100/80 dark:border-violet-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:pt-10 sm:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-5 text-left">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider text-white bg-gradient-to-r from-[#EC4899] via-[#A855F7] to-[#6D28D9] shadow-purple-cta">
                All-in-One
              </span>

              <h1 className="text-[36px] sm:text-[46px] lg:text-[50px] font-extrabold tracking-tight leading-[1.06] text-[#1E1B4B] dark:text-white">
                Resume &amp;
                <br />
                Career Tools
                <br />
                <span className="text-[#F97316]">Platform</span>
              </h1>

              <p className="text-sm sm:text-base font-medium text-[#475569] dark:text-violet-200/85 max-w-md leading-relaxed">
                Build Your Resume. Shape Your Future. Create a professional resume, CV, cover letter, and manage your job &amp; career needs — all in one browser-local workspace.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/tools/resume-builder"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-extrabold text-white bg-gradient-to-r from-[#FBBF24] via-[#F97316] to-[#EA580C] shadow-orange-cta hover:brightness-105 active:scale-[0.99] transition whitespace-nowrap"
                >
                  <span>Build Your Resume</span>
                  <ArrowRight className="w-4.5 h-4.5" />
                </Link>
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full text-sm font-bold text-[#6D28D9] dark:text-[#C4B5FD] bg-white/90 dark:bg-[#191638] border border-violet-200 dark:border-violet-800 hover:border-[#6D28D9] shadow-sm transition whitespace-nowrap"
                >
                  <span>Explore {TOOLS.length} Tools</span>
                </Link>
              </div>
            </div>

            {/* Right 3D Workspace Illustration */}
            <div className="lg:col-span-7">
              <HeroIllustration3D />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14 py-6 sm:py-10">
        {/* 2. QUICK ACTION SHORTCUT ROW + 3. SEARCH & FILTER BAR */}
        <section aria-label="Quick tool shortcuts and search" className="space-y-4">
          <div className="flex items-center lg:justify-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
            {ACTION_SHORTCUTS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/70 shadow-soft-purple text-xs sm:text-sm font-bold text-[#1E1B4B] dark:text-white hover:border-[#A78BFA] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
                >
                  <span className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${item.color}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2.5 max-w-4xl mx-auto">
            <div className="flex-1 flex items-center gap-3 px-4 sm:px-5 h-12 sm:h-13 rounded-full bg-white dark:bg-[#191638] border border-violet-200/90 dark:border-violet-800/80 shadow-soft-purple focus-within:border-[#6D28D9] transition-colors">
              <Search className="w-5 h-5 text-[#1E1B4B] dark:text-[#A78BFA] shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search resume tools, career tools or templates..."
                aria-label="Search resume tools, career tools or templates"
                className="w-full bg-transparent text-sm sm:text-base text-[#1E1B4B] dark:text-white placeholder:text-[#64748B] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              aria-label="Search and open filters"
              title="Search & Filter Tools"
              className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-13 rounded-full bg-gradient-to-br from-[#8B5CF6] via-[#6D28D9] to-[#5B21B6] text-white shadow-purple-cta hover:brightness-105 active:scale-95 transition shrink-0"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </form>
        </section>

        {/* 4. POPULAR RESUME TOOL CATEGORIES (Animated Circular 3D Carousel - 15 Categories) */}
        <section aria-labelledby="categories-heading" className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2
              id="categories-heading"
              className="inline-flex items-center gap-2.5 text-lg sm:text-2xl font-extrabold text-[#1E1B4B] dark:text-white tracking-tight"
            >
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6D28D9] to-[#A78BFA] text-white flex items-center justify-center shrink-0">
                <Layers className="w-4.5 h-4.5" />
              </span>
              <span>Popular Resume Tool Categories</span>
            </h2>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD] bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 hover:border-[#6D28D9] shadow-sm transition whitespace-nowrap shrink-0"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <CategoryCarousel />
        </section>

        {/* 5. EXPLORE RESUME TOOLS BY COUNTRY (10 Country Pages) */}
        <section aria-labelledby="countries-heading" className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2
              id="countries-heading"
              className="inline-flex items-center gap-2.5 text-lg sm:text-2xl font-extrabold text-[#1E1B4B] dark:text-white tracking-tight"
            >
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6D28D9] to-[#4C1D95] text-white flex items-center justify-center shrink-0">
                <Globe className="w-4.5 h-4.5" />
              </span>
              <span>Explore Resume Tools by Country</span>
            </h2>
            <Link
              to="/countries"
              className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD] bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 hover:border-[#6D28D9] shadow-sm transition whitespace-nowrap shrink-0"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5 sm:gap-3">
            {COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                to={`/country/${country.slug}/`}
                className="group flex flex-col items-center justify-center gap-2 px-2 py-3 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/70 shadow-[0_6px_16px_-10px_rgba(109,40,217,0.22)] hover:-translate-y-1 hover:border-[#A78BFA] transition-all text-center"
              >
                <CountryFlag
                  code={country.code}
                  className="w-11 h-7 rounded-[5px] shadow-sm transition-transform group-hover:scale-105"
                />
                <span className="text-xs font-bold text-[#1E1B4B] dark:text-violet-100 truncate max-w-full">
                  {country.shortName}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. PROMOTIONAL DUO BANNERS (Matching reference purple & cream cards) */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5" aria-label="Featured platform highlights">
          {/* Left Purple Gradient Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#9333EA] via-[#7C3AED] to-[#C026D3] p-6 sm:p-8 text-white shadow-[0_18px_36px_-16px_rgba(109,40,217,0.55)] flex items-center justify-between gap-4">
            {/* Mini decorative resume stack */}
            <div className="hidden sm:flex relative w-32 h-32 shrink-0 items-center justify-center" aria-hidden="true">
              <div className="absolute -rotate-12 -left-1 w-20 h-26 rounded-xl bg-white/85 shadow-lg p-2 space-y-1.5">
                <div className="h-2 w-10 rounded bg-[#A78BFA]" />
                <div className="h-1.5 w-full rounded bg-slate-200" />
                <div className="h-1.5 w-4/5 rounded bg-slate-200" />
              </div>
              <div className="relative rotate-3 w-22 h-28 rounded-xl bg-white shadow-xl p-2.5 space-y-1.5 text-[#1E1B4B]">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-[#EDE9FE] shrink-0" />
                  <span className="h-2 flex-1 rounded bg-[#6D28D9]" />
                </div>
                <div className="h-1.5 w-full rounded bg-violet-100" />
                <div className="h-1.5 w-5/6 rounded bg-slate-200" />
                <div className="h-1.5 w-full rounded bg-slate-200" />
                <div className="h-1.5 w-2/3 rounded bg-[#FDBA74]" />
                <span className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-[#22C55E] border-2 border-white flex items-center justify-center">
                  <Check className="w-4 h-4 text-white stroke-[3]" />
                </span>
              </div>
            </div>

            <div className="space-y-2.5 max-w-sm">
              <h2 className="text-xl sm:text-2xl font-extrabold leading-tight">
                Create a Professional Resume in Minutes
              </h2>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                Customize clean executive, classic, modern split, and minimalist templates with instant PDF export.
              </p>
              <Link
                to="/tools/resume-builder"
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#6D28D9] text-xs sm:text-sm font-extrabold shadow-md hover:bg-[#F8F7FF] transition whitespace-nowrap"
              >
                <span>Create Resume Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Warm Cream / Orange Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FEF3C7] via-[#FFEDD5] to-[#FED7AA] dark:from-[#3A2210] dark:via-[#2F1B12] dark:to-[#1F1524] border border-orange-200/80 dark:border-orange-900/50 p-6 sm:p-8 shadow-[0_18px_36px_-18px_rgba(249,115,22,0.35)] flex items-center justify-between gap-4">
            {/* Decorative growth icon stack */}
            <div className="hidden sm:flex relative w-32 h-32 shrink-0 items-end justify-center gap-2 pb-2" aria-hidden="true">
              <div className="w-16 h-16 rounded-full border-[6px] border-[#EA580C] bg-white flex items-center justify-center shadow-lg -rotate-6 mb-4">
                <Target className="w-7 h-7 text-[#EA580C]" />
              </div>
              <div className="flex items-end gap-1 h-24">
                <span className="w-3.5 h-10 rounded-t bg-[#A78BFA]" />
                <span className="w-3.5 h-16 rounded-t bg-[#7C3AED]" />
                <span className="w-3.5 h-22 rounded-t bg-[#5B21B6]" />
              </div>
            </div>

            <div className="space-y-2.5 max-w-sm">
              <h2 className="text-xl sm:text-2xl font-extrabold leading-tight text-[#1E1B4B] dark:text-white">
                Boost Your Career Opportunities
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-orange-100/85 leading-relaxed">
                Check resume quality, align keywords with job posts, craft cover letters, and rehearse interviews locally.
              </p>
              <Link
                to="/tools"
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FB923C] to-[#EA580C] text-white text-xs sm:text-sm font-extrabold shadow-orange-cta hover:brightness-105 transition whitespace-nowrap"
              >
                <span>Explore Career Tools</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 7. TRUST & PLATFORM BENEFITS STRIP (Truthful metrics only) */}
        <section
          aria-label="Platform highlights"
          className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 shadow-soft-purple px-4 py-4 sm:py-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 divide-y sm:divide-y-0 lg:divide-x divide-violet-100 dark:divide-violet-800/60"
        >
          {[
            { icon: Zap, color: 'text-[#F97316]', title: `${TOOLS.length} Career Tools`, sub: 'Across 15 categories' },
            { icon: ShieldCheck, color: 'text-[#16A34A]', title: 'Local Privacy', sub: 'Runs in your browser' },
            { icon: GraduationCap, color: 'text-[#2563EB]', title: 'All Career Stages', sub: 'Students to Executives' },
            { icon: Globe, color: 'text-[#EA580C]', title: '10 Country Guides', sub: 'A4 & US Letter defaults' },
            { icon: FileCheck2, color: 'text-[#6D28D9]', title: 'Instant PDF Export', sub: 'No account required' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center justify-center gap-2.5 px-2 pt-2 sm:pt-0 first:pt-0">
                <Icon className={`w-6 h-6 shrink-0 ${item.color}`} />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-extrabold text-[#1E1B4B] dark:text-white leading-tight truncate">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-[#64748B] dark:text-violet-300/75 truncate">
                    {item.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* 8. FEATURED TOOLS */}
        <section aria-labelledby="featured-heading" className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 id="featured-heading" className="text-xl sm:text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
                Featured Resume &amp; Career Tools
              </h2>
              <p className="text-sm text-[#64748B] dark:text-violet-200/80 mt-0.5">
                Start fast with our most versatile builders, formatters, and checkers.
              </p>
            </div>
            <Link
              to="/tools"
              className="text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline whitespace-nowrap"
            >
              All {TOOLS.length} Tools &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 justify-items-center pt-2">
            {featuredTools.map((tool, idx) => (
              <ToolCard key={tool.slug} tool={tool} showCategory index={idx} />
            ))}
          </div>
        </section>

        {/* 9. POPULAR TOOLS */}
        <section aria-labelledby="popular-heading" className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 id="popular-heading" className="text-xl sm:text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
                Popular Tools
              </h2>
              <p className="text-sm text-[#64748B] dark:text-violet-200/80 mt-0.5">
                Frequently used utilities for every step of the job search.
              </p>
            </div>
            <Link
              to="/tools"
              className="text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline whitespace-nowrap"
            >
              Browse All &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 justify-items-center pt-2">
            {popularTools.map((tool, idx) => (
              <ToolCard key={tool.slug} tool={tool} showCategory index={idx} />
            ))}
          </div>
        </section>

        {/* 10. RECENTLY ADDED TOOLS */}
        <section aria-labelledby="recent-heading" className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 id="recent-heading" className="text-xl sm:text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
                Recently Added Tools
              </h2>
              <p className="text-sm text-[#64748B] dark:text-violet-200/80 mt-0.5">
                New tools added to complete your end-to-end resume and interview workflow.
              </p>
            </div>
            <Link
              to="/tools?sort=newest"
              className="text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline whitespace-nowrap"
            >
              View Latest &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 justify-items-center pt-2">
            {recentTools.map((tool, idx) => (
              <ToolCard key={tool.slug} tool={tool} showCategory index={idx} />
            ))}
          </div>
        </section>

        {/* 11. WHY CHOOSE RAJRESUMEBOX */}
        <section className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-10 shadow-soft-purple">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B4B] dark:text-white">
              Why Choose RajResumeBox?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-violet-200/80">
              Built as a focused, practical utility suite under the RajToolBox Network — founded by Raj Singh Sengar.
            </p>
          </div>
          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: 'Zero Mandatory Sign-Ups',
                body: 'Open any resume builder, cover letter tool, or checker immediately and download clean vector PDFs with zero account barriers.',
              },
              {
                title: 'Clear, Honest Diagnostics',
                body: 'Our checkers inspect readability, structure, and literal keyword overlap locally without promising guaranteed employer ATS scores.',
              },
              {
                title: 'Structured for Global Applicants',
                body: 'Dedicated country pages explain common A4 vs. US Letter paper sizes, date formatting conventions, and recommended tools.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 p-5"
              >
                <h3 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-[#64748B] dark:text-violet-200/80 leading-relaxed">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 12. PRIVACY HIGHLIGHT */}
        <section className="rounded-3xl bg-[#EDE9FE]/65 dark:bg-[#191638] border border-violet-200/80 dark:border-violet-800/70 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6D28D9] to-[#4C1D95] text-white flex items-center justify-center shrink-0 shadow-purple-cta">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1 flex-1">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#1E1B4B] dark:text-white">
              Your Resume Data Stays on Your Device
            </h2>
            <p className="text-sm text-[#475569] dark:text-violet-200/85 leading-relaxed">
              Every tool processes text, uploaded documents, saved favorites, and country preferences locally inside your browser. No personal resume files are uploaded to RajResumeBox servers.
            </p>
          </div>
          <Link
            to="/privacy-policy"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#6D28D9] dark:text-[#C4B5FD] bg-white dark:bg-[#0F0D24] border border-violet-200 dark:border-violet-700 hover:border-[#6D28D9] whitespace-nowrap shrink-0"
          >
            <span>Privacy Policy</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* 13. ADVERTISEMENT SLOT (Strictly below main useful content) */}
        <section aria-label="Sponsored content" className="flex flex-col items-center justify-center gap-6 py-2">
          <AdsterraBanner300x250 placementId="homepage-below-content" />
          <AdsterraBanner320x50 placementId="homepage-below-content-mobile" />
        </section>

        {/* 14. FINAL CALL TO ACTION */}
        <section className="rounded-3xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#9333EA] p-7 sm:p-10 text-center text-white shadow-[0_20px_42px_-16px_rgba(109,40,217,0.5)]">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Ready to Build Your Next Opportunity?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-violet-100 max-w-xl mx-auto">
            Launch our free Resume Builder, customize templates, check keyword coverage, and export a clean PDF in minutes.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/tools/resume-builder"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-extrabold text-white bg-gradient-to-r from-[#FB923C] to-[#EA580C] shadow-orange-cta hover:brightness-105 transition whitespace-nowrap"
            >
              <span>Start Building Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-[#6D28D9] bg-white hover:bg-[#F8F7FF] transition whitespace-nowrap"
            >
              <span>Browse 15 Categories</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

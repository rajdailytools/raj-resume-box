import { Link } from 'react-router-dom';
import { ArrowDown, ChevronRight } from 'lucide-react';
import {
  COUNTRY_RESUME_CONFIGS,
  getCountryResumeConfig,
} from '../features/resumeBuilder/countryConfigs';
import { ResumeBuilderEngine } from '../features/resumeBuilder/ResumeBuilderEngine';
import { ResumeArticleSections } from '../features/resumeBuilder/ResumeArticleSections';
import { CountryFlag } from '../components/CountryFlag';
import { useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';
import type { CountryCodeSlug } from '../features/resumeBuilder/types';

interface CountryResumeBuilderPageProps {
  countrySlug: CountryCodeSlug;
}

export function CountryResumeBuilderPage({ countrySlug }: CountryResumeBuilderPageProps) {
  const config = getCountryResumeConfig(countrySlug);

  useSeo({
    title: config?.seoTitle || 'Resume Builder | RajResumeBox',
    description: config?.seoDescription || 'Build your resume online with RajResumeBox.',
    canonicalPath: config ? config.routePath : '/resume-builder',
    breadcrumbs: config
      ? [
          { name: 'Home', path: '/' },
          { name: 'Resume Builder Tools', path: '/resume-builder-tools' },
          { name: `${config.name} Resume Builder`, path: config.routePath },
        ]
      : undefined,
    toolSchema: config
      ? {
          name: `${config.name} Resume Builder`,
          description: config.seoDescription,
          category: 'Resume Builder Tools',
        }
      : undefined,
    faqs: config?.faqs,
  });

  if (!config) {
    return <NotFoundPage />;
  }

  const scrollToWorkspace = () => {
    document.getElementById('resume-builder-workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div key={config.slug} className="pb-20 animate-page-enter">
      {/* Localized Country Hero */}
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-violet-300/80 mb-5"
          >
            <Link to="/" className="hover:text-[#6D28D9]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/resume-builder-tools" className="hover:text-[#6D28D9]">Resume Builder Tools</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-bold text-[#1E1B4B] dark:text-white">{config.name}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 max-w-3xl">
              <CountryFlag
                code={config.flagCode}
                className="w-16 h-11 rounded-lg shadow-md shrink-0 sm:mt-1"
              />
              <div className="space-y-2">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
                  {config.defaultPaper} · {config.defaultDateFormat} · {config.terminologyLabel}
                </p>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white leading-tight">
                  {config.h1}
                </h1>
                <p className="text-sm sm:text-base text-[#64748B] dark:text-violet-200/85 leading-relaxed">
                  {config.intro}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToWorkspace}
              className="self-start lg:self-end inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold text-white bg-gradient-to-r from-[#FB923C] to-[#EA580C] shadow-orange-cta hover:brightness-105 whitespace-nowrap shrink-0"
            >
              <span>Start Building</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>

          {/* 3 Quick Localized Highlights */}
          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {config.countryTips.map((tip) => (
              <div
                key={tip.title}
                className="rounded-2xl bg-white/90 dark:bg-[#191638]/90 border border-violet-100 dark:border-violet-800/60 p-4 shadow-sm"
              >
                <h2 className="text-sm font-extrabold text-[#1E1B4B] dark:text-white">{tip.title}</h2>
                <p className="mt-1 text-xs text-[#64748B] dark:text-violet-200/80 leading-relaxed">
                  {tip.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Shared Core Resume Builder Engine pre-configured for this country */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ResumeBuilderEngine
          initialCountry={config.slug}
          initialPreset="international"
        />
      </section>

      {/* Quick Links to Other 9 Country Builders */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 no-print">
        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 shadow-soft-purple">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="text-sm font-extrabold text-[#1E1B4B] dark:text-white">
              Switch to Another Country Resume Builder
            </h2>
            <Link
              to="/resume-builder"
              className="text-xs font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline"
            >
              Global International Builder &rarr;
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {COUNTRY_RESUME_CONFIGS.filter((c) => c.slug !== config.slug).map((c) => (
              <Link
                key={c.slug}
                to={c.routePath}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800 text-[#1E1B4B] dark:text-violet-100 hover:border-[#6D28D9] transition-colors"
              >
                <CountryFlag code={c.flagCode} className="w-4 h-3 rounded-[2px]" />
                <span>{c.shortName}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Fixed 12-Section Localized Article & Visual Tutorials */}
      <ResumeArticleSections
        title={config.seoTitle}
        intro={config.intro}
        canonicalPath={config.routePath}
        countryConfig={config}
        placementKey={`country-${config.slug}`}
      />
    </div>
  );
}

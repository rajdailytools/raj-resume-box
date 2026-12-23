import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ChevronRight } from 'lucide-react';
import { COUNTRY_RESUME_CONFIGS } from '../features/resumeBuilder/countryConfigs';
import { RESUME_PRESETS } from '../features/resumeBuilder/presets';
import { ResumeBuilderEngine } from '../features/resumeBuilder/ResumeBuilderEngine';
import { ResumeArticleSections } from '../features/resumeBuilder/ResumeArticleSections';
import { CountryFlag } from '../components/CountryFlag';
import { useSeo } from '../hooks/useSeo';
import type { CountryCodeSlug, ResumePresetSlug } from '../features/resumeBuilder/types';

export function InternationalResumeBuilderPage() {
  const [selectedCountry, setSelectedCountry] = useState<CountryCodeSlug>('india');
  const [selectedPreset, setSelectedPreset] = useState<ResumePresetSlug>('international');

  useSeo({
    title: 'Free International Resume Builder – Create a Professional Resume Online | RajResumeBox',
    description:
      'Create a professional resume online with RajResumeBox International Resume Builder. Choose your country, customize templates, add skills and experience, preview your resume and download it as a PDF for free.',
    canonicalPath: '/resume-builder',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Resume Builder Tools', path: '/resume-builder-tools' },
      { name: 'International Resume Builder', path: '/resume-builder' },
    ],
    toolSchema: {
      name: 'RajResumeBox International Resume Builder',
      description:
        'Free browser-local international resume builder supporting 10 country configurations, 8 templates, live preview, and A4/US Letter PDF export.',
      category: 'Resume Builder Tools',
    },
  });

  const scrollToWorkspace = () => {
    document.getElementById('resume-builder-workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pb-20 animate-page-enter">
      {/* Hero Section */}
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
            <span className="font-bold text-[#1E1B4B] dark:text-white">International Resume Builder</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
                Universal 10-Country Engine · Browser-Local &amp; Free
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white leading-tight">
                Free International Resume Builder
              </h1>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-violet-200/85 leading-relaxed">
                Choose your target country to load appropriate paper dimensions (A4 or US Letter), date format conventions, optional regional fields, and 8 real templates. Edit live and download a clean selectable-text PDF—no login required.
              </p>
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

          {/* Quick Country & Preset Bar */}
          <div className="mt-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {COUNTRY_RESUME_CONFIGS.map((country) => (
                <button
                  key={country.slug}
                  type="button"
                  onClick={() => setSelectedCountry(country.slug)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap shrink-0 transition ${
                    selectedCountry === country.slug
                      ? 'bg-[#6D28D9] border-[#6D28D9] text-white shadow-purple-cta'
                      : 'bg-white dark:bg-[#191638] border-violet-200 dark:border-violet-800 text-[#1E1B4B] dark:text-violet-100 hover:border-[#6D28D9]'
                  }`}
                >
                  <CountryFlag code={country.flagCode} className="w-4 h-3 rounded-[2px]" />
                  <span>{country.shortName}</span>
                </button>
              ))}
            </div>

            <div className="md:col-span-4 flex items-center gap-2">
              <label htmlFor="hero-preset" className="text-xs font-bold text-[#64748B] whitespace-nowrap">
                Preset:
              </label>
              <select
                id="hero-preset"
                value={selectedPreset}
                onChange={(e) => setSelectedPreset(e.target.value as ResumePresetSlug)}
                className="w-full rounded-full border border-violet-200 dark:border-violet-800 bg-white dark:bg-[#191638] px-3.5 py-2 text-xs font-bold text-[#1E1B4B] dark:text-white focus:border-[#6D28D9] focus:outline-none"
              >
                {RESUME_PRESETS.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main Shared Core Resume Builder Engine */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ResumeBuilderEngine
          initialCountry={selectedCountry}
          initialPreset={selectedPreset}
          onActiveCountryChange={(slug) => setSelectedCountry(slug)}
        />
      </section>

      {/* Fixed 12-Section Article & Visual Tutorials */}
      <ResumeArticleSections
        title="Free International Resume Builder | RajResumeBox"
        intro="The RajResumeBox International Resume Builder unifies ten regional resume standards inside one fast, privacy-first browser workspace. Whether you are targeting campus placements in India, US Letter roles in North America, a British A4 CV, a German Lebenslauf, a French CV, a Gulf executive role, or a bilingual resume in Canada or Japan, you can adjust formatting rules in one click without starting over."
        canonicalPath="/resume-builder"
        placementKey="international-main"
      />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ChevronRight, Globe } from 'lucide-react';
import { COUNTRIES, getCountryBySlug } from '../data/countries';
import { getRelatedTools } from '../data/tools';
import { CountryFlag } from '../components/CountryFlag';
import { ToolCard } from '../components/ToolCard';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraBanner300x250';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';

export function CountryPage() {
  const { countrySlug } = useParams<{ countrySlug: string }>();
  const country = countrySlug ? getCountryBySlug(countrySlug) : undefined;
  const { preference, savePreference, clearPreference } = useCountryPreference();

  const [paperSize, setPaperSize] = useState<'A4' | 'US Letter'>(
    preference && country && preference.slug === country.slug ? preference.paperSize : country?.defaultPaper || 'A4'
  );
  const [dateFormat, setDateFormat] = useState(
    preference && country && preference.slug === country.slug ? preference.dateFormat : country?.defaultDateFormat || 'DD/MM/YYYY'
  );
  const [language, setLanguage] = useState(
    preference && country && preference.slug === country.slug ? preference.language : country?.defaultLanguage || 'English'
  );

  useEffect(() => {
    if (!country) return;
    if (preference?.slug === country.slug) {
      setPaperSize(preference.paperSize);
      setDateFormat(preference.dateFormat);
      setLanguage(preference.language);
    } else {
      setPaperSize(country.defaultPaper);
      setDateFormat(country.defaultDateFormat);
      setLanguage(country.defaultLanguage);
    }
  }, [country, preference]);

  useSeo({
    title: country?.seoTitle || 'Country Not Found | RajResumeBox',
    description: country?.seoDescription || 'Explore resume tools by country on RajResumeBox.',
    canonicalPath: country ? `/country/${country.slug}/` : '/countries',
    breadcrumbs: country
      ? [
          { name: 'Home', path: '/' },
          { name: 'Countries', path: '/countries' },
          { name: country.name, path: `/country/${country.slug}/` },
        ]
      : undefined,
  });

  if (!country) {
    return <NotFoundPage />;
  }

  const recommendedTools = getRelatedTools(country.recommendedToolSlugs);
  const isRemembered = preference?.slug === country.slug && preference.remember;

  return (
    <div className="pb-16">
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-violet-300/80 mb-5"
          >
            <Link to="/" className="hover:text-[#6D28D9]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/countries" className="hover:text-[#6D28D9]">Countries</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-bold text-[#1E1B4B] dark:text-white">{country.name}</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start sm:items-center gap-4">
              <CountryFlag code={country.code} className="w-16 h-11 rounded-lg shadow-md shrink-0" />
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
                  {country.name} Resume &amp; CV Tools
                </h1>
                <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-violet-200/85 max-w-2xl leading-relaxed">
                  {country.description}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (isRemembered) {
                  clearPreference();
                } else {
                  savePreference({
                    slug: country.slug,
                    paperSize,
                    language,
                    dateFormat,
                    remember: true,
                  });
                }
              }}
              className={`self-start sm:self-center inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border transition-all whitespace-nowrap shrink-0 ${
                isRemembered
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-900/30 dark:border-emerald-700 dark:text-emerald-300'
                  : 'bg-white dark:bg-[#191638] border-violet-200 dark:border-violet-800 text-[#1E1B4B] dark:text-white hover:border-[#6D28D9]'
              }`}
            >
              {isRemembered ? <Check className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
              <span>{isRemembered ? 'Remembered Country' : 'Remember This Country'}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {/* Regional Preferences & Formatting Notes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 shadow-soft-purple space-y-4">
            <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white">
              Regional Format Defaults
            </h2>
            <p className="text-xs text-[#64748B] dark:text-violet-200/80">
              Preview recommended standards for {country.name}. No automatic redirects are forced.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold text-[#64748B]">Paper Size</span>
                <div className="flex gap-1.5">
                  {(['A4', 'US Letter'] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPaperSize(p)}
                      className={`px-3 py-1 rounded-full text-xs font-bold border transition ${
                        paperSize === p
                          ? 'bg-[#6D28D9] border-[#6D28D9] text-white'
                          : 'bg-[#F8F7FF] dark:bg-[#0F0D24] border-violet-200 dark:border-violet-800 text-[#1E1B4B] dark:text-violet-200'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 pt-2 border-t border-violet-100 dark:border-violet-800/60">
                <span className="font-semibold text-[#64748B]">Date Format</span>
                <select
                  value={dateFormat}
                  onChange={(e) => setDateFormat(e.target.value)}
                  className="rounded-lg border border-violet-200 dark:border-violet-800 bg-[#F8F7FF] dark:bg-[#0F0D24] px-2.5 py-1 text-xs font-bold text-[#1E1B4B] dark:text-white"
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  <option value="DD.MM.YYYY">DD.MM.YYYY</option>
                  <option value="YYYY/MM/DD">YYYY/MM/DD</option>
                </select>
              </div>
              <div className="flex items-center justify-between gap-3 pt-2 border-t border-violet-100 dark:border-violet-800/60">
                <span className="font-semibold text-[#64748B]">Language Preference</span>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="rounded-lg border border-violet-200 dark:border-violet-800 bg-[#F8F7FF] dark:bg-[#0F0D24] px-2.5 py-1 text-xs font-bold text-[#1E1B4B] dark:text-white"
                >
                  {country.supportedLanguages.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 shadow-soft-purple space-y-4">
            <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white">
              Common Formatting Notes for {country.name}
            </h2>
            <ul className="space-y-3">
              {country.formattingNotes.map((note) => (
                <li key={note} className="flex items-start gap-3 text-sm text-[#1E1B4B] dark:text-violet-100">
                  <span className="w-5 h-5 rounded-full bg-[#EDE9FE] dark:bg-[#6D28D9]/35 text-[#6D28D9] dark:text-[#C4B5FD] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className="leading-relaxed">{note}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Recommended Tools */}
        <section className="space-y-5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
            Recommended Tools for {country.name}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 justify-items-center pt-2">
            {recommendedTools.map((tool, idx) => (
              <ToolCard key={tool.slug} tool={tool} showCategory index={idx} />
            ))}
          </div>
        </section>

        {/* Other Countries */}
        <section className="space-y-4">
          <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white">
            Explore Other Countries
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {COUNTRIES.filter((c) => c.slug !== country.slug).map((c) => (
              <Link
                key={c.slug}
                to={`/country/${c.slug}/`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/70 text-xs font-bold text-[#1E1B4B] dark:text-violet-100 hover:border-[#6D28D9] transition-colors"
              >
                <CountryFlag code={c.code} className="w-5 h-3.5 rounded-[2px]" />
                <span>{c.shortName}</span>
              </Link>
            ))}
          </div>
        </section>

        <div className="flex justify-center">
          <AdsterraBanner300x250 placementId={`country-${country.slug}-bottom`} />
        </div>
      </div>
    </div>
  );
}

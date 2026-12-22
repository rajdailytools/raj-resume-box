import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import { CountryFlag } from '../components/CountryFlag';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { useSeo } from '../hooks/useSeo';

export function CountriesPage() {
  const { preference } = useCountryPreference();

  useSeo({
    title: 'Resume & CV Tools by Country (10 Regions) | RajResumeBox',
    description:
      'Explore paper sizes, date formats, formatting tips, and recommended resume tools for India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and Japan.',
    canonicalPath: '/countries',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Countries', path: '/countries' },
    ],
  });

  return (
    <div className="pb-16">
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
            Resume &amp; CV Tools by Country
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-violet-200/85 max-w-2xl">
            Every region favors slightly different paper sizes, date orders, and document titles. Select your country to see tailored formatting guidance and recommended tools.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COUNTRIES.map((country) => {
            const isPreferred = preference?.slug === country.slug && preference.remember;
            return (
              <Link
                key={country.slug}
                to={`/country/${country.slug}/`}
                className="group rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 shadow-soft-purple hover:-translate-y-1 hover:border-[#A78BFA] transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <CountryFlag code={country.code} className="w-12 h-8 rounded-md shadow-sm" />
                    {isPreferred && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                        <Check className="w-3 h-3" /> Remembered
                      </span>
                    )}
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] transition-colors">
                      {country.name}
                    </h2>
                    <p className="mt-1 text-sm text-[#64748B] dark:text-violet-200/80 leading-relaxed">
                      {country.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-[#1E1B4B] dark:text-violet-200">
                    <span className="px-2.5 py-1 rounded-full bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800">
                      Paper: {country.defaultPaper}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800">
                      Date: {country.defaultDateFormat}
                    </span>
                  </div>
                </div>
                <div className="pt-3 border-t border-violet-100 dark:border-violet-800/60 flex items-center justify-between text-xs font-bold text-[#6D28D9] dark:text-[#A78BFA]">
                  <span>View {country.shortName} Guide</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

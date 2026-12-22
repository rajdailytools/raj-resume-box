import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { getToolsByCategory, TOOLS } from '../data/tools';
import { ToolIcon } from '../components/ToolIcon';
import { useSeo } from '../hooks/useSeo';

export function CategoriesPage() {
  const [query, setQuery] = useState('');

  useSeo({
    title: 'All 15 Resume & Career Tool Categories | RajResumeBox',
    description:
      'Browse all 15 resume, CV, template, cover letter, ATS optimization, interview prep, career planning, and PDF tool categories on RajResumeBox.',
    canonicalPath: '/categories',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Categories', path: '/categories' },
    ],
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATEGORIES;
    return CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) ||
        cat.shortName.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="pb-16">
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
            All {CATEGORIES.length} Tool Categories
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-violet-200/85 max-w-2xl">
            Explore {TOOLS.length} browser-local resume, CV, cover letter, ATS, interview, and career planning tools grouped cleanly by workflow.
          </p>

          <div className="mt-6 max-w-xl flex items-center gap-3 px-4 h-12 rounded-full bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 shadow-soft-purple">
            <Search className="w-4.5 h-4.5 text-[#6D28D9] dark:text-[#A78BFA] shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter categories (e.g., ATS, Cover Letter, PDF)..."
              aria-label="Filter categories"
              className="w-full bg-transparent text-sm text-[#1E1B4B] dark:text-white placeholder:text-[#64748B] focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800 p-10 text-center">
            <p className="text-base font-bold text-[#1E1B4B] dark:text-white">
              No categories matched &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 px-5 py-2 rounded-full text-sm font-bold text-white bg-[#6D28D9]"
            >
              Show All {CATEGORIES.length} Categories
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((category) => {
              const count = getToolsByCategory(category.slug).length;
              return (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  className="group rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 shadow-soft-purple hover:-translate-y-1 hover:border-[#A78BFA] transition-all flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`relative w-14 h-14 rounded-full bg-gradient-to-br ${category.gradient} text-white flex items-center justify-center shrink-0 border-4 border-white dark:border-white/20 circle-3d-ring transition-transform group-hover:scale-105`}
                    >
                      <ToolIcon name={category.icon} className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] transition-colors">
                        {category.name}
                      </h2>
                      <p className="text-xs font-bold text-[#F97316] mt-0.5 tabular-nums">
                        {count} {count === 1 ? 'Tool' : 'Tools'} Available
                      </p>
                      <p className="mt-2 text-sm text-[#64748B] dark:text-violet-200/80 leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-violet-100 dark:border-violet-800/60 flex items-center justify-between text-xs font-bold text-[#6D28D9] dark:text-[#A78BFA]">
                    <span>Browse Category</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

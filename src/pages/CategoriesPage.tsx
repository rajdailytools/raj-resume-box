import { useMemo, useState } from 'react';
import { Layers, Search, X } from 'lucide-react';
import { CATEGORIES, searchCategories } from '../data/categories';
import { TOOLS } from '../data/tools';
import { CircularCategoryItem } from '../components/CircularCategoryItem';
import { useSeo } from '../hooks/useSeo';

export function CategoriesPage() {
  const [query, setQuery] = useState('');

  useSeo({
    title: 'Explore All 15 Categories — Resume & Career Tools | RajResumeBox',
    description:
      'Browse all 15 resume, CV, template, cover letter, ATS optimization, interview prep, career planning, and PDF tool categories on RajResumeBox.',
    canonicalPath: '/categories',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Categories', path: '/categories' },
    ],
  });

  const filtered = useMemo(() => searchCategories(query), [query]);

  return (
    <div className="pb-24 lg:pb-16 animate-page-enter">
      {/* Header Section */}
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-[#191638] border border-violet-200/80 dark:border-violet-800 shadow-sm text-xs font-extrabold text-[#6D28D9] dark:text-[#C4B5FD] mb-4">
            <Layers className="w-3.5 h-3.5 text-[#F97316]" />
            <span>{TOOLS.length} Browser-Local Career Tools</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
            Explore All 15 Categories
          </h1>

          <p className="mt-2.5 text-sm sm:text-base text-[#64748B] dark:text-violet-200/85 max-w-2xl mx-auto leading-relaxed">
            Tap any circular 3D category badge to explore focused resume builders, CV makers, cover letter tools, ATS checkers, and interview preparation utilities.
          </p>

          {/* Category Search Bar */}
          <div className="mt-6 max-w-xl mx-auto">
            <div className="flex items-center gap-3 px-4 h-12 sm:h-13 rounded-full bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 shadow-soft-purple focus-within:border-[#6D28D9] transition-colors">
              <Search className="w-5 h-5 text-[#6D28D9] dark:text-[#A78BFA] shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search categories by name, topic, or keyword..."
                aria-label="Search categories"
                className="w-full bg-transparent text-sm sm:text-base text-[#1E1B4B] dark:text-white placeholder:text-[#64748B] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear category search"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#EDE9FE] dark:bg-white/10 text-[#6D28D9] dark:text-[#C4B5FD] hover:brightness-95 transition shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="mt-3 flex items-center justify-center gap-3 text-xs font-bold text-[#64748B] dark:text-violet-300/80 tabular-nums">
              <span>
                Showing {filtered.length} of {CATEGORIES.length} categories
              </span>
              {query.trim() && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-[#F97316] hover:underline"
                >
                  Clear filter
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pure Circular 3D Category Icon Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-10 sm:p-12 text-center shadow-soft-purple max-w-lg mx-auto">
            <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white">
              No categories matched &ldquo;{query}&rdquo;
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B] dark:text-violet-200/80">
              Try searching for resume, CV, cover letter, ATS, skills, interview, LinkedIn, or PDF.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-5 px-6 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] shadow-purple-cta hover:brightness-105 transition"
            >
              Show All {CATEGORIES.length} Categories
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 justify-items-center">
            {filtered.map((category, index) => (
              <CircularCategoryItem
                key={category.slug}
                category={category}
                index={index}
                size="lg"
                showDescription
                showCount
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

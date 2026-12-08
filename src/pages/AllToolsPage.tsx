import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { searchTools, TOOLS } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { useSeo } from '../hooks/useSeo';

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'all';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useSeo({
    title: 'All 18 Free Resume, CV & Career Tools | RajResumeBox',
    description:
      'Browse all 18 free online resume builders, CV makers, cover letter writers, ATS checkers, and interview tools on RajResumeBox.',
    canonicalPath: '/tools',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'All Tools', path: '/tools' },
    ],
  });

  const filteredTools = useMemo(() => {
    const matched = searchTools(query);
    if (selectedCategory === 'all') return matched;
    return matched.filter((tool) => tool.categorySlug === selectedCategory);
  }, [query, selectedCategory]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) next.set('q', value);
    else next.delete('q');
    setSearchParams(next, { replace: true });
  };

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    const next = new URLSearchParams(searchParams);
    if (slug !== 'all') next.set('category', slug);
    else next.delete('category');
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('all');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="pb-16">
      <section className="bg-white dark:bg-[#0E1729] border-b border-slate-200/90 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
            <Link to="/" className="hover:text-[#6D4AFF] dark:hover:text-[#A78BFA]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#172033] dark:text-[#F8FAFC] font-semibold">All Tools</span>
          </nav>

          <div className="mt-4 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
              All {TOOLS.length} Career &amp; Resume Tools
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
              Search by tool name, job-search task, or category. Every utility runs locally in your
              browser with instant editing and clean export options.
            </p>
          </div>

          {/* Search Input & Category Filter Tabs */}
          <div className="mt-6 space-y-4">
            <div className="relative max-w-xl">
              <Search className="w-4 h-4 text-[#6D4AFF] dark:text-[#A78BFA] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Filter tools by name or keyword (e.g. ATS, fresher, LinkedIn)..."
                aria-label="Filter tools"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#151F33] pl-10 pr-10 py-3 text-sm text-[#172033] dark:text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#6D4AFF] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleQueryChange('')}
                  aria-label="Clear filter"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#172033] dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === 'all'
                    ? 'bg-[#172554] dark:bg-[#6D4AFF] text-white'
                    : 'bg-slate-100 dark:bg-[#151F33] text-[#64748B] dark:text-slate-300 hover:text-[#172033] dark:hover:text-white'
                }`}
              >
                All Categories ({TOOLS.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    selectedCategory === cat.slug
                      ? 'bg-[#172554] dark:bg-[#6D4AFF] text-white'
                      : 'bg-slate-100 dark:bg-[#151F33] text-[#64748B] dark:text-slate-300 hover:text-[#172033] dark:hover:text-white'
                  }`}
                >
                  {cat.navLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="mb-5 flex items-center justify-between text-xs text-[#64748B]">
          <span className="tabular-nums">
            Showing {filteredTools.length} of {TOOLS.length} tools
          </span>
          {(query || selectedCategory !== 'all') && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {filteredTools.length === 0 ? (
          <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200 dark:border-slate-800 p-12 text-center">
            <h2 className="text-lg font-bold text-[#172033] dark:text-[#F8FAFC]">
              No matching career tools found
            </h2>
            <p className="mt-2 text-sm text-[#64748B] max-w-md mx-auto">
              We could not find a tool matching &ldquo;{query}&rdquo; in the selected category. Try
              clearing filters or searching for resume, CV, cover letter, or ATS.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95"
            >
              Show All 18 Tools
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} showCategory />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

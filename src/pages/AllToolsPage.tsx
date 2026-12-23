import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { getToolsByCategory, searchTools, TOOLS, type ToolType } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraBanner300x250';
import { useSeo } from '../hooks/useSeo';

type SortOption = 'popular' | 'name-asc' | 'name-desc' | 'newest';

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'all';
  const initialSort = (searchParams.get('sort') as SortOption) || 'popular';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedType, setSelectedType] = useState<'all' | ToolType>('all');
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useSeo({
    title: `All ${TOOLS.length} Free Resume, CV & Career Tools | RajResumeBox`,
    description:
      `Search and filter all ${TOOLS.length} free browser-local resume builders, CV makers, cover letter generators, template customizers, ATS checkers, and interview tools on RajResumeBox.`,
    canonicalPath: '/tools',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'All Tools', path: '/tools' },
    ],
  });

  const results = useMemo(() => {
    let list = searchTools(query);
    if (selectedCategory !== 'all') {
      list = list.filter((t) => t.categorySlug === selectedCategory);
    }
    if (selectedType !== 'all') {
      list = list.filter((t) => t.toolType === selectedType);
    }
    const sorted = [...list];
    if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === 'newest') {
      sorted.sort((a, b) => Number(Boolean(b.recentlyAdded)) - Number(Boolean(a.recentlyAdded)));
    } else {
      sorted.sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)));
    }
    return sorted;
  }, [query, selectedCategory, selectedType, sortBy]);

  const handleReset = () => {
    setQuery('');
    setSelectedCategory('all');
    setSelectedType('all');
    setSortBy('popular');
    setSearchParams({});
  };

  const hasActiveFilters =
    query.trim() !== '' || selectedCategory !== 'all' || selectedType !== 'all' || sortBy !== 'popular';

  return (
    <div className="pb-16">
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
              All {TOOLS.length} Career &amp; Resume Tools
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-violet-200/85 max-w-2xl">
              Instant search, category filtering, tool-type filters, and smart sorting across all {CATEGORIES.length} categories.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex-1 flex items-center gap-3 px-4 h-12 rounded-full bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 shadow-soft-purple">
              <Search className="w-4.5 h-4.5 text-[#6D28D9] dark:text-[#A78BFA] shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools, keywords, categories, or countries..."
                aria-label="Search all tools"
                className="w-full bg-transparent text-sm text-[#1E1B4B] dark:text-white placeholder:text-[#64748B] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="text-[#64748B] hover:text-[#6D28D9]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setFiltersOpen((p) => !p)}
              aria-expanded={filtersOpen}
              className="inline-flex items-center justify-center gap-2 px-5 h-12 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white text-xs sm:text-sm font-bold shadow-purple-cta hover:brightness-105 transition shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>

          {filtersOpen && (
            <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800/70 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 shadow-soft-purple">
              <div>
                <label htmlFor="flt-cat" className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1.5">
                  Category
                </label>
                <select
                  id="flt-cat"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full rounded-xl border border-violet-200 dark:border-violet-800 bg-[#F8F7FF] dark:bg-[#0F0D24] px-3 py-2 text-sm text-[#1E1B4B] dark:text-white"
                >
                  <option value="all">All 15 Categories ({TOOLS.length})</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name} ({getToolsByCategory(cat.slug).length})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="flt-type" className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1.5">
                  Tool Type
                </label>
                <select
                  id="flt-type"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value as 'all' | ToolType)}
                  className="w-full rounded-xl border border-violet-200 dark:border-violet-800 bg-[#F8F7FF] dark:bg-[#0F0D24] px-3 py-2 text-sm text-[#1E1B4B] dark:text-white"
                >
                  <option value="all">All Types</option>
                  <option value="builder">Builder</option>
                  <option value="generator">Generator</option>
                  <option value="checker">Checker / Analyzer</option>
                  <option value="formatter">Formatter / Template</option>
                  <option value="planner">Planner / Prep</option>
                </select>
              </div>
              <div>
                <label htmlFor="flt-sort" className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1.5">
                  Sort By
                </label>
                <select
                  id="flt-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full rounded-xl border border-violet-200 dark:border-violet-800 bg-[#F8F7FF] dark:bg-[#0F0D24] px-3 py-2 text-sm text-[#1E1B4B] dark:text-white"
                >
                  <option value="popular">Most Popular</option>
                  <option value="newest">Recently Added</option>
                  <option value="name-asc">Name (A–Z)</option>
                  <option value="name-desc">Name (Z–A)</option>
                </select>
              </div>
            </div>
          )}

          {/* Category Quick Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap shrink-0 transition ${
                selectedCategory === 'all'
                  ? 'bg-[#6D28D9] border-[#6D28D9] text-white shadow-purple-cta'
                  : 'bg-white dark:bg-[#191638] border-violet-100 dark:border-violet-800 text-[#1E1B4B] dark:text-violet-100 hover:border-[#A78BFA]'
              }`}
            >
              All ({TOOLS.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap shrink-0 transition ${
                  selectedCategory === cat.slug
                    ? 'bg-[#6D28D9] border-[#6D28D9] text-white shadow-purple-cta'
                    : 'bg-white dark:bg-[#191638] border-violet-100 dark:border-violet-800 text-[#1E1B4B] dark:text-violet-100 hover:border-[#A78BFA]'
                }`}
              >
                {cat.shortName} ({getToolsByCategory(cat.slug).length})
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <p className="font-bold text-[#64748B] dark:text-violet-300/80 tabular-nums">
            Showing {results.length} of {TOOLS.length} tools
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="font-bold text-[#F97316] hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <div className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-12 text-center shadow-soft-purple">
            <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
              No matching tools found
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Try clearing your search or switching category/tool-type filters.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 px-6 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#7C3AED] to-[#6D28D9]"
            >
              Show All {TOOLS.length} Tools
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 justify-items-center pt-2">
            {results.map((tool, idx) => (
              <ToolCard key={tool.slug} tool={tool} showCategory index={idx} />
            ))}
          </div>
        )}

        <div className="flex justify-center pt-4">
          <AdsterraBanner300x250 placementId="all-tools-bottom" />
        </div>
      </div>
    </div>
  );
}

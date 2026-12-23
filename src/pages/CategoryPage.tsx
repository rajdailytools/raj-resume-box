import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Search, X } from 'lucide-react';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { CircularCategoryItem } from '../components/CircularCategoryItem';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraBanner300x250';
import { useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';
import { ResumeBuilderCategoryPage } from './ResumeBuilderCategoryPage';

export function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const [query, setQuery] = useState('');
  const category = categorySlug ? getCategoryBySlug(categorySlug) : undefined;
  const tools = useMemo(
    () => (category ? getToolsByCategory(category.slug) : []),
    [category]
  );

  useEffect(() => {
    setQuery('');
  }, [categorySlug]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tools;
    const terms = q.split(/\s+/).filter(Boolean);
    return tools.filter((t) => {
      const haystack = [t.name, t.shortDescription, t.toolType, ...t.keywords]
        .join(' ')
        .toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }, [tools, query]);

  const relatedCategories = useMemo(
    () => CATEGORIES.filter((c) => c.slug !== category?.slug).slice(0, 5),
    [category?.slug]
  );

  useSeo({
    title: category?.seoTitle || 'Category Not Found | RajResumeBox',
    description: category?.seoDescription || 'Browse resume and career tool categories on RajResumeBox.',
    canonicalPath: category ? `/category/${category.slug}` : '/categories',
    breadcrumbs: category
      ? [
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
          { name: category.name, path: `/category/${category.slug}` },
        ]
      : undefined,
  });

  if (!category) {
    return <NotFoundPage />;
  }

  if (category.slug === 'resume-builder-tools') {
    return <ResumeBuilderCategoryPage />;
  }

  return (
    <div key={category.slug} className="pb-24 lg:pb-16 animate-page-enter">
      {/* Category Hero with Prominent Circular 3D Badge */}
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 text-xs font-medium text-[#64748B] dark:text-violet-300/80 mb-6"
          >
            <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/categories" className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA]">
              Categories
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-bold text-[#1E1B4B] dark:text-white">{category.name}</span>
          </nav>

          <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-6">
            <div className="relative flex items-center justify-center shrink-0 animate-float-badge">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-tr from-[#6D28D9]/32 via-[#A78BFA]/28 to-[#F97316]/34 blur-md animate-glow-ring"
              />
              <div
                className={`relative w-[108px] h-[108px] sm:w-[124px] sm:h-[124px] shrink-0 aspect-square rounded-full bg-gradient-to-br ${category.gradient} circle-3d-badge flex items-center justify-center`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 inset-x-5 h-[36%] rounded-full bg-gradient-to-b from-white/45 via-white/15 to-transparent"
                />
                <span className="relative w-14 h-14 aspect-square rounded-full bg-white/95 shadow-md flex items-center justify-center">
                  <ToolIcon name={category.icon} className="w-7 h-7 text-[#1E1B4B]" />
                </span>
              </div>
            </div>

            <div className="space-y-1.5 flex-1">
              <p className="text-xs font-extrabold text-[#F97316] uppercase tracking-wider tabular-nums">
                {tools.length} {tools.length === 1 ? 'Tool' : 'Tools'} Available
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
                {category.name}
              </h1>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-violet-200/85 max-w-3xl leading-relaxed">
                {category.longDescription}
              </p>
            </div>
          </div>

          {/* Search Tools Inside This Category */}
          <div className="mt-7 max-w-lg mx-auto sm:mx-0">
            <div className="flex items-center gap-3 px-4 h-12 rounded-full bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 shadow-soft-purple focus-within:border-[#6D28D9] transition-colors">
              <Search className="w-4.5 h-4.5 text-[#6D28D9] dark:text-[#A78BFA] shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search tools inside ${category.shortName}...`}
                aria-label={`Search tools inside ${category.name}`}
                className="w-full bg-transparent text-sm text-[#1E1B4B] dark:text-white placeholder:text-[#64748B] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear tool search"
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#EDE9FE] dark:bg-white/10 text-[#6D28D9] dark:text-[#C4B5FD] shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <p className="mt-2.5 text-xs font-bold text-[#64748B] dark:text-violet-300/80 text-center sm:text-left tabular-nums">
              Showing {filteredTools.length} of {tools.length} {tools.length === 1 ? 'tool' : 'tools'}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-14">
        {/* Circular 3D Tools Grid */}
        {filteredTools.length === 0 ? (
          <div className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-10 text-center shadow-soft-purple max-w-md mx-auto">
            <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white">
              No tools matched &ldquo;{query}&rdquo;
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Try another keyword or clear your search to see all tools in {category.shortName}.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 px-5 py-2 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#7C3AED] to-[#6D28D9]"
            >
              Show All {tools.length} Tools
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 justify-items-center">
            {filteredTools.map((tool, index) => (
              <ToolCard key={tool.slug} tool={tool} index={index} />
            ))}
          </div>
        )}

        {/* Related Categories — Circular 3D Badges */}
        <section className="pt-4">
          <div className="flex items-center justify-between gap-3 mb-7">
            <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
              Explore Related Categories
            </h2>
            <Link
              to="/categories"
              className="px-4 py-1.5 rounded-full text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD] bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 hover:border-[#6D28D9] whitespace-nowrap"
            >
              View All 15 &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-8 justify-items-center">
            {relatedCategories.map((cat, index) => (
              <CircularCategoryItem
                key={cat.slug}
                category={cat}
                index={index}
                size="sm"
                showDescription={false}
                showCount
              />
            ))}
          </div>
        </section>

        <div className="flex justify-center pt-2">
          <AdsterraBanner300x250 placementId={`category-${category.slug}-bottom`} />
        </div>
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Search } from 'lucide-react';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraBanner300x250';
import { useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const [query, setQuery] = useState('');
  const category = categorySlug ? getCategoryBySlug(categorySlug) : undefined;
  const tools = useMemo(
    () => (category ? getToolsByCategory(category.slug) : []),
    [category]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tools;
    return tools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [tools, query]);

  const relatedCategories = useMemo(
    () => CATEGORIES.filter((c) => c.slug !== category?.slug).slice(0, 6),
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
            <Link to="/categories" className="hover:text-[#6D28D9]">Categories</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-bold text-[#1E1B4B] dark:text-white">{category.name}</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div
              className={`relative w-16 h-16 rounded-full bg-gradient-to-br ${category.gradient} text-white flex items-center justify-center shrink-0 border-4 border-white dark:border-white/20 circle-3d-ring`}
            >
              <ToolIcon name={category.icon} className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-[#F97316] uppercase tracking-wider tabular-nums">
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

          {tools.length > 1 && (
            <div className="mt-6 max-w-md flex items-center gap-3 px-4 h-11 rounded-full bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 shadow-sm">
              <Search className="w-4 h-4 text-[#6D28D9] dark:text-[#A78BFA] shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search within ${category.shortName}...`}
                className="w-full bg-transparent text-sm text-[#1E1B4B] dark:text-white placeholder:text-[#64748B] focus:outline-none"
              />
            </div>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>

        <section>
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
              Related Categories
            </h2>
            <Link to="/categories" className="text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline">
              View All 15
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {relatedCategories.map((cat) => {
              const count = getToolsByCategory(cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className="flex flex-col items-center text-center p-4 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 hover:border-[#A78BFA] transition-all"
                >
                  <span
                    className={`w-11 h-11 rounded-full bg-gradient-to-br ${cat.gradient} text-white flex items-center justify-center shadow-sm`}
                  >
                    <ToolIcon name={cat.icon} className="w-5 h-5" />
                  </span>
                  <span className="mt-2 text-xs font-bold text-[#1E1B4B] dark:text-white line-clamp-1">
                    {cat.shortName}
                  </span>
                  <span className="text-[11px] text-[#64748B] tabular-nums">
                    {count} {count === 1 ? 'Tool' : 'Tools'}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="flex justify-center">
          <AdsterraBanner300x250 placementId={`category-${category.slug}-bottom`} />
        </div>
      </div>
    </div>
  );
}

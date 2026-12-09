import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraBanner300x250';
import { useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category = categorySlug ? getCategoryBySlug(categorySlug) : undefined;
  const tools = category ? getToolsByCategory(category.slug) : [];

  useSeo({
    title: category ? category.seoTitle : 'Category Not Found | RajResumeBox',
    description: category
      ? category.seoDescription
      : 'Browse free online resume, CV, and career tools on RajResumeBox.',
    canonicalPath: category ? `/category/${category.slug}` : '/tools',
    breadcrumbs: category
      ? [
          { name: 'Home', path: '/' },
          { name: 'All Tools', path: '/tools' },
          { name: category.name, path: `/category/${category.slug}` },
        ]
      : undefined,
  });

  if (!category) {
    return <NotFoundPage />;
  }

  const otherCategories = CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <div className="pb-16">
      <section className="bg-white dark:bg-[#0E1729] border-b border-slate-200/90 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B]">
            <Link to="/" className="hover:text-[#6D4AFF] dark:hover:text-[#A78BFA]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/tools" className="hover:text-[#6D4AFF] dark:hover:text-[#A78BFA]">
              All Tools
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#172033] dark:text-[#F8FAFC] font-semibold">
              {category.name}
            </span>
          </nav>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#172554] dark:bg-[#6D4AFF] text-white flex items-center justify-center shrink-0">
              <ToolIcon name={category.icon} className="w-6 h-6" />
            </div>
            <div className="max-w-3xl">
              <p className="text-xs font-mono tabular-nums text-[#6D4AFF] dark:text-[#A78BFA] font-semibold">
                {tools.length} Specialized Tools
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
                {category.name}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
                {category.longDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>

        <div className="mt-12 no-print">
          <AdsterraBanner300x250 placementId={`category-${category.slug}-content`} />
        </div>

        <div className="mt-12 pt-10 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-lg font-bold text-[#172033] dark:text-[#F8FAFC] mb-4">
            Explore Other Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {otherCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-4 hover:border-[#6D4AFF] dark:hover:border-[#A78BFA] transition-colors"
              >
                <p className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                  {cat.navLabel}
                </p>
                <p className="mt-1 text-xs text-[#64748B] line-clamp-2">{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, ChevronRight, Heart, ShieldCheck } from 'lucide-react';
import type { ToolMeta } from '../data/tools';
import { getRelatedTools, getToolsByCategory, TOOLS } from '../data/tools';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { useFavorites } from '../hooks/useFavorites';
import { useSeo } from '../hooks/useSeo';
import { ToolCard } from './ToolCard';
import { ToolIcon } from './ToolIcon';
import { AdsterraBanner300x250 } from './ads/AdsterraBanner300x250';
import { AdsterraBanner320x50 } from './ads/AdsterraBanner320x50';

interface ToolPageShellProps {
  tool: ToolMeta;
  children: ReactNode;
}

export function ToolPageShell({ tool, children }: ToolPageShellProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const category = getCategoryBySlug(tool.categorySlug);
  const relatedTools = useMemo(() => getRelatedTools(tool.relatedSlugs), [tool.relatedSlugs]);
  const relatedCategories = useMemo(
    () => CATEGORIES.filter((c) => c.slug !== tool.categorySlug).slice(0, 6),
    [tool.categorySlug]
  );
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(tool.slug);

  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      ...(category ? [{ name: category.name, path: `/category/${category.slug}` }] : []),
      { name: tool.name, path: `/tools/${tool.slug}` },
    ],
    [category, tool.name, tool.slug]
  );

  useSeo({
    title: tool.seoTitle,
    description: tool.seoDescription,
    canonicalPath: `/tools/${tool.slug}`,
    breadcrumbs,
    toolSchema: {
      name: tool.name,
      description: tool.seoDescription,
      category: category?.name || 'Career Tools',
    },
    faqs: tool.faqs,
  });

  return (
    <div className="pb-16">
      {/* Top Breadcrumb + Tool Header */}
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-violet-300/80"
          >
            <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <Link to="/tools" className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors">
              All Tools
            </Link>
            {category && (
              <>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                <Link
                  to={`/category/${category.slug}`}
                  className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors"
                >
                  {category.name}
                </Link>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[#1E1B4B] dark:text-white font-bold">{tool.name}</span>
          </nav>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div
                className={`relative w-14 h-14 rounded-full bg-gradient-to-br ${
                  category?.gradient || 'from-[#6D28D9] to-[#A78BFA]'
                } text-white flex items-center justify-center shrink-0 border-4 border-white dark:border-white/20 circle-3d-ring`}
              >
                <ToolIcon name={tool.icon} className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-violet-300/80 font-medium">
                  <span>{category?.name || 'Career Tool'}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="capitalize">{tool.toolType}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>Browser-Local</span>
                </div>
                <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
                  {tool.name}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-violet-200/85 max-w-3xl leading-relaxed">
                  {tool.shortDescription}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleFavorite(tool.slug)}
              className={`self-start sm:self-center inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition-all whitespace-nowrap shrink-0 ${
                saved
                  ? 'bg-[#FFF7ED] border-[#FDBA74] text-[#EA580C] dark:bg-[#F97316]/20 dark:border-[#F97316]/50'
                  : 'bg-white dark:bg-[#191638] border-violet-200 dark:border-violet-800 text-[#1E1B4B] dark:text-white hover:border-[#F97316] hover:text-[#EA580C]'
              }`}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
              <span>{saved ? 'Saved' : 'Save Tool'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Tool Workspace (No ads inside or overlapping tool UI) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {children}
      </section>

      {/* Structured Tool Guide, Example, Benefits, FAQs, Related Tools, Related Categories, Privacy Notice */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 space-y-12 no-print">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple">
            <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
              How to Use the {tool.name}
            </h2>
            <p className="mt-2 text-sm text-[#64748B] dark:text-violet-200/80">
              Follow these steps to create a clean, ready-to-share career document in minutes.
            </p>
            <ol className="mt-6 space-y-4">
              {tool.howToUse.map((step, index) => (
                <li key={step} className="flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#EDE9FE] dark:bg-[#6D28D9]/30 text-[#6D28D9] dark:text-[#C4B5FD] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    0{index + 1}
                  </span>
                  <span className="text-sm text-[#1E1B4B] dark:text-violet-100 leading-relaxed">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple">
            <p className="text-xs font-bold text-[#F97316] uppercase tracking-wider">
              Practical Example
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-[#1E1B4B] dark:text-white">
              {tool.example.title}
            </h2>
            <p className="mt-2 text-sm text-[#64748B] dark:text-violet-200/80">
              {tool.example.scenario}
            </p>
            <div className="mt-5 rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 p-4">
              <pre className="text-xs sm:text-sm font-sans whitespace-pre-wrap leading-relaxed text-[#1E1B4B] dark:text-violet-100">
                {tool.example.snippet}
              </pre>
            </div>
          </section>
        </div>

        {/* Benefits + Adsterra strictly below tool workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple">
            <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
              Key Benefits &amp; Features
            </h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {tool.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24]/70 border border-violet-100/90 dark:border-violet-800/60"
                >
                  <span className="w-5 h-5 rounded-full bg-[#EDE9FE] dark:bg-[#6D28D9]/35 text-[#6D28D9] dark:text-[#C4B5FD] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <p className="text-sm text-[#1E1B4B] dark:text-violet-100 leading-relaxed">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="lg:col-span-4 flex flex-col items-center justify-center lg:pt-2">
            <AdsterraBanner300x250 placementId={`tool-${tool.slug}-sidebar`} />
            <AdsterraBanner320x50 placementId={`tool-${tool.slug}-mobile`} className="mt-6" />
          </div>
        </div>

        {/* FAQs */}
        <section className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple">
          <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="mt-5 divide-y divide-violet-100 dark:divide-violet-800/60">
            {tool.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-4 first:pt-1 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left py-1"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#1E1B4B] dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#6D28D9] dark:text-[#A78BFA]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm text-[#64748B] dark:text-violet-200/80 leading-relaxed pr-6">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <section>
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
                Related Career Tools
              </h2>
              <Link
                to="/tools"
                className="text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline whitespace-nowrap"
              >
                Explore all {TOOLS.length} tools
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedTools.map((rel) => (
                <ToolCard key={rel.slug} tool={rel} showCategory />
              ))}
            </div>
          </section>
        )}

        {/* Related Categories */}
        <section>
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white">
              Browse Related Categories
            </h2>
            <Link
              to="/categories"
              className="text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline whitespace-nowrap"
            >
              All 15 categories
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {relatedCategories.map((cat) => {
              const count = getToolsByCategory(cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className="flex flex-col items-center text-center p-3.5 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 hover:border-[#A78BFA] transition-all"
                >
                  <span
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${cat.gradient} text-white flex items-center justify-center shadow-sm`}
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

        {/* Privacy Notice */}
        <section className="rounded-2xl bg-[#EDE9FE]/55 dark:bg-[#191638] border border-violet-200/80 dark:border-violet-800/60 p-6 flex flex-col sm:flex-row items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6D28D9] to-[#4C1D95] text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
              Privacy Notice — Local Browser Processing
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B] dark:text-violet-200/85 leading-relaxed">
              The {tool.name} processes your text, form fields, and uploaded files strictly inside
              your browser. RajResumeBox does not transmit, store, or sell your personal resume or
              career details on remote servers. Read our full{' '}
              <Link
                to="/privacy-policy"
                className="font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline"
              >
                Privacy Policy
              </Link>{' '}
              for details.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

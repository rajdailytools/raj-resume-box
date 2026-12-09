import { useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, ChevronRight, ShieldCheck } from 'lucide-react';
import type { ToolMeta } from '../data/tools';
import { getRelatedTools } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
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
      <section className="bg-white dark:bg-[#0E1729] border-b border-slate-200/90 dark:border-slate-800 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-slate-400">
            <Link to="/" className="hover:text-[#6D4AFF] dark:hover:text-[#A78BFA] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <Link to="/tools" className="hover:text-[#6D4AFF] dark:hover:text-[#A78BFA] transition-colors">
              All Tools
            </Link>
            {category && (
              <>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                <Link
                  to={`/category/${category.slug}`}
                  className="hover:text-[#6D4AFF] dark:hover:text-[#A78BFA] transition-colors"
                >
                  {category.name}
                </Link>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[#172033] dark:text-[#F8FAFC] font-semibold">{tool.name}</span>
          </nav>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#172554] dark:bg-[#6D4AFF] text-white flex items-center justify-center shrink-0">
              <ToolIcon name={tool.icon} className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-slate-400">
                <span>{category?.name || 'Career Tool'}</span>
                <span aria-hidden="true">&middot;</span>
                <span>Browser-Local Tool</span>
                <span aria-hidden="true">&middot;</span>
                <span>Free to Use</span>
              </div>
              <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172033] dark:text-[#F8FAFC]">
                {tool.name}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-3xl leading-relaxed">
                {tool.shortDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Tool Workspace */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {children}
      </section>

      {/* Structured Tool Guide, Example, Benefits, FAQs, Related Tools, Privacy Notice */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 space-y-12 no-print">
        {/* How to Use + Example */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section className="lg:col-span-7 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#172033] dark:text-[#F8FAFC]">
              How to Use the {tool.name}
            </h2>
            <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300">
              Follow these steps to create a clean, ready-to-share career document in minutes.
            </p>
            <ol className="mt-6 space-y-4">
              {tool.howToUse.map((step, index) => (
                <li key={step} className="flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-lg bg-[#172554]/8 dark:bg-[#6D4AFF]/20 text-[#172554] dark:text-[#A78BFA] font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    0{index + 1}
                  </span>
                  <span className="text-sm text-[#172033] dark:text-slate-200 leading-relaxed">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section className="lg:col-span-5 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8">
            <p className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA]">
              Practical Example
            </p>
            <h2 className="mt-1 text-xl font-bold text-[#172033] dark:text-[#F8FAFC]">
              {tool.example.title}
            </h2>
            <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300">
              {tool.example.scenario}
            </p>
            <div className="mt-5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 p-4">
              <pre className="text-xs sm:text-sm font-sans whitespace-pre-wrap leading-relaxed text-[#172033] dark:text-slate-200">
                {tool.example.snippet}
              </pre>
            </div>
          </section>
        </div>

        {/* Benefits and Features + Sidebar Advertisement (strictly below tool workspace) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section className="lg:col-span-8 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#172033] dark:text-[#F8FAFC]">
              Key Benefits &amp; Features
            </h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {tool.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 p-4 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220]/70 border border-slate-200/80 dark:border-slate-800"
                >
                  <span className="w-5 h-5 rounded-md bg-[#6D4AFF]/12 dark:bg-[#6D4AFF]/25 text-[#6D4AFF] dark:text-[#A78BFA] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <p className="text-sm text-[#172033] dark:text-slate-200 leading-relaxed">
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
        <section className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#172033] dark:text-[#F8FAFC]">
            Frequently Asked Questions
          </h2>
          <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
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
                    <span className="text-sm sm:text-base font-semibold text-[#172033] dark:text-[#F8FAFC]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#6D4AFF] dark:text-[#A78BFA]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed pr-6">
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
              <h2 className="text-xl font-bold text-[#172033] dark:text-[#F8FAFC]">
                Related Career Tools
              </h2>
              <Link
                to="/tools"
                className="text-sm font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline whitespace-nowrap"
              >
                Explore all 18 tools
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedTools.map((rel) => (
                <ToolCard key={rel.slug} tool={rel} showCategory />
              ))}
            </div>
          </section>
        )}

        {/* Privacy Notice */}
        <section className="rounded-xl bg-[#172554]/4 dark:bg-[#151F33] border border-slate-200 dark:border-slate-800 p-6 flex flex-col sm:flex-row items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#172554] dark:bg-[#6D4AFF]/25 text-white dark:text-[#A78BFA] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#172033] dark:text-[#F8FAFC]">
              Privacy Notice — Local Browser Processing
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
              The {tool.name} processes your text, form fields, and uploaded files strictly inside
              your browser. RajResumeBox does not transmit, store, or sell your personal resume or
              career details on remote servers. Read our full{' '}
              <Link
                to="/privacy-policy"
                className="font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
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

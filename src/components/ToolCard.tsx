import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ToolMeta } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolMeta;
  showCategory?: boolean;
}

export function ToolCard({ tool, showCategory = false }: ToolCardProps) {
  const category = showCategory ? getCategoryBySlug(tool.categorySlug) : undefined;

  return (
    <article className="group flex flex-col justify-between rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6D4AFF]/50 dark:hover:border-[#A78BFA]/50 hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="w-11 h-11 rounded-lg bg-[#172554]/6 dark:bg-[#6D4AFF]/15 text-[#172554] dark:text-[#A78BFA] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#6D4AFF] group-hover:text-white">
            <ToolIcon name={tool.icon} className="w-5 h-5" />
          </div>
          {category && (
            <span className="text-xs font-medium text-[#64748B] dark:text-slate-400 text-right">
              {category.navLabel}
            </span>
          )}
        </div>

        <h3 className="mt-4 text-base font-bold text-[#172033] dark:text-[#F8FAFC] group-hover:text-[#6D4AFF] dark:group-hover:text-[#A78BFA] transition-colors">
          <Link to={`/tools/${tool.slug}`} className="focus-visible:outline-none">
            {tool.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300/90 leading-relaxed">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
        <Link
          to={`/tools/${tool.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#172554] dark:text-[#A78BFA] group-hover:text-[#6D4AFF] dark:group-hover:text-white transition-colors whitespace-nowrap"
        >
          <span>Open Tool</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}

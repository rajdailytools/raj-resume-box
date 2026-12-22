import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import type { ToolMeta } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { useFavorites } from '../hooks/useFavorites';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolMeta;
  showCategory?: boolean;
}

export function ToolCard({ tool, showCategory = false }: ToolCardProps) {
  const category = getCategoryBySlug(tool.categorySlug);
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(tool.slug);
  const gradient = category?.gradient || 'from-[#6D28D9] via-[#7C3AED] to-[#A78BFA]';

  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 shadow-[0_6px_22px_-14px_rgba(109,40,217,0.22)] transition-all duration-200 hover:-translate-y-1 hover:border-[#A78BFA] dark:hover:border-[#A78BFA]/70 hover:shadow-[0_14px_30px_-14px_rgba(109,40,217,0.34)]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div
            className={`relative w-12 h-12 rounded-full bg-gradient-to-br ${gradient} text-white flex items-center justify-center shrink-0 border-2 border-white dark:border-white/20 shadow-[0_8px_18px_-6px_rgba(109,40,217,0.42)] transition-transform duration-200 group-hover:scale-105`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 inset-x-2 h-3.5 rounded-full bg-gradient-to-b from-white/40 to-transparent"
            />
            <ToolIcon name={tool.icon} className="w-5 h-5 relative" />
          </div>

          <div className="flex items-center gap-2">
            {showCategory && category && (
              <span className="text-[11px] font-semibold text-[#64748B] dark:text-violet-300/80 text-right max-w-[120px] truncate">
                {category.shortName}
              </span>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                toggleFavorite(tool.slug);
              }}
              aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
              title={saved ? 'Remove from Saved' : 'Save tool'}
              className={`inline-flex items-center justify-center w-8 h-8 rounded-full border transition-colors shrink-0 ${
                saved
                  ? 'bg-[#FFF7ED] border-[#FDBA74] text-[#F97316] dark:bg-[#F97316]/20 dark:border-[#F97316]/50'
                  : 'bg-[#F8F7FF] dark:bg-[#0F0D24] border-violet-100 dark:border-violet-800/70 text-[#64748B] hover:text-[#F97316] hover:border-[#FDBA74]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        <h3 className="mt-4 text-base font-extrabold text-[#1E1B4B] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] transition-colors">
          <Link to={`/tools/${tool.slug}`} className="focus-visible:outline-none">
            {tool.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm text-[#64748B] dark:text-violet-200/80 leading-relaxed line-clamp-3">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-violet-100/80 dark:border-violet-800/60 flex items-center justify-between gap-2">
        <Link
          to={`/tools/${tool.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA] group-hover:text-[#F97316] transition-colors whitespace-nowrap"
        >
          <span>Open Tool</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
        <span className="text-[11px] font-semibold capitalize text-[#64748B] dark:text-violet-300/70">
          {tool.toolType}
        </span>
      </div>
    </article>
  );
}

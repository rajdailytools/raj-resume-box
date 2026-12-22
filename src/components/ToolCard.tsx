import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import type { ToolMeta } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { useFavorites } from '../hooks/useFavorites';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolMeta;
  showCategory?: boolean;
  index?: number;
}

export function ToolCard({ tool, showCategory = false, index = 0 }: ToolCardProps) {
  const category = getCategoryBySlug(tool.categorySlug);
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(tool.slug);
  const gradient = category?.gradient || 'from-[#6D28D9] via-[#7C3AED] to-[#A78BFA]';
  const delaySec = `${((index % 6) * 0.42).toFixed(2)}s`;

  return (
    <article className="group flex flex-col items-center text-center min-w-0">
      {/* Floating Circular 3D Tool Badge */}
      <div
        className="relative flex items-center justify-center animate-float-badge"
        style={{ animationDelay: delaySec }}
      >
        {/* Outer Glowing Ring Halo */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#6D28D9]/26 via-[#A78BFA]/26 to-[#F97316]/30 blur-md animate-glow-ring"
          style={{ animationDelay: delaySec }}
        />

        <Link
          to={`/tools/${tool.slug}`}
          aria-label={`Open ${tool.name}`}
          className={`relative w-[104px] h-[104px] sm:w-[118px] sm:h-[118px] shrink-0 aspect-square rounded-full bg-gradient-to-br ${gradient} circle-3d-badge flex flex-col items-center justify-center transition-all duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.05] group-active:scale-[0.97] focus-visible:outline-none`}
        >
          {/* Specular Top Reflection */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 inset-x-4 h-[35%] rounded-full bg-gradient-to-b from-white/45 via-white/15 to-transparent"
          />
          {/* Subtle Orange Accent Rim Glow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 inset-x-5 h-2.5 rounded-full bg-[#F97316]/30 blur-sm"
          />
          {/* Centered Glossy Icon Dome */}
          <span className="relative w-12 h-12 sm:w-14 sm:h-14 aspect-square rounded-full bg-white/95 shadow-[0_6px_14px_-4px_rgba(30,27,75,0.28)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
            <ToolIcon name={tool.icon} className="w-6 h-6 sm:w-7 sm:h-7 text-[#1E1B4B]" />
          </span>
        </Link>

        {/* Bookmark Heart Control pinned cleanly at top-right rim */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(tool.slug);
          }}
          aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
          title={saved ? 'Remove from Saved' : 'Save tool'}
          className={`absolute -top-0.5 -right-0.5 z-10 inline-flex items-center justify-center w-8 h-8 rounded-full border shadow-sm transition-all ${
            saved
              ? 'bg-[#FFF7ED] border-[#FDBA74] text-[#F97316] dark:bg-[#3A1F0D] dark:border-[#F97316]/70 scale-105'
              : 'bg-white dark:bg-[#191638] border-violet-200 dark:border-violet-700 text-[#64748B] hover:text-[#F97316] hover:border-[#FDBA74]'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Centered Tool Name, Category/Type & Description */}
      <div className="mt-3.5 max-w-[200px] px-1 flex flex-col items-center">
        <h3 className="text-[13px] sm:text-sm font-extrabold leading-snug text-[#1E1B4B] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] transition-colors">
          <Link to={`/tools/${tool.slug}`} className="focus-visible:outline-none">
            {tool.name}
          </Link>
        </h3>

        {showCategory && category && (
          <p className="mt-0.5 text-[11px] font-bold text-[#F97316] dark:text-[#FDBA74] truncate max-w-full">
            {category.shortName}
          </p>
        )}

        <p className="mt-1 text-[11.5px] sm:text-xs text-[#64748B] dark:text-violet-200/80 leading-relaxed line-clamp-2">
          {tool.shortDescription}
        </p>

        <Link
          to={`/tools/${tool.slug}`}
          className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-[#6D28D9] dark:text-[#A78BFA] group-hover:text-[#F97316] transition-colors whitespace-nowrap"
        >
          <span>Open Tool</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}

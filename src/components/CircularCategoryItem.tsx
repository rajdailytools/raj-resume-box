import { Link } from 'react-router-dom';
import type { ToolCategory } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { ToolIcon } from './ToolIcon';

interface CircularCategoryItemProps {
  category: ToolCategory;
  index?: number;
  size?: 'sm' | 'md' | 'lg';
  showDescription?: boolean;
  showCount?: boolean;
}

export function CircularCategoryItem({
  category,
  index = 0,
  size = 'lg',
  showDescription = true,
  showCount = true,
}: CircularCategoryItemProps) {
  const count = getToolsByCategory(category.slug).length;
  const delaySec = `${((index % 6) * 0.45).toFixed(2)}s`;

  const circleSizeClass =
    size === 'sm'
      ? 'w-[96px] h-[96px] sm:w-[108px] sm:h-[108px]'
      : size === 'md'
        ? 'w-[116px] h-[116px] sm:w-[132px] sm:h-[132px]'
        : 'w-[126px] h-[126px] sm:w-[144px] sm:h-[144px] lg:w-[152px] lg:h-[152px]';

  const domeSizeClass =
    size === 'sm'
      ? 'w-11 h-11 sm:w-12 sm:h-12'
      : size === 'md'
        ? 'w-12 h-12 sm:w-14 sm:h-14'
        : 'w-14 h-14 sm:w-16 sm:h-16';

  const iconSizeClass =
    size === 'sm' ? 'w-5 h-5 sm:w-6 sm:h-6' : 'w-7 h-7 sm:w-8 sm:h-8';

  return (
    <Link
      to={`/category/${category.slug}`}
      className="group flex flex-col items-center text-center focus-visible:outline-none select-none min-w-0"
    >
      {/* Floating Wrapper with Outer Glow Ring */}
      <div
        className="relative flex items-center justify-center animate-float-badge"
        style={{ animationDelay: delaySec }}
      >
        {/* Soft Outer Glowing Halo (Purple / Lavender / Orange accent lighting) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-tr from-[#6D28D9]/30 via-[#A78BFA]/28 to-[#F97316]/32 blur-md animate-glow-ring"
          style={{ animationDelay: delaySec }}
        />

        {/* Perfect Circular 3D Badge */}
        <div
          className={`relative ${circleSizeClass} shrink-0 aspect-square rounded-full circle-3d-badge bg-gradient-to-br ${category.gradient} flex flex-col items-center justify-center transition-all duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.05] group-active:scale-[0.97]`}
        >
          {/* Specular Top Reflection */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 inset-x-5 h-[36%] rounded-full bg-gradient-to-b from-white/45 via-white/15 to-transparent"
          />

          {/* Subtle Bottom Orange Accent Rim Glow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 inset-x-6 h-3 rounded-full bg-[#F97316]/30 blur-sm"
          />

          {/* Centered Glossy Icon Dome */}
          <span
            className={`relative ${domeSizeClass} aspect-square rounded-full bg-white/95 shadow-[0_6px_14px_-4px_rgba(30,27,75,0.28)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
          >
            <ToolIcon name={category.icon} className={`${iconSizeClass} text-[#1E1B4B]`} />
          </span>

          {/* Tool Count Micro Label Inside Lower Arc for Compact Sm/Md Badges */}
          {showCount && size === 'sm' && (
            <span className="relative mt-1 text-[10px] font-extrabold text-white/95 tabular-nums drop-shadow-sm">
              {count} {count === 1 ? 'Tool' : 'Tools'}
            </span>
          )}
        </div>
      </div>

      {/* Category Text Below the Circular Badge */}
      <div className="mt-3.5 max-w-[170px] sm:max-w-[190px] px-1 space-y-1">
        <h3 className="text-[13px] sm:text-sm font-extrabold leading-snug text-[#1E1B4B] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] transition-colors">
          {size === 'sm' ? category.shortName : category.name}
        </h3>

        {showCount && size !== 'sm' && (
          <p className="text-[11.5px] font-bold text-[#F97316] dark:text-[#FDBA74] tabular-nums">
            {count} {count === 1 ? 'Tool Available' : 'Tools Available'}
          </p>
        )}

        {showDescription && (
          <p className="text-[11.5px] sm:text-xs text-[#64748B] dark:text-violet-200/80 leading-relaxed line-clamp-2">
            {category.description}
          </p>
        )}
      </div>
    </Link>
  );
}

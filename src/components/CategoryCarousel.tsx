import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { ToolIcon } from './ToolIcon';

export function CategoryCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [activeDot, setActiveDot] = useState(0);
  const dotCount = 5;

  const updateActiveDot = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setActiveDot(0);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    setActiveDot(Math.min(dotCount - 1, Math.round(ratio * (dotCount - 1))));
  }, []);

  const scrollByAmount = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(220, Math.round(el.clientWidth * 0.65));
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (direction === 1 && el.scrollLeft >= maxScroll - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction === -1 && el.scrollLeft <= 8) {
      el.scrollTo({ left: maxScroll, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: direction * step, behavior: 'smooth' });
    }
  };

  const scrollToDot = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: (index / (dotCount - 1)) * maxScroll, behavior: 'smooth' });
  };

  // Gentle auto-advance carousel that pauses on hover/touch/focus and honors reduced motion
  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      const el = scrollRef.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 10) return;
      if (el.scrollLeft >= maxScroll - 10) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: 190, behavior: 'smooth' });
      }
    }, 3600);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Left Arrow */}
      <button
        type="button"
        onClick={() => scrollByAmount(-1)}
        aria-label="Scroll categories left"
        className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 text-[#1E1B4B] dark:text-white shadow-soft-purple hover:border-[#6D28D9] hover:text-[#6D28D9] transition absolute -left-2 lg:-left-4 top-[40%] -translate-y-1/2 z-10"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Scrollable Horizontal Track */}
      <div
        ref={scrollRef}
        onScroll={updateActiveDot}
        className="flex items-start gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-4 px-2"
      >
        {CATEGORIES.map((category, index) => {
          const toolCount = getToolsByCategory(category.slug).length;
          const delaySec = `${((index % 5) * 0.5).toFixed(2)}s`;
          return (
            <Link
              key={category.slug}
              to={`/category/${category.slug}`}
              className="group snap-start shrink-0 flex flex-col items-center text-center focus-visible:outline-none w-[136px] sm:w-[156px]"
            >
              <div
                className="relative flex items-center justify-center animate-float-badge"
                style={{ animationDelay: delaySec }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#6D28D9]/28 via-[#A78BFA]/26 to-[#F97316]/30 blur-md animate-glow-ring"
                  style={{ animationDelay: delaySec }}
                />
                <div
                  className={`relative w-[124px] h-[124px] sm:w-[144px] sm:h-[144px] shrink-0 aspect-square rounded-full bg-gradient-to-br ${category.gradient} circle-3d-badge flex flex-col items-center justify-center px-2.5 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.05] group-active:scale-[0.97]`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 inset-x-5 h-[36%] rounded-full bg-gradient-to-b from-white/45 via-white/15 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1.5 inset-x-6 h-2.5 rounded-full bg-[#F97316]/30 blur-sm"
                  />
                  <span className="relative w-12 h-12 sm:w-14 sm:h-14 aspect-square rounded-full bg-white/95 shadow-[0_6px_14px_-4px_rgba(30,27,75,0.28)] flex items-center justify-center mb-1 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <ToolIcon name={category.icon} className="w-6 h-6 sm:w-7 sm:h-7 text-[#1E1B4B]" />
                  </span>
                  <span className="relative text-[10.5px] font-extrabold text-white/95 tabular-nums drop-shadow-sm">
                    {toolCount} {toolCount === 1 ? 'Tool' : 'Tools'}
                  </span>
                </div>
              </div>
              <span className="mt-3 text-xs sm:text-[13px] font-extrabold text-[#1E1B4B] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] leading-snug line-clamp-2 transition-colors">
                {category.shortName}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={() => scrollByAmount(1)}
        aria-label="Scroll categories right"
        className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 text-[#1E1B4B] dark:text-white shadow-soft-purple hover:border-[#6D28D9] hover:text-[#6D28D9] transition absolute -right-2 lg:-right-4 top-[40%] -translate-y-1/2 z-10"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Pagination Dots */}
      <div className="mt-2 flex items-center justify-center gap-2" aria-label="Category carousel pagination">
        {Array.from({ length: dotCount }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => scrollToDot(idx)}
            aria-label={`Jump to category slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all ${
              activeDot === idx
                ? 'w-5 bg-[#6D28D9] dark:bg-[#A78BFA]'
                : 'w-2 bg-violet-200 dark:bg-violet-700 hover:bg-[#A78BFA]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

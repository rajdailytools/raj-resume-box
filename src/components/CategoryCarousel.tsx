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

  // Gentle auto-advance carousel that respects hover/touch/focus and reduced motion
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
        className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 text-[#1E1B4B] dark:text-white shadow-soft-purple hover:border-[#6D28D9] hover:text-[#6D28D9] transition absolute -left-2 lg:-left-4 top-[42%] -translate-y-1/2 z-10"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Scrollable Horizontal Track */}
      <div
        ref={scrollRef}
        onScroll={updateActiveDot}
        className="flex items-stretch gap-3.5 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-3 px-1"
      >
        {CATEGORIES.map((category) => {
          const toolCount = getToolsByCategory(category.slug).length;
          return (
            <Link
              key={category.slug}
              to={`/category/${category.slug}`}
              className="group snap-start shrink-0 flex flex-col items-center focus-visible:outline-none"
            >
              <div
                className={`relative w-[132px] h-[132px] sm:w-[152px] sm:h-[152px] rounded-full bg-gradient-to-br ${category.gradient} border-[4px] border-white/95 dark:border-white/20 circle-3d-ring flex flex-col items-center justify-center text-center px-3 transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.03]`}
              >
                {/* Gloss top highlight */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 inset-x-6 h-8 rounded-full bg-gradient-to-b from-white/40 to-transparent"
                />
                <span className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/95 shadow-sm flex items-center justify-center mb-1.5 transition-transform duration-300 group-hover:scale-110">
                  <ToolIcon name={category.icon} className="w-6 h-6 text-[#1E1B4B]" />
                </span>
                <span className="relative text-[12px] sm:text-[13px] font-extrabold text-white leading-tight drop-shadow-sm line-clamp-2">
                  {category.shortName}
                </span>
                <span className="relative mt-0.5 text-[10.5px] font-bold text-white/90 tabular-nums">
                  {toolCount} {toolCount === 1 ? 'Tool' : 'Tools'}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={() => scrollByAmount(1)}
        aria-label="Scroll categories right"
        className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 text-[#1E1B4B] dark:text-white shadow-soft-purple hover:border-[#6D28D9] hover:text-[#6D28D9] transition absolute -right-2 lg:-right-4 top-[42%] -translate-y-1/2 z-10"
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

import { NavLink } from 'react-router-dom';
import { Bookmark, BookOpen, Home, LayoutGrid, Wrench } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';

const TABS = [
  { label: 'Home', to: '/', icon: Home, end: true },
  { label: 'Tools', to: '/tools', icon: Wrench, end: false },
  { label: 'Categories', to: '/categories', icon: LayoutGrid, end: false },
  { label: 'Guides', to: '/guides', icon: BookOpen, end: false },
  { label: 'Saved', to: '/saved', icon: Bookmark, end: false },
];

export function BottomNav() {
  const { count: savedCount } = useFavorites();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden px-2.5 pt-1 safe-bottom-pad pointer-events-none no-print"
    >
      <div className="pointer-events-auto max-w-lg mx-auto rounded-full bg-white/95 dark:bg-[#191638]/95 backdrop-blur-md border border-violet-200/80 dark:border-violet-800/70 shadow-[0_10px_30px_-10px_rgba(109,40,217,0.38)] px-1.5 py-1.5 grid grid-cols-5 items-center gap-0.5">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isSaved = tab.to === '/saved';
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-full text-[10.5px] font-bold transition-all min-w-0 ${
                  isActive
                    ? 'bg-gradient-to-br from-[#8B5CF6] via-[#6D28D9] to-[#5B21B6] text-white shadow-purple-cta'
                    : 'text-[#1E1B4B]/75 dark:text-violet-200/80 hover:text-[#6D28D9] dark:hover:text-white'
                }`
              }
            >
              <span className="relative inline-flex">
                <Icon className="w-[18px] h-[18px]" />
                {isSaved && savedCount > 0 && (
                  <span className="absolute -top-1 -right-2 min-w-[14px] h-3.5 px-0.5 rounded-full bg-[#F97316] text-white text-[9px] font-bold flex items-center justify-center leading-none tabular-nums">
                    {savedCount}
                  </span>
                )}
              </span>
              <span className="truncate max-w-full leading-tight">{tab.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

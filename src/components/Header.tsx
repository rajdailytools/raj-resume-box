import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { ThemeMode } from '../hooks/useTheme';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'All Tools', to: '/tools' },
  { label: 'Resume Tools', to: '/category/resume-builder-tools' },
  { label: 'CV Tools', to: '/category/cv-maker-tools' },
  { label: 'Career Tools', to: '/category/career-writing-tools' },
  { label: 'Cover Letter Tools', to: '/category/cover-letter-tools' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header({ theme, onToggleTheme, onOpenSearch }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onOpenSearch]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/90 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="RajResumeBox Home"
          className="flex items-center shrink-0 focus-visible:outline-none rounded-lg"
        >
          <BrandLogo />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 text-[13.5px] font-medium text-[#64748B] dark:text-slate-300"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'text-[#172554] dark:text-[#A78BFA] border-[#6D4AFF] dark:border-[#A78BFA] font-semibold'
                    : 'border-transparent hover:text-[#172554] dark:hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search tools"
            className="inline-flex items-center gap-2 h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#151F33] text-sm text-[#64748B] dark:text-slate-300 hover:border-[#6D4AFF] dark:hover:border-[#A78BFA] hover:text-[#172033] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4 text-[#6D4AFF] dark:text-[#A78BFA]" />
            <span className="hidden sm:inline text-xs font-medium">Search</span>
            <kbd className="hidden md:inline-block font-mono text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700 text-[#64748B]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151F33] text-[#172033] dark:text-[#F8FAFC] hover:border-[#6D4AFF] dark:hover:border-[#A78BFA] transition-colors shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#E5B84B]" />
            ) : (
              <Moon className="w-4 h-4 text-[#172554]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151F33] text-[#172033] dark:text-[#F8FAFC] hover:border-[#6D4AFF] transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1220]">
          <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#6D4AFF]/10 text-[#6D4AFF] dark:bg-[#6D4AFF]/20 dark:text-[#A78BFA] font-semibold'
                      : 'text-[#172033] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#151F33]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
              <Link
                to="/tools/resume-builder"
                className="flex-1 text-center px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#172554] dark:bg-[#6D4AFF] hover:opacity-95 transition-opacity"
              >
                Open Resume Builder
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

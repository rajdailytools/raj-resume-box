import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Briefcase,
  ChevronRight,
  FileText,
  Globe,
  Heart,
  Layers,
  LayoutGrid,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  TrendingUp,
  BookOpen,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CountryFlag } from './CountryFlag';
import { ToolIcon } from './ToolIcon';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import { TOOLS } from '../data/tools';
import { useFavorites } from '../hooks/useFavorites';
import type { ThemeMode } from '../hooks/useTheme';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

const QUICK_PILLS = [
  { label: 'Resume Builder', to: '/resume-builder-tools', icon: FileText, color: 'text-[#6D28D9] bg-[#EDE9FE] dark:bg-[#6D28D9]/25 dark:text-[#C4B5FD]' },
  { label: 'CV Builder', to: '/category/cv-maker-tools', icon: BookOpen, color: 'text-[#7C3AED] bg-[#F3E8FF] dark:bg-[#7C3AED]/25 dark:text-[#DDD6FE]' },
  { label: 'Cover Letter', to: '/category/cover-letter-tools', icon: Mail, color: 'text-[#EA580C] bg-[#FFEDD5] dark:bg-[#F97316]/25 dark:text-[#FDBA74]' },
  { label: 'Job Tools', to: '/category/job-application-tools', icon: Briefcase, color: 'text-[#2563EB] bg-[#DBEAFE] dark:bg-[#2563EB]/25 dark:text-[#93C5FD]' },
  { label: 'Career Tools', to: '/category/career-planning-tools', icon: TrendingUp, color: 'text-[#7C3AED] bg-[#EDE9FE] dark:bg-[#7C3AED]/25 dark:text-[#C4B5FD]' },
  { label: 'Templates', to: '/category/resume-templates', icon: Layers, color: 'text-[#6D28D9] bg-[#EDE9FE] dark:bg-[#6D28D9]/25 dark:text-[#C4B5FD]' },
  { label: 'More Tools', to: '/categories', icon: LayoutGrid, color: 'text-[#5B21B6] bg-[#EDE9FE] dark:bg-[#5B21B6]/30 dark:text-[#DDD6FE]' },
];

export function Header({ theme, onToggleTheme, onOpenSearch }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const { count: savedCount } = useFavorites();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onOpenSearch]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#13102C]/95 backdrop-blur-md border-b border-violet-100/90 dark:border-violet-900/40 shadow-[0_6px_24px_-16px_rgba(109,40,217,0.22)] no-print">
        {/* Main Header Row: Hamburger Left · Single Logo Center · Search/Fav/Theme Right */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          {/* Left */}
          <div className="flex items-center gap-2 justify-self-start">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white shadow-purple-cta hover:brightness-110 active:scale-95 transition shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <nav aria-label="Quick desktop links" className="hidden lg:flex items-center gap-1 ml-2">
              <NavLink
                to="/tools"
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#EDE9FE] text-[#6D28D9] dark:bg-[#6D28D9]/25 dark:text-[#C4B5FD]'
                      : 'text-[#64748B] dark:text-violet-200/80 hover:text-[#6D28D9] hover:bg-[#F5F3FF] dark:hover:bg-white/5'
                  }`
                }
              >
                All Tools
              </NavLink>
              <NavLink
                to="/categories"
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#EDE9FE] text-[#6D28D9] dark:bg-[#6D28D9]/25 dark:text-[#C4B5FD]'
                      : 'text-[#64748B] dark:text-violet-200/80 hover:text-[#6D28D9] hover:bg-[#F5F3FF] dark:hover:bg-white/5'
                  }`
                }
              >
                Categories
              </NavLink>
              <NavLink
                to="/countries"
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#EDE9FE] text-[#6D28D9] dark:bg-[#6D28D9]/25 dark:text-[#C4B5FD]'
                      : 'text-[#64748B] dark:text-violet-200/80 hover:text-[#6D28D9] hover:bg-[#F5F3FF] dark:hover:bg-white/5'
                  }`
                }
              >
                Countries
              </NavLink>
            </nav>
          </div>

          {/* Center Single Brand Logo */}
          <Link
            to="/"
            aria-label="RajResumeBox Home"
            className="justify-self-center flex items-center rounded-lg focus-visible:outline-none"
          >
            <BrandLogo showTagline />
          </Link>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2 justify-self-end">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search tools"
              title="Search tools (Ctrl+K)"
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-[#1E1A40] border border-violet-100 dark:border-violet-800/70 text-[#1E1B4B] dark:text-violet-100 shadow-sm hover:border-[#6D28D9] hover:text-[#6D28D9] dark:hover:border-[#A78BFA] transition-colors shrink-0"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              to="/saved"
              aria-label={`Saved tools (${savedCount})`}
              title="Saved Tools"
              className="relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-[#1E1A40] border border-violet-100 dark:border-violet-800/70 text-[#1E1B4B] dark:text-violet-100 shadow-sm hover:border-[#6D28D9] hover:text-[#6D28D9] dark:hover:border-[#A78BFA] transition-colors shrink-0"
            >
              <Heart className={`w-4 h-4 ${savedCount > 0 ? 'fill-[#F97316] text-[#F97316]' : ''}`} />
              {savedCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#F97316] text-white text-[10px] font-bold flex items-center justify-center tabular-nums leading-none">
                  {savedCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FFF7ED] dark:bg-[#1E1A40] border border-orange-200/80 dark:border-violet-800/70 text-[#F97316] dark:text-[#FBBF24] shadow-sm hover:border-[#F97316] transition-colors shrink-0"
            >
              {theme === 'dark' ? <Moon className="w-4 h-4 text-[#A78BFA]" /> : <Sun className="w-4 h-4 text-[#F97316]" />}
            </button>
          </div>
        </div>

        {/* Horizontal Quick-Shortcut Pill Strip (matching reference image) */}
        <div className="border-t border-violet-100/80 dark:border-violet-900/40 bg-[#F8F7FF]/90 dark:bg-[#0F0D24]/90">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center lg:justify-center gap-2 overflow-x-auto no-scrollbar">
            {QUICK_PILLS.map((pill) => {
              const Icon = pill.icon;
              return (
                <NavLink
                  key={pill.label}
                  to={pill.to}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 border transition-all ${
                      isActive
                        ? 'bg-[#6D28D9] text-white border-[#6D28D9] shadow-purple-cta'
                        : 'bg-white dark:bg-[#191638] text-[#1E1B4B] dark:text-violet-100 border-violet-100 dark:border-violet-800/70 hover:border-[#A78BFA] hover:-translate-y-0.5 shadow-[0_3px_10px_-6px_rgba(109,40,217,0.28)]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                          isActive ? 'bg-white/20 text-white' : pill.color
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span>{pill.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>
      </header>

      {/* Slide-out Full Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation drawer"
        >
          <div
            className="fixed inset-0 bg-[#1E1B4B]/55 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-[300px] sm:w-[340px] max-w-[88vw] h-full bg-white dark:bg-[#151238] border-r border-violet-100 dark:border-violet-800/60 shadow-2xl flex flex-col">
            <div className="h-16 px-4 flex items-center justify-between border-b border-violet-100 dark:border-violet-900/50 shrink-0">
              <Link to="/" onClick={() => setDrawerOpen(false)}>
                <BrandLogo />
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-[#F5F3FF] dark:bg-white/10 text-[#1E1B4B] dark:text-white hover:bg-[#EDE9FE] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
              <div>
                <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-violet-300/70 mb-2">
                  Explore
                </p>
                <ul className="space-y-1">
                  {[
                    { label: 'Home', to: '/' },
                    { label: 'Resume Builder Tools', to: '/resume-builder-tools' },
                    { label: 'International Resume Builder', to: '/resume-builder' },
                    { label: `All ${TOOLS.length} Tools`, to: '/tools' },
                    { label: 'All 15 Categories', to: '/categories' },
                    { label: 'Tools by Country', to: '/countries' },
                    { label: `Saved Tools (${savedCount})`, to: '/saved' },
                  ].map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                          `flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                            isActive
                              ? 'bg-[#EDE9FE] text-[#6D28D9] dark:bg-[#6D28D9]/30 dark:text-[#DDD6FE]'
                              : 'text-[#1E1B4B] dark:text-violet-100 hover:bg-[#F8F7FF] dark:hover:bg-white/5'
                          }`
                        }
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="w-4 h-4 opacity-50" />
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center justify-between px-2 mb-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-violet-300/70">
                    15 Categories
                  </p>
                  <Link
                    to="/categories"
                    className="text-[11px] font-semibold text-[#6D28D9] dark:text-[#A78BFA] hover:underline"
                  >
                    View all
                  </Link>
                </div>
                <ul className="space-y-1">
                  {CATEGORIES.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        to={`/category/${cat.slug}`}
                        className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm text-[#1E1B4B] dark:text-violet-100 hover:bg-[#F8F7FF] dark:hover:bg-white/5 transition-colors"
                      >
                        <span
                          className={`w-7 h-7 rounded-full bg-gradient-to-br ${cat.gradient} text-white flex items-center justify-center shrink-0`}
                        >
                          <ToolIcon name={cat.icon} className="w-3.5 h-3.5" />
                        </span>
                        <span className="font-medium truncate">{cat.shortName}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center justify-between px-2 mb-2">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-violet-300/70">
                    <Globe className="w-3.5 h-3.5" /> 10 Countries
                  </p>
                  <Link
                    to="/countries"
                    className="text-[11px] font-semibold text-[#6D28D9] dark:text-[#A78BFA] hover:underline"
                  >
                    View all
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {COUNTRIES.map((country) => (
                    <Link
                      key={country.slug}
                      to={`/country/${country.slug}/`}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-xl border border-violet-100 dark:border-violet-800/60 bg-[#F8F7FF] dark:bg-[#1E1A40] text-xs font-semibold text-[#1E1B4B] dark:text-violet-100 hover:border-[#6D28D9] transition-colors"
                    >
                      <CountryFlag code={country.code} className="w-5 h-3.5 rounded-[2px] shrink-0" />
                      <span className="truncate">{country.shortName}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-violet-100 dark:border-violet-900/50 space-y-1">
                {[
                  { label: 'About Us', to: '/about' },
                  { label: 'Contact', to: '/contact' },
                  { label: 'Privacy Policy', to: '/privacy-policy' },
                  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
                  { label: 'Disclaimer', to: '/disclaimer' },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block px-3 py-1.5 text-xs font-medium text-[#64748B] dark:text-violet-200/75 hover:text-[#6D28D9] dark:hover:text-[#A78BFA]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="p-4 border-t border-violet-100 dark:border-violet-900/50 shrink-0">
              <Link
                to="/resume-builder"
                className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#FB923C] to-[#EA580C] shadow-orange-cta hover:brightness-105 transition"
              >
                Build Your Resume
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

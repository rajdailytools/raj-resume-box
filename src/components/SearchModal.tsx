import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchTools, TOOLS } from '../data/tools';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTIONS = ['Resume Builder', 'ATS Checker', 'Cover Letter', 'Templates', 'Fresher', 'Interview', 'PDF', 'India'];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => searchTools(query), [query]);
  const matchingCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    ).slice(0, 3);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (results.length === 1) {
      navigate(`/tools/${results[0].slug}`);
      onClose();
    } else {
      navigate(`/tools${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1E1B4B]/60 backdrop-blur-xs px-3 sm:px-4 pt-12 sm:pt-20 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Search RajResumeBox tools"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800/80 shadow-2xl overflow-hidden">
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-4 py-3.5 border-b border-violet-100 dark:border-violet-800/70"
        >
          <Search className="w-5 h-5 text-[#6D28D9] dark:text-[#A78BFA] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search resume tools, categories, templates, or countries..."
            className="w-full bg-transparent text-sm sm:text-base text-[#1E1B4B] dark:text-white placeholder:text-[#64748B] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-semibold text-[#64748B] hover:text-[#6D28D9] dark:hover:text-[#A78BFA] px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 rounded-full text-[#64748B] hover:bg-[#F5F3FF] dark:hover:bg-white/10 hover:text-[#1E1B4B] dark:hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        {!query.trim() && (
          <div className="px-4 py-3 border-b border-violet-100/80 dark:border-violet-800/60 flex flex-wrap items-center gap-2 bg-[#F8F7FF]/70 dark:bg-[#0F0D24]/40">
            <span className="text-xs font-semibold text-[#64748B]">Popular:</span>
            {SUGGESTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setQuery(item)}
                className="px-2.5 py-1 text-xs font-semibold rounded-full bg-white dark:bg-[#1E1A40] border border-violet-100 dark:border-violet-800/70 text-[#1E1B4B] dark:text-violet-100 hover:border-[#6D28D9] hover:text-[#6D28D9] transition-colors whitespace-nowrap"
              >
                {item}
              </button>
            ))}
          </div>
        )}

        <div className="max-h-[58vh] overflow-y-auto divide-y divide-violet-100/80 dark:divide-violet-800/60">
          {matchingCategories.length > 0 && (
            <div className="p-3 bg-[#F8F7FF] dark:bg-[#0F0D24]/50">
              <p className="px-2 text-[10.5px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                Matching Categories
              </p>
              <div className="flex flex-wrap gap-2 px-1">
                {matchingCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-[#1E1A40] border border-violet-200 dark:border-violet-700 text-xs font-bold text-[#1E1B4B] dark:text-white hover:border-[#6D28D9] transition-colors"
                  >
                    <span className={`w-4 h-4 rounded-full bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-white`}>
                      <ToolIcon name={cat.icon} className="w-2.5 h-2.5" />
                    </span>
                    <span>{cat.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {results.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-base font-bold text-[#1E1B4B] dark:text-white">
                No tools matched &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-sm text-[#64748B]">
                Try searching for resume, CV, cover letter, ATS, skills, interview, PDF, or a country name.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white shadow-purple-cta hover:brightness-105 transition"
              >
                Show all {TOOLS.length} tools
              </button>
            </div>
          ) : (
            results.slice(0, 10).map((tool) => {
              const category = getCategoryBySlug(tool.categorySlug);
              return (
                <Link
                  key={tool.slug}
                  to={`/tools/${tool.slug}`}
                  onClick={onClose}
                  className="flex items-start justify-between gap-4 px-4 py-3.5 hover:bg-[#F8F7FF] dark:hover:bg-white/5 transition-colors group"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`mt-0.5 w-9 h-9 rounded-full bg-gradient-to-br ${
                        category?.gradient || 'from-[#6D28D9] to-[#A78BFA]'
                      } text-white flex items-center justify-center shrink-0`}
                    >
                      <ToolIcon name={tool.icon} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-[#1E1B4B] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] transition-colors">
                          {tool.name}
                        </span>
                        {category && (
                          <span className="text-xs text-[#64748B] dark:text-violet-300/75">
                            &middot; {category.shortName}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-[#64748B] dark:text-violet-200/75 line-clamp-1">
                        {tool.shortDescription}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#F97316] shrink-0 mt-2 transition-transform group-hover:translate-x-0.5" />
                </Link>
              );
            })
          )}
        </div>

        <div className="px-4 py-3 bg-[#F8F7FF] dark:bg-[#0F0D24]/70 border-t border-violet-100 dark:border-violet-800/70 flex items-center justify-between text-xs text-[#64748B] dark:text-violet-300/80">
          <span className="tabular-nums font-medium">
            Showing {Math.min(results.length, 10)} of {results.length} matching tools
          </span>
          <Link
            to={`/tools${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`}
            onClick={onClose}
            className="font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline"
          >
            View full directory
          </Link>
        </div>
      </div>
    </div>
  );
}

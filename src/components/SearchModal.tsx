import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchTools } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTIONS = ['Resume Builder', 'ATS Checker', 'Cover Letter', 'LinkedIn', 'Fresher', 'Academic CV'];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => searchTools(query), [query]);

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
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B1535]/60 backdrop-blur-xs px-4 pt-16 sm:pt-24 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Search RajResumeBox tools"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#151F33] border border-slate-200 dark:border-slate-700/80 shadow-2xl overflow-hidden">
        <form onSubmit={handleSubmit} className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-700/80">
          <Search className="w-5 h-5 text-[#6D4AFF] dark:text-[#A78BFA] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools by name, keyword, or category..."
            className="w-full bg-transparent text-base text-[#172033] dark:text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-medium text-[#64748B] hover:text-[#172033] dark:hover:text-[#F8FAFC] px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 rounded-lg text-[#64748B] hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#172033] dark:hover:text-[#F8FAFC] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        {!query.trim() && (
          <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#64748B]">Try searching:</span>
            {SUGGESTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setQuery(item)}
                className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-[#172033] dark:text-slate-200 hover:bg-[#6D4AFF]/10 hover:text-[#6D4AFF] dark:hover:text-[#A78BFA] transition-colors whitespace-nowrap"
              >
                {item}
              </button>
            ))}
          </div>
        )}

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
          {results.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-base font-semibold text-[#172033] dark:text-[#F8FAFC]">
                No tools matched &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-sm text-[#64748B]">
                Try another keyword such as resume, CV, cover letter, ATS, skills, or LinkedIn.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95 transition-opacity"
              >
                Show all 18 tools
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
                  className="flex items-start justify-between gap-4 px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors group"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="mt-0.5 p-2 rounded-lg bg-[#172554]/5 dark:bg-[#6D4AFF]/15 text-[#172554] dark:text-[#A78BFA] shrink-0">
                      <ToolIcon name={tool.icon} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-[#172033] dark:text-[#F8FAFC] group-hover:text-[#6D4AFF] dark:group-hover:text-[#A78BFA] transition-colors">
                          {tool.name}
                        </span>
                        {category && (
                          <span className="text-xs text-[#64748B]">· {category.name}</span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-[#64748B] line-clamp-1">
                        {tool.shortDescription}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#6D4AFF] dark:group-hover:text-[#A78BFA] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
                </Link>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-slate-50 dark:bg-[#0B1220]/70 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-[#64748B]">
          <span className="tabular-nums">
            Showing {Math.min(results.length, 10)} of {results.length} matching tools
          </span>
          <Link
            to={`/tools${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`}
            onClick={onClose}
            className="font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
          >
            View full directory
          </Link>
        </div>
      </div>
    </div>
  );
}

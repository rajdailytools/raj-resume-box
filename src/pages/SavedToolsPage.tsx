import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { getRelatedTools, TOOLS } from '../data/tools';
import { useFavorites } from '../hooks/useFavorites';
import { ToolCard } from '../components/ToolCard';
import { useSeo } from '../hooks/useSeo';

export function SavedToolsPage() {
  const { favorites, clearFavorites } = useFavorites();
  const savedTools = getRelatedTools(favorites);

  useSeo({
    title: 'Saved Tools | RajResumeBox',
    description: 'Access your bookmarked resume, CV, cover letter, and career tools stored privately inside your browser.',
    canonicalPath: '/saved',
  });

  return (
    <div className="pb-16">
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
              Saved Tools
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-violet-200/85">
              Your favorite tools are saved privately in this browser ({savedTools.length} saved).
            </p>
          </div>
          {savedTools.length > 0 && (
            <button
              type="button"
              onClick={clearFavorites}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-rose-600 bg-white dark:bg-[#191638] border border-rose-200 dark:border-rose-900/60 hover:bg-rose-50 transition"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All Saved</span>
            </button>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {savedTools.length === 0 ? (
          <div className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-10 sm:p-14 text-center shadow-soft-purple max-w-xl mx-auto">
            <div className="w-14 h-14 rounded-full bg-[#EDE9FE] dark:bg-[#6D28D9]/30 text-[#6D28D9] dark:text-[#C4B5FD] mx-auto flex items-center justify-center mb-4">
              <Heart className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
              No Saved Tools Yet
            </h2>
            <p className="mt-2 text-sm text-[#64748B] dark:text-violet-200/80 leading-relaxed">
              Tap the heart icon on any resume builder, cover letter tool, or checker to bookmark it here for quick access.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/tools"
                className="px-6 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] shadow-purple-cta hover:brightness-105 transition"
              >
                Explore All {TOOLS.length} Tools
              </Link>
              <Link
                to="/categories"
                className="px-6 py-2.5 rounded-full text-sm font-bold text-[#6D28D9] dark:text-[#C4B5FD] bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-200 dark:border-violet-800"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 justify-items-center pt-2">
            {savedTools.map((tool, idx) => (
              <ToolCard key={tool.slug} tool={tool} showCategory index={idx} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

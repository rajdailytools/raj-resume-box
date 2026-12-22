import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, FileText } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { getPopularTools } from '../data/tools';

export function NotFoundPage() {
  const popular = getPopularTools().slice(0, 4);

  useSeo({
    title: 'Page Not Found (404) | RajResumeBox',
      description:
      'The page you requested could not be found on RajResumeBox. Return to the homepage or explore all 29 free career and resume tools.',
    canonicalPath: '/404',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <p className="font-mono text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA] tabular-nums">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
        The link you followed may be outdated or misspelled. You can jump straight back to the
        homepage or open one of our popular career tools below.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white shadow-purple-cta hover:brightness-105"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold border border-violet-200 dark:border-violet-800 bg-white dark:bg-[#191638] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9]"
        >
          <Compass className="w-4 h-4" />
          <span>Explore All 29 Tools</span>
        </Link>
      </div>

      <div className="mt-12 pt-10 border-t border-slate-200 dark:border-slate-800 text-left">
        <h2 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC] mb-4 text-center">
          Popular Tools on RajResumeBox
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {popular.map((tool) => (
            <Link
              key={tool.slug}
              to={`/tools/${tool.slug}`}
              className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 hover:border-[#6D4AFF] transition-colors"
            >
              <FileText className="w-4 h-4 text-[#6D4AFF] dark:text-[#A78BFA] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">{tool.name}</p>
                <p className="mt-0.5 text-xs text-[#64748B] line-clamp-1">
                  {tool.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { getPopularTools, TOOLS } from '../data/tools';
import { ToolCard } from '../components/ToolCard';

export function NotFoundPage() {
  const popular = getPopularTools().slice(0, 4);

  useSeo({
    title: 'Page Not Found (404) | RajResumeBox',
    description:
      `The page you requested could not be found on RajResumeBox. Return to the homepage or explore all ${TOOLS.length} free career and resume tools.`,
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
          <span>Explore All {TOOLS.length} Tools</span>
        </Link>
      </div>

      <div className="mt-12 pt-10 border-t border-violet-200/70 dark:border-violet-900/50">
        <h2 className="text-sm font-bold text-[#1E1B4B] dark:text-[#F8FAFC] mb-6 text-center">
          Popular Tools on RajResumeBox
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-7 justify-items-center">
          {popular.map((tool, index) => (
            <ToolCard key={tool.slug} tool={tool} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

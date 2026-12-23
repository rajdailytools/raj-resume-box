import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  Search,
  X,
} from 'lucide-react';
import {
  getTotalPublishedGuides,
  GUIDE_GROUPS,
  GUIDE_TOPICS,
  type GuideTopic,
  type GuideTopicGroup,
} from '../data/guides';
import { ToolIcon } from '../components/ToolIcon';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraBanner300x250';
import { useSeo } from '../hooks/useSeo';

export function GuidesPage() {
  const [query, setQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<'all' | GuideTopicGroup>('all');
  const [activeTopic, setActiveTopic] = useState<GuideTopic | null>(null);

  const totalPublished = useMemo(() => getTotalPublishedGuides(), []);

  useSeo({
    title: 'Resume, CV & Career Guides | RajResumeBox',
    description:
      'Explore 12 organized guide topics covering resume writing, CVs, ATS optimization, cover letters, formatting, freshers, experienced careers, interviews, LinkedIn, and country-specific standards.',
    canonicalPath: '/guides',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
    ],
  });

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GUIDE_TOPICS.filter((topic) => {
      if (selectedGroup !== 'all' && topic.group !== selectedGroup) return false;
      if (!q) return true;
      return `${topic.title} ${topic.shortDescription}`.toLowerCase().includes(q);
    });
  }, [query, selectedGroup]);

  return (
    <div className="pb-24 lg:pb-16 animate-page-enter">
      {/* Header / Hero Section matching existing RajResumeBox design */}
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-violet-300/80 mb-5"
          >
            <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-bold text-[#1E1B4B] dark:text-white">Guides</span>
          </nav>

          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-[#191638] border border-violet-200/80 dark:border-violet-800 shadow-sm text-xs font-extrabold text-[#6D28D9] dark:text-[#C4B5FD] mb-4">
              <BookOpen className="w-3.5 h-3.5 text-[#F97316]" />
              <span className="tabular-nums">
                {GUIDE_TOPICS.length} Guide Topics &middot; {totalPublished} Published
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
              Resume &amp; Career Guides
            </h1>

            <p className="mt-3 text-sm sm:text-base text-[#64748B] dark:text-violet-200/85 leading-relaxed">
              Practical topic hubs organized for resume writing, CVs, ATS checks, cover letters, interviews, and international formats. Published guide counts reflect real live articles only.
            </p>

            {/* Search Bar */}
            <div className="mt-6 max-w-xl mx-auto">
              <div className="flex items-center gap-3 px-4 h-12 sm:h-13 rounded-full bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 shadow-soft-purple focus-within:border-[#6D28D9] transition-colors">
                <Search className="w-5 h-5 text-[#6D28D9] dark:text-[#A78BFA] shrink-0" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search guide topics (e.g. ATS, cover letter, LinkedIn)..."
                  aria-label="Search guide topics"
                  className="w-full bg-transparent text-sm sm:text-base text-[#1E1B4B] dark:text-white placeholder:text-[#64748B] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#EDE9FE] dark:bg-white/10 text-[#6D28D9] dark:text-[#C4B5FD] hover:brightness-95 transition shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 space-y-10">
        {/* Group Filter Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {GUIDE_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedGroup(group.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold border transition whitespace-nowrap ${
                  selectedGroup === group.id
                    ? 'bg-[#6D28D9] border-[#6D28D9] text-white shadow-purple-cta'
                    : 'bg-white dark:bg-[#191638] border-violet-200 dark:border-violet-800 text-[#1E1B4B] dark:text-violet-100 hover:border-[#6D28D9]'
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
          <p className="text-xs font-bold text-[#64748B] dark:text-violet-300/80 tabular-nums">
            Showing {filteredTopics.length} of {GUIDE_TOPICS.length} topics
          </p>
        </div>

        {/* Guide Topics Grid */}
        {filteredTopics.length === 0 ? (
          <div className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-10 sm:p-12 text-center shadow-soft-purple max-w-lg mx-auto">
            <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white">
              No guide topics matched &ldquo;{query}&rdquo;
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B] dark:text-violet-200/80">
              Try searching for resume, CV, ATS, cover letter, formatting, fresher, interview, or LinkedIn.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedGroup('all');
              }}
              className="mt-5 px-6 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] shadow-purple-cta hover:brightness-105 transition"
            >
              Show All {GUIDE_TOPICS.length} Topics
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredTopics.map((topic) => {
              const publishedCount = topic.publishedGuides.length;
              return (
                <article
                  key={topic.slug}
                  className="group rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/70 p-5 shadow-soft-purple hover:-translate-y-1 hover:border-[#A78BFA] transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${topic.gradient} text-white flex items-center justify-center shrink-0 shadow-sm`}
                      >
                        <ToolIcon name={topic.icon} className="w-6 h-6" />
                      </span>
                      <span className="text-[11px] font-bold text-[#64748B] dark:text-violet-300/85 tabular-nums whitespace-nowrap pt-1">
                        {publishedCount} {publishedCount === 1 ? 'Guide' : 'Guides'} Published
                      </span>
                    </div>

                    <div>
                      <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white leading-snug group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] transition-colors">
                        {topic.title}
                      </h2>
                      <p className="mt-1.5 text-xs sm:text-[13px] text-[#64748B] dark:text-violet-200/80 leading-relaxed">
                        {topic.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-violet-100/80 dark:border-violet-800/60 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] dark:text-violet-300/80">
                      <Clock className="w-3.5 h-3.5 text-[#F97316]" />
                      <span>{publishedCount > 0 ? 'Ready to read' : 'Publishing soon'}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveTopic(topic)}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-[#F5F3FF] dark:bg-[#6D28D9]/25 text-[#6D28D9] dark:text-[#C4B5FD] hover:bg-[#6D28D9] hover:text-white transition-colors whitespace-nowrap"
                    >
                      <span>{publishedCount > 0 ? 'Read Guide' : 'Explore'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Helpful CTA linking straight to live tools */}
        <section className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
              Ready Right Now
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
              Need to Build Your Resume While Guides Are Being Published?
            </h2>
            <p className="text-sm text-[#64748B] dark:text-violet-200/85 leading-relaxed">
              Open our free browser-local tools directly. Country-specific paper sizes, date conventions, and regional tips are built right inside the relevant tools.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/resume-builder"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold text-white bg-gradient-to-r from-[#FB923C] to-[#EA580C] shadow-orange-cta hover:brightness-105 transition whitespace-nowrap"
            >
              <span>Open Resume Builder</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-sm font-bold border border-violet-200 dark:border-violet-700 bg-[#F8F7FF] dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9] whitespace-nowrap"
            >
              <span>Browse All Tools</span>
            </Link>
          </div>
        </section>

        {/* Adsterra Slot strictly below useful content */}
        <div className="flex justify-center pt-2">
          <AdsterraBanner300x250 placementId="guides-below-content" />
        </div>
      </div>

      {/* Clean Modal showing honest empty state (or published articles if added later) + live related tools */}
      {activeTopic && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B4B]/60 backdrop-blur-xs p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-topic-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveTopic(null);
          }}
        >
          <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800/80 shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-violet-100 dark:border-violet-800/70 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span
                  className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${activeTopic.gradient} text-white flex items-center justify-center shrink-0`}
                >
                  <ToolIcon name={activeTopic.icon} className="w-5 h-5" />
                </span>
                <div>
                  <h2
                    id="guide-topic-modal-title"
                    className="text-lg font-extrabold text-[#1E1B4B] dark:text-white leading-snug"
                  >
                    {activeTopic.title}
                  </h2>
                  <p className="mt-0.5 text-xs font-semibold text-[#64748B] dark:text-violet-300/80 tabular-nums">
                    {activeTopic.publishedGuides.length} published guides in this topic
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTopic(null)}
                aria-label="Close topic details"
                className="w-8 h-8 rounded-full flex items-center justify-center bg-[#F5F3FF] dark:bg-white/10 text-[#1E1B4B] dark:text-white hover:bg-[#EDE9FE] shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-[#64748B] dark:text-violet-200/85 leading-relaxed">
                {activeTopic.shortDescription}
              </p>

              {activeTopic.publishedGuides.length === 0 ? (
                <div className="rounded-2xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-dashed border-violet-200 dark:border-violet-700 p-5 text-center space-y-1.5">
                  <p className="text-sm font-extrabold text-[#1E1B4B] dark:text-white">
                    No guides published yet
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-violet-300/80 leading-relaxed">
                    We only list finished, verified guides—no placeholder articles or fake counts. In the meantime, you can use the related interactive tools below.
                  </p>
                </div>
              ) : (
                <ul className="space-y-2.5">
                  {activeTopic.publishedGuides.map((article) => (
                    <li
                      key={article.slug}
                      className="rounded-xl border border-violet-100 dark:border-violet-800/60 p-3.5"
                    >
                      <p className="text-sm font-bold text-[#1E1B4B] dark:text-white">{article.title}</p>
                      <p className="text-xs text-[#64748B] dark:text-violet-300/80 mt-0.5">{article.summary}</p>
                    </li>
                  ))}
                </ul>
              )}

              <div className="space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-violet-300/75">
                  Related Working Tools
                </p>
                <div className="flex flex-col gap-2">
                  {activeTopic.relatedToolSlugs.map((tool) => (
                    <Link
                      key={tool.to}
                      to={tool.to}
                      onClick={() => setActiveTopic(null)}
                      className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-violet-100 dark:border-violet-800/70 bg-[#F8F7FF] dark:bg-[#0F0D24] text-sm font-bold text-[#1E1B4B] dark:text-violet-100 hover:border-[#6D28D9] hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors"
                    >
                      <span>{tool.label}</span>
                      <ArrowRight className="w-4 h-4 text-[#F97316] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

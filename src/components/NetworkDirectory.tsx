import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  Code2,
  Cpu,
  Dumbbell,
  ExternalLink,
  FileText,
  Gauge,
  Globe,
  HeartHandshake,
  Home,
  Languages,
  Leaf,
  Music,
  PawPrint,
  Plane,
  PlaySquare,
  Printer,
  Share2,
  Sparkles,
  Sprout,
  Sun,
  TrendingUp,
  Truck,
  Users,
  Video,
  type LucideProps,
} from 'lucide-react';
import { PARENT_NETWORK, RAJTOOLBOX_PLATFORMS } from '../data/network';

const NETWORK_ICONS: Record<string, React.ComponentType<LucideProps>> = {
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  Code2,
  Cpu,
  Dumbbell,
  FileText,
  Gauge,
  HeartHandshake,
  Home,
  Languages,
  Leaf,
  Music,
  PawPrint,
  Plane,
  PlaySquare,
  Printer,
  Share2,
  Sparkles,
  Sprout,
  Sun,
  TrendingUp,
  Truck,
  Users,
  Video,
};

interface NetworkDirectoryProps {
  id?: string;
  heading?: string;
  subtitle?: string;
  intro?: string;
  showViewAllLink?: boolean;
}

export function NetworkDirectory({
  id = 'rajtoolbox-network',
  heading = 'Explore the RajToolBox Network',
  subtitle = 'One Connected Digital Ecosystem. 26 Specialized Platforms. Endless Possibilities.',
  intro = 'RajToolBox Network is a growing digital ecosystem of specialized websites designed to make everyday tasks, professional work, learning, creativity, and technology more accessible through useful online tools and resources.',
  showViewAllLink = true,
}: NetworkDirectoryProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 lg:p-10 shadow-soft-purple space-y-7"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2.5 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
            <Globe className="w-4 h-4" />
            <span>{PARENT_NETWORK.name}</span>
          </div>
          <h2
            id={`${id}-heading`}
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white"
          >
            {heading}
          </h2>
          <p className="text-sm sm:text-base font-bold text-[#6D28D9] dark:text-[#C4B5FD]">
            {subtitle}
          </p>
          <p className="text-sm text-[#64748B] dark:text-violet-200/80 leading-relaxed">
            {intro}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {showViewAllLink && (
            <Link
              to="/about-founder/#network"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border border-violet-200 dark:border-violet-700 bg-[#F8F7FF] dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9] transition whitespace-nowrap"
            >
              <span>View All Websites</span>
            </Link>
          )}
          <a
            href={PARENT_NETWORK.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold text-white bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] shadow-purple-cta hover:brightness-105 transition whitespace-nowrap"
          >
            <span>Visit {PARENT_NETWORK.websiteName}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Responsive Network Grid: Desktop 4-5, Tablet 2-3, Mobile 1-2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-4">
        {RAJTOOLBOX_PLATFORMS.map((site) => {
          const Icon = NETWORK_ICONS[site.icon] || Globe;
          const cardBody = (
            <article
              className={`h-full rounded-2xl p-4 border transition-all duration-200 flex flex-col justify-between gap-3 ${
                site.isCurrentSite
                  ? 'bg-[#EDE9FE]/55 dark:bg-[#6D28D9]/20 border-[#6D28D9]/60 shadow-sm'
                  : 'bg-[#F8F7FF] dark:bg-[#0F0D24] border-violet-100 dark:border-violet-800/60 hover:border-[#A78BFA] hover:-translate-y-1 hover:shadow-md'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${site.gradient} text-white flex items-center justify-center shrink-0 shadow-sm`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[10.5px] font-bold text-[#64748B] dark:text-violet-300/75 text-right leading-tight pt-0.5">
                    {site.isCurrentSite ? 'You Are Here' : site.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-[#1E1B4B] dark:text-white leading-snug">
                    {site.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#64748B] dark:text-violet-200/80 leading-relaxed line-clamp-2">
                    {site.description}
                  </p>
                </div>
              </div>

              <div className="pt-2.5 border-t border-violet-100/80 dark:border-violet-800/50 flex items-center justify-between gap-2">
                {site.url && site.urlVerified ? (
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#6D28D9] dark:text-[#C4B5FD] group-hover:text-[#F97316] transition-colors">
                    <span>{site.isCurrentSite ? 'Current Platform' : 'Visit Website'}</span>
                    {!site.isCurrentSite && <ArrowUpRight className="w-3.5 h-3.5" />}
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-[#64748B] dark:text-violet-300/75">
                    URL Pending Verification
                  </span>
                )}
              </div>
            </article>
          );

          if (!site.url || !site.urlVerified) {
            return (
              <div key={site.name} className="min-w-0">
                {cardBody}
              </div>
            );
          }

          if (site.isCurrentSite) {
            return (
              <Link key={site.name} to="/" className="group min-w-0 block focus-visible:outline-none">
                {cardBody}
              </Link>
            );
          }

          return (
            <a
              key={site.name}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group min-w-0 block focus-visible:outline-none"
            >
              {cardBody}
            </a>
          );
        })}
      </div>
    </section>
  );
}

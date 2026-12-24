import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  ExternalLink,
  FileText,
  Globe,
  Layers,
  Lock,
  Mail,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PARENT_NETWORK } from '../data/network';
import { TOOLS } from '../data/tools';
import { useSeo } from '../hooks/useSeo';

const FOUNDER_PHOTO = '/assets/aistudio/1798105788942_f4e31304.jpg';

const WHO_CAN_USE = [
  'Students & fresh graduates preparing their first resume',
  'Job seekers refining summaries, skills, and cover letters',
  'Experienced professionals updating leadership achievements',
  'Career changers highlighting transferable strengths',
  'Freelancers & consultants sharing clean portfolios',
  'International applicants adapting paper size and date formats',
];

export function AboutPage() {
  useSeo({
    title: 'About RajResumeBox — Resume Builder, CV Maker & Career Tools',
    description:
      'Learn about RajResumeBox, part of RajToolBox Network founded by Raj Singh Sengar (B.Sc. Physics). Explore our mission, career tools, privacy-first approach, and contact details.',
    canonicalPath: '/about',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About RajResumeBox', path: '/about' },
    ],
  });

  return (
    <div className="pb-20 animate-page-enter">
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-violet-300/80"
          >
            <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1E1B4B] dark:text-white font-bold">About RajResumeBox</span>
          </nav>

          <div className="mt-6 max-w-3xl space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
              RajResumeBox &middot; Part of RajToolBox Network
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white leading-tight">
              About RajResumeBox
            </h1>
            <p className="text-sm sm:text-base text-[#475569] dark:text-violet-200/85 leading-relaxed">
              RajResumeBox is a specialized online platform focused on helping students, freshers, job seekers, and professionals create resumes, build CVs, improve professional documents, and access useful career development tools.
            </p>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-violet-200/80 leading-relaxed">
              The platform aims to make professional document creation easier through practical online utilities and accessible career resources.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/resume-builder"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold bg-gradient-to-r from-[#FB923C] to-[#EA580C] text-white shadow-orange-cta hover:brightness-105 transition"
              >
                <span>Open Resume Builder</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/tools"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold border border-violet-200 dark:border-violet-700 bg-white dark:bg-[#191638] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9] transition"
              >
                <span>Browse All {TOOLS.length} Tools</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-10">
        {/* Core Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 shadow-soft-purple space-y-3">
            <span className="w-11 h-11 rounded-2xl bg-[#EDE9FE] dark:bg-[#6D28D9]/25 text-[#6D28D9] dark:text-[#C4B5FD] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white">
              Resume &amp; CV Creation
            </h2>
            <p className="text-sm text-[#64748B] dark:text-violet-200/80 leading-relaxed">
              Structured builders, preset templates, cover letters, and selectable-text PDF export — including country-specific formatting inside relevant tools.
            </p>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 shadow-soft-purple space-y-3">
            <span className="w-11 h-11 rounded-2xl bg-[#FFF7ED] dark:bg-[#F97316]/20 text-[#F97316] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white">
              Privacy-First Browser Tools
            </h2>
            <p className="text-sm text-[#64748B] dark:text-violet-200/80 leading-relaxed">
              Your personal contact information, experience drafts, and saved tools remain locally inside your browser without mandatory account registration.
            </p>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 shadow-soft-purple space-y-3">
            <span className="w-11 h-11 rounded-2xl bg-[#ECFDF5] dark:bg-[#10B981]/20 text-[#059669] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white">
              Honest Expectations
            </h2>
            <p className="text-sm text-[#64748B] dark:text-violet-200/80 leading-relaxed">
              We focus on practical structure, clarity, and helpful educational guides. We never promise guaranteed job placement, guaranteed ATS selection, or guaranteed interviews.
            </p>
          </div>
        </div>

        {/* Who Can Use It & Career Productivity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
              <Users className="w-4 h-4" />
              <span>Who Can Use It</span>
            </div>
            <h2 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
              Built for Every Stage of Your Career
            </h2>
            <ul className="space-y-2.5 text-sm text-[#475569] dark:text-violet-200/85">
              {WHO_CAN_USE.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#6D28D9] mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-[#C4B5FD]">
              <Layers className="w-4 h-4" />
              <span>Why RajResumeBox Exists</span>
            </div>
            <h2 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
              Practical Tools Without Unnecessary Barriers
            </h2>
            <p className="text-sm text-[#64748B] dark:text-violet-200/85 leading-relaxed">
              Many job seekers run into paywalls right when exporting a resume, or juggle cluttered editors to write a simple cover letter or prepare interview answers. RajResumeBox brings {TOOLS.length} browser-local resume, CV, cover letter, optimization, and interview preparation utilities together alongside 12 practical educational guide topics.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/guides"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold bg-[#EDE9FE] dark:bg-[#6D28D9]/25 text-[#6D28D9] dark:text-[#C4B5FD] hover:bg-[#6D28D9] hover:text-white transition"
              >
                <span>Read Career Guides</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold border border-violet-200 dark:border-violet-700 text-[#1E1B4B] dark:text-white hover:border-[#6D28D9] transition"
              >
                <span>Explore Categories</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Founder & Parent Network Card */}
        <div className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-3 flex justify-center md:justify-start">
            <Link
              to="/about-founder/"
              className="block w-36 sm:w-40 aspect-[4/5] rounded-2xl overflow-hidden border-2 border-violet-200 dark:border-violet-700 shadow-md"
            >
              <img
                src={FOUNDER_PHOTO}
                alt="Raj Singh Sengar — Founder of RajToolBox Network"
                className="w-full h-full object-cover object-top"
              />
            </Link>
          </div>
          <div className="md:col-span-9 space-y-3 text-center md:text-left">
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
              <Globe className="w-3.5 h-3.5" />
              <span>Founder &amp; Parent Network</span>
            </p>
            <h2 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
              Raj Singh Sengar &middot; {PARENT_NETWORK.name}
            </h2>
            <p className="text-sm text-[#64748B] dark:text-violet-200/85 leading-relaxed">
              RajResumeBox (<span className="font-mono text-xs">www.rajresumebox.online</span>) is part of the{' '}
              <strong className="text-[#1E1B4B] dark:text-white">{PARENT_NETWORK.name}</strong> ({PARENT_NETWORK.websiteName}), founded by{' '}
              <strong className="text-[#1E1B4B] dark:text-white">Raj Singh Sengar</strong> (B.Sc. Physics).
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
              <Link
                to="/about-founder/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold text-white bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] shadow-purple-cta hover:brightness-105 transition"
              >
                <span>About the Founder</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={PARENT_NETWORK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold border border-violet-200 dark:border-violet-700 bg-[#F8F7FF] dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9] transition"
              >
                <span>Visit {PARENT_NETWORK.websiteName}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={`mailto:${PARENT_NETWORK.contactEmail}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#6D28D9] dark:text-[#C4B5FD] hover:underline"
              >
                <Mail className="w-4 h-4 text-[#F97316]" />
                <span>{PARENT_NETWORK.contactEmail}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

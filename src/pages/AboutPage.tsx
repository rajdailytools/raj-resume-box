import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Layers, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { TOOLS } from '../data/tools';

const ABOUT_IMAGE = '/src/assets/images/ats_document_review_1796701792936.jpg';

export function AboutPage() {
  const [imgError, setImgError] = useState(false);

  useSeo({
    title: 'About RajResumeBox — Part of RajToolBox Network',
    description:
      'Learn about RajResumeBox, founded by Raj Singh Sengar under the RajToolBox Network to provide free, privacy-focused online resume, CV, and career tools.',
    canonicalPath: '/about',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
  });

  return (
    <div className="pb-16">
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
            <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1E1B4B] dark:text-white font-semibold">About Us</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                RajToolBox Network
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
                Practical Career Document Tools Built for Privacy and Clarity
              </h1>
              <p className="text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
                RajResumeBox is part of the <strong className="text-[#172033] dark:text-[#F8FAFC]">RajToolBox Network</strong>, created to provide easy-to-use online resume, CV, cover letter, and career preparation tools for students, fresh graduates, researchers, and experienced professionals.
              </p>
              <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                Founded by <strong className="text-[#172033] dark:text-[#F8FAFC]">Raj Singh Sengar</strong>, RajResumeBox removes subscription friction, confusing clutter, and unnecessary server uploads so job seekers can craft clear, structured documents directly inside their browser.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/tools/resume-builder"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold bg-gradient-to-r from-[#FB923C] to-[#EA580C] text-white shadow-orange-cta hover:brightness-105"
                >
                  <span>Open Resume Builder</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold border border-violet-200 dark:border-violet-800 bg-white dark:bg-[#191638] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9]"
                >
                  <span>Browse All {TOOLS.length} Tools</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0B1535]">
                {!imgError ? (
                  <img
                    src={ABOUT_IMAGE}
                    alt="Printed structured curriculum vitae document on a minimalist desk beside a dark navy laptop and purple notebook"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-72 sm:h-80 object-cover"
                  />
                ) : (
                  <div className="w-full h-72 sm:h-80 bg-gradient-to-br from-[#172554] to-[#6D4AFF] flex items-center justify-center p-8 text-white">
                    <p className="text-lg font-bold">RajResumeBox · RajToolBox Network</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6">
            <Lock className="w-6 h-6 text-[#6D4AFF] dark:text-[#A78BFA]" />
            <h2 className="mt-4 text-lg font-bold text-[#172033] dark:text-[#F8FAFC]">
              Local-First Privacy
            </h2>
            <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
              Your personal contact info, employment records, and uploaded files remain inside your
              browser tab. We do not harvest resumes or store private applicant profiles on remote
              servers.
            </p>
          </div>

          <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6">
            <Layers className="w-6 h-6 text-[#6D4AFF] dark:text-[#A78BFA]" />
            <h2 className="mt-4 text-lg font-bold text-[#172033] dark:text-[#F8FAFC]">
              Consistent RajToolBox Craft
            </h2>
            <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
              Every tool shares predictable navigation, responsive forms, clear validation, and
              light/dark themes so you spend your time refining your career story instead of
              fighting software.
            </p>
          </div>

          <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6">
            <ShieldCheck className="w-6 h-6 text-[#6D4AFF] dark:text-[#A78BFA]" />
            <h2 className="mt-4 text-lg font-bold text-[#172033] dark:text-[#F8FAFC]">
              Honest Expectations
            </h2>
            <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
              We never publish fabricated user counts, fake testimonials, or misleading ATS pass
              guarantees. Our tools focus on transparent, practical document quality.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA]">
              <Sparkles className="w-4 h-4" />
              <span>Founder &amp; Network</span>
            </div>
            <h2 className="text-xl font-bold text-[#172033] dark:text-[#F8FAFC]">
              Founded by Raj Singh Sengar
            </h2>
            <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
              RajResumeBox (<span className="font-mono text-xs">rajresumebox.online</span>) operates
              as a specialized career platform inside the RajToolBox Network. Have a suggestion for a
              new template or tool improvement? Reach out via our Contact page.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95 whitespace-nowrap shrink-0"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

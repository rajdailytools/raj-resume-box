import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { TOOLS } from '../data/tools';

interface LegalLayoutProps {
  title: string;
  subtitle: string;
  canonicalPath: string;
  seoTitle: string;
  seoDescription: string;
  children: React.ReactNode;
}

function LegalPageShell({
  title,
  subtitle,
  canonicalPath,
  seoTitle,
  seoDescription,
  children,
}: LegalLayoutProps) {
  useSeo({
    title: seoTitle,
    description: seoDescription,
    canonicalPath,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: title, path: canonicalPath },
    ],
  });

  return (
    <div className="pb-16">
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
            <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1E1B4B] dark:text-white font-semibold">{title}</span>
          </nav>
          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
            {title}
          </h1>
          <p className="mt-2 text-sm text-[#64748B] dark:text-violet-200/80">{subtitle}</p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 space-y-7 text-sm text-[#172033] dark:text-slate-200 leading-relaxed">
          {children}
        </div>
      </article>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      title="Privacy Policy"
      subtitle="Effective 2026 · RajResumeBox (rajresumebox.online) · RajToolBox Network"
      canonicalPath="/privacy-policy"
      seoTitle="Privacy Policy | RajResumeBox"
      seoDescription="Learn how RajResumeBox protects your privacy with client-side browser processing for resumes, CVs, cover letters, and uploaded files."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">
          1. Local Browser-First Processing
        </h2>
        <p className="text-[#64748B] dark:text-slate-300">
          RajResumeBox is designed so that all {TOOLS.length} resume, CV, cover letter, ATS checking, formatting,
          planning, and career writing tools operate directly inside your web browser. Personal details
          you type into builders, as well as resume files you select inside the checkers, are processed
          locally in memory and are not transmitted to external servers by RajResumeBox.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">
          2. Local Browser Storage (localStorage)
        </h2>
        <p className="text-[#64748B] dark:text-slate-300">
          To improve usability, RajResumeBox uses your browser&apos;s{' '}
          <code className="font-mono text-xs">localStorage</code> solely to remember your light/dark
          theme preference, bookmarked favorite tools, optional country preference, and local builder
          drafts on your own device. You can clear drafts at any time using the Reset button inside
          each tool or through your browser site data controls.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">
          3. No Sale or Sharing of Personal Career Data
        </h2>
        <p className="text-[#64748B] dark:text-slate-300">
          Because we do not collect or store your resumes, contact details, or employment histories
          on a backend database, RajResumeBox does not sell, rent, or distribute user document
          content to recruiters, advertisers, or third parties.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">
          4. Hosting &amp; Standard Infrastructure Logs
        </h2>
        <p className="text-[#64748B] dark:text-slate-300">
          Static site hosting providers (such as Vercel) may record standard HTTP access metadata
          such as IP address, user agent, and requested URLs for security and network reliability.
          Google Fonts may also receive standard browser font requests when loading typography.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">
          5. Contact Regarding Privacy
        </h2>
        <p className="text-[#64748B] dark:text-slate-300">
          If you have questions about this Privacy Policy, please reach out through our{' '}
          <Link to="/contact" className="font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline">
            Contact Us
          </Link>{' '}
          page.
        </p>
      </section>
    </LegalPageShell>
  );
}

export function DisclaimerPage() {
  return (
    <LegalPageShell
      title="Disclaimer"
      subtitle="Important limitations and usage notices for RajResumeBox career tools"
      canonicalPath="/disclaimer"
      seoTitle="Disclaimer | RajResumeBox"
      seoDescription="Read the official RajResumeBox disclaimer covering ATS checking limitations, career document guidance, and user responsibility."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">
          1. General Career Information
        </h2>
        <p className="text-[#64748B] dark:text-slate-300">
          All templates, writing suggestions, examples, and builders on RajResumeBox
          (rajresumebox.online) are provided for general career preparation and educational
          convenience. Using these tools does not guarantee job interviews, employment offers,
          university admissions, or scholarship awards.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">
          2. ATS Resume Checker Limitations
        </h2>
        <p className="text-[#64748B] dark:text-slate-300">
          Our local ATS Resume Checker inspects general formatting best practices, standard section
          headings, and literal keyword overlap against a job description you provide. Employers
          operate diverse proprietary Applicant Tracking Systems with custom scoring rules;
          RajResumeBox does not claim to replicate any specific employer&apos;s ATS software or
          guarantee passing automated screening.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">
          3. Accuracy &amp; Verification
        </h2>
        <p className="text-[#64748B] dark:text-slate-300">
          You are solely responsible for reviewing, verifying, and editing all generated resumes,
          CVs, cover letters, and reference drafts before submitting them to employers, recruiters,
          or institutions. Ensure every date, credential, skill, and achievement accurately reflects
          your real background.
        </p>
      </section>
    </LegalPageShell>
  );
}

export function TermsPage() {
  return (
    <LegalPageShell
      title="Terms & Conditions"
      subtitle="Terms governing your use of RajResumeBox (RajToolBox Network)"
      canonicalPath="/terms-and-conditions"
      seoTitle="Terms & Conditions | RajResumeBox"
      seoDescription="Review the Terms and Conditions for using the free online resume, CV, cover letter, and career document tools on RajResumeBox."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">
          1. Acceptance of Terms
        </h2>
        <p className="text-[#64748B] dark:text-slate-300">
          By accessing or using RajResumeBox (rajresumebox.online), operated as part of the
          RajToolBox Network by Founder Raj Singh Sengar, you agree to these Terms and Conditions.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">
          2. Ownership of Your Documents
        </h2>
        <p className="text-[#64748B] dark:text-slate-300">
          You retain full ownership of all personal resumes, CVs, letters, bios, and documents you
          create or export using RajResumeBox. You may freely use, print, and submit your exported
          documents for personal career, academic, and employment applications.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">
          3. Acceptable Use
        </h2>
        <p className="text-[#64748B] dark:text-slate-300">
          You agree not to misuse the website, attempt unauthorized scraping or disruption, or
          republish the RajResumeBox brand identity and source interface as your own competing
          service without prior written permission.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">
          4. Service Availability &amp; Warranty
        </h2>
        <p className="text-[#64748B] dark:text-slate-300">
          RajResumeBox is provided free of charge on an &ldquo;as-is&rdquo; and
          &ldquo;as-available&rdquo; basis. While we strive to keep every tool accurate and fast,
          we recommend keeping local backups of important career documents.
        </p>
      </section>
    </LegalPageShell>
  );
}

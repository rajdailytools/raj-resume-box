import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, ExternalLink, Info, Mail, Send } from 'lucide-react';
import {
  CopyActionButton,
  FormField,
  TextAreaInput,
  TextInput,
} from '../components/FormPrimitives';
import { PARENT_NETWORK } from '../data/network';
import { useSeo } from '../hooks/useSeo';

interface ContactFormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_CONTACT: ContactFormState = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedDraft, setPreparedDraft] = useState<string>('');

  useSeo({
    title: 'Contact RajResumeBox — Get in Touch | RajToolBox Network',
    description:
      'Have questions, suggestions, feedback, or collaboration ideas? Contact RajResumeBox and founder Raj Singh Sengar at rajdailytools@gmail.com.',
    canonicalPath: '/contact',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const draft = [
      `Subject: ${form.subject.trim()}`,
      `From: ${form.fullName.trim()} (${form.email.trim()})`,
      '',
      form.message.trim(),
    ].join('\n');
    setPreparedDraft(draft);
  };

  const mailtoUrl = preparedDraft
    ? `mailto:${PARENT_NETWORK.contactEmail}?subject=${encodeURIComponent(
        `[RajResumeBox] ${form.subject.trim()}`
      )}&body=${encodeURIComponent(preparedDraft)}`
    : `mailto:${PARENT_NETWORK.contactEmail}`;

  return (
    <div className="pb-20 animate-page-enter">
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-violet-300/80"
          >
            <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1E1B4B] dark:text-white font-bold">Contact</span>
          </nav>

          <div className="mt-4 max-w-3xl space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
              RajResumeBox &middot; RajToolBox Network
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
              Get in Touch
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-violet-200/85 leading-relaxed">
              Have questions, suggestions, feedback, or collaboration ideas? We would love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-4 flex items-start gap-3 shadow-sm">
            <Info className="w-4 h-4 text-[#6D28D9] dark:text-[#A78BFA] shrink-0 mt-0.5" />
            <p className="text-xs text-[#64748B] dark:text-violet-200/80 leading-relaxed">
              <strong className="text-[#1E1B4B] dark:text-white">Honest Delivery Notice:</strong>{' '}
              This static frontend does not have an automated backend mail server connected. Submitting validates your message and prepares an email draft ready to send directly to{' '}
              <a
                href={`mailto:${PARENT_NETWORK.contactEmail}`}
                className="font-bold text-[#6D28D9] dark:text-[#C4B5FD] hover:underline"
              >
                {PARENT_NETWORK.contactEmail}
              </a>{' '}
              via your mail app.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 space-y-5 shadow-soft-purple"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Full Name" htmlFor="ct-name" required error={errors.fullName}>
                <TextInput
                  id="ct-name"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Your full name"
                />
              </FormField>
              <FormField label="Email Address" htmlFor="ct-email" required error={errors.email}>
                <TextInput
                  id="ct-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                />
              </FormField>
            </div>

            <FormField label="Subject" htmlFor="ct-subject" required error={errors.subject}>
              <TextInput
                id="ct-subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="e.g. Tool Suggestion, Bug Report, Collaboration"
              />
            </FormField>

            <FormField label="Message" htmlFor="ct-msg" required error={errors.message}>
              <TextAreaInput
                id="ct-msg"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your question, feedback, or collaboration details..."
              />
            </FormField>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-extrabold bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white shadow-purple-cta hover:brightness-105 transition"
              >
                <Send className="w-4 h-4" />
                <span>Submit &amp; Prepare Email</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setForm(INITIAL_CONTACT);
                  setErrors({});
                  setPreparedDraft('');
                }}
                className="px-4 py-2.5 rounded-full text-sm font-semibold border border-violet-200 dark:border-violet-700 text-[#64748B] dark:text-violet-300 hover:border-[#6D28D9]"
              >
                Reset
              </button>
            </div>
          </form>

          {preparedDraft && (
            <div className="rounded-3xl bg-white dark:bg-[#191638] border border-[#6D28D9]/50 dark:border-[#A78BFA]/50 p-6 space-y-4 shadow-soft-purple">
              <div>
                <h2 className="text-sm font-extrabold text-[#1E1B4B] dark:text-white">
                  Email Draft Ready (Not Yet Sent)
                </h2>
                <p className="mt-1 text-xs text-[#64748B] dark:text-violet-200/80">
                  Click below to open this pre-filled message in your email app addressed to{' '}
                  <strong>{PARENT_NETWORK.contactEmail}</strong>, or copy it directly.
                </p>
              </div>
              <pre className="rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/70 p-4 text-xs font-sans whitespace-pre-wrap text-[#1E1B4B] dark:text-violet-100">
                {preparedDraft}
              </pre>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-extrabold bg-gradient-to-r from-[#FB923C] to-[#EA580C] text-white shadow-orange-cta hover:brightness-105"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open in Email App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <CopyActionButton text={preparedDraft} label="Copy Message" />
              </div>
            </div>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 space-y-4 shadow-soft-purple">
            <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
              Direct Contact Information
            </h2>
            <a
              href={`mailto:${PARENT_NETWORK.contactEmail}`}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 hover:border-[#6D28D9] transition-colors"
            >
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6D28D9] to-[#A78BFA] text-white flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-violet-300/75">
                  Official Email
                </p>
                <p className="text-sm font-extrabold text-[#1E1B4B] dark:text-white truncate">
                  {PARENT_NETWORK.contactEmail}
                </p>
              </div>
            </a>

            <dl className="space-y-2.5 text-sm pt-1">
              <div>
                <dt className="text-xs text-[#64748B] dark:text-violet-300/75">Platform</dt>
                <dd className="font-bold text-[#1E1B4B] dark:text-white">
                  RajResumeBox (www.rajresumebox.online)
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B] dark:text-violet-300/75">Parent Network</dt>
                <dd className="font-bold text-[#1E1B4B] dark:text-white">
                  <a
                    href={PARENT_NETWORK.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#6D28D9] dark:text-[#C4B5FD] hover:underline"
                  >
                    {PARENT_NETWORK.name} ({PARENT_NETWORK.websiteName})
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B] dark:text-violet-300/75">Founder</dt>
                <dd className="font-bold text-[#1E1B4B] dark:text-white">
                  <Link
                    to="/about-founder/"
                    className="inline-flex items-center gap-1 hover:text-[#6D28D9] dark:hover:text-[#C4B5FD]"
                  >
                    <span>Raj Singh Sengar (B.Sc. Physics)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </section>
    </div>
  );
}

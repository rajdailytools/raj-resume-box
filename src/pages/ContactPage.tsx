import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ExternalLink, Info, Mail, Send } from 'lucide-react';
import {
  CopyActionButton,
  FormField,
  SelectInput,
  TextAreaInput,
  TextInput,
} from '../components/FormPrimitives';
import { useSeo } from '../hooks/useSeo';

interface ContactFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const INITIAL_CONTACT: ContactFormState = {
  name: '',
  email: '',
  topic: 'Tool Feedback / Suggestion',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedDraft, setPreparedDraft] = useState<string>('');

  useSeo({
    title: 'Contact RajResumeBox — Feedback & Support',
    description:
      'Get in touch with RajResumeBox (RajToolBox Network) for tool feedback, bug reports, or integration inquiries.',
    canonicalPath: '/contact',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const draft = [
      `Topic: ${form.topic}`,
      `From: ${form.name.trim()} (${form.email.trim()})`,
      '',
      form.message.trim(),
    ].join('\n');
    setPreparedDraft(draft);
  };

  const mailtoUrl = preparedDraft
    ? `mailto:contact@rajresumebox.online?subject=${encodeURIComponent(
        `[RajResumeBox] ${form.topic}`
      )}&body=${encodeURIComponent(preparedDraft)}`
    : '#';

  return (
    <div className="pb-16">
      <section className="hero-lavender-bg border-b border-violet-100/90 dark:border-violet-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
            <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-[#A78BFA]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1E1B4B] dark:text-white font-semibold">Contact Us</span>
          </nav>

          <div className="mt-4 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
              Contact RajResumeBox
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
              Share feedback, report a formatting bug, or suggest a new career tool for the
              RajToolBox Network.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-4 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#6D4AFF] dark:text-[#A78BFA] shrink-0 mt-0.5" />
            <p className="text-xs text-[#64748B] dark:text-slate-300 leading-relaxed">
              <strong className="text-[#172033] dark:text-[#F8FAFC]">
                Frontend-Only Form Notice:
              </strong>{' '}
              This static deployment does not have a live backend mail transport configured yet.
              Submitting the form validates your details and prepares a ready-to-send email draft
              that you can open in your mail client or copy—it does not falsely claim delivery.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Your Name" htmlFor="ct-name" required error={errors.name}>
                <TextInput
                  id="ct-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Full name"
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

            <FormField label="Inquiry Topic" htmlFor="ct-topic">
              <SelectInput
                id="ct-topic"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
              >
                <option value="Tool Feedback / Suggestion">Tool Feedback / Suggestion</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Partnership / RajToolBox Network">
                  Partnership / RajToolBox Network
                </option>
                <option value="Privacy & Legal Question">Privacy &amp; Legal Question</option>
              </SelectInput>
            </FormField>

            <FormField label="Message" htmlFor="ct-msg" required error={errors.message}>
              <TextAreaInput
                id="ct-msg"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your question, feedback, or issue details..."
              />
            </FormField>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white shadow-purple-cta hover:brightness-105"
              >
                <Send className="w-4 h-4" />
                <span>Prepare Message Draft</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setForm(INITIAL_CONTACT);
                  setErrors({});
                  setPreparedDraft('');
                }}
                className="px-4 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-slate-700 text-[#64748B]"
              >
                Reset
              </button>
            </div>
          </form>

          {preparedDraft && (
            <div className="rounded-xl bg-white dark:bg-[#151F33] border border-[#6D4AFF]/50 dark:border-[#A78BFA]/50 p-6 space-y-4">
              <div>
                <h2 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                  Message Draft Ready (Not Yet Sent)
                </h2>
                <p className="mt-1 text-xs text-[#64748B] dark:text-slate-300">
                  No backend mail server is connected to this form. Click below to send this draft
                  through your default email app or copy it directly.
                </p>
              </div>
              <pre className="rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 p-4 text-xs font-sans whitespace-pre-wrap text-[#172033] dark:text-slate-200">
                {preparedDraft}
              </pre>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open in Email Client</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <CopyActionButton text={preparedDraft} label="Copy Message" />
              </div>
            </div>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-5">
          <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 space-y-3">
            <h2 className="text-base font-bold text-[#172033] dark:text-[#F8FAFC]">
              Brand Information
            </h2>
            <dl className="space-y-2 text-sm">
              <div>
                <dt className="text-xs text-[#64748B]">Website</dt>
                <dd className="font-semibold text-[#172033] dark:text-[#F8FAFC]">
                  rajresumebox.online
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">Parent Brand</dt>
                <dd className="font-semibold text-[#172033] dark:text-[#F8FAFC]">
                  RajToolBox Network
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">Founder</dt>
                <dd className="font-semibold text-[#172033] dark:text-[#F8FAFC]">
                  Raj Singh Sengar
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 space-y-4">
            <h2 className="text-base font-bold text-[#172033] dark:text-[#F8FAFC]">
              Connecting a Real Email Service on Vercel
            </h2>
            <p className="text-xs text-[#64748B] dark:text-slate-300 leading-relaxed">
              When deploying RajResumeBox on Vercel, connect this contact form to a real email
              delivery service using one of these production options:
            </p>
            <ol className="space-y-3 text-xs text-[#172033] dark:text-slate-200 list-decimal pl-4 leading-relaxed">
              <li>
                <strong>Formspree (Fastest, No Backend Code):</strong> Create a form endpoint at
                Formspree, add{' '}
                <code className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#0B1220]">
                  VITE_FORMSPREE_ENDPOINT
                </code>{' '}
                in Vercel Environment Variables, and POST the JSON payload via{' '}
                <code className="font-mono text-[11px]">fetch()</code>.
              </li>
              <li>
                <strong>Resend + Vercel Serverless Function:</strong> Add an{' '}
                <code className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#0B1220]">
                  /api/contact.ts
                </code>{' '}
                route with your server-side{' '}
                <code className="font-mono text-[11px]">RESEND_API_KEY</code> stored privately in
                Vercel Secrets (never exposed to browser code).
              </li>
              <li>
                <strong>EmailJS:</strong> Configure a verified email template and pass your public
                service/template keys via environment variables.
              </li>
            </ol>
          </div>
        </aside>
      </section>
    </div>
  );
}

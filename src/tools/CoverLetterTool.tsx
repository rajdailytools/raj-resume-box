import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  DocumentActionBar,
  FormField,
  SelectInput,
  TextAreaInput,
  TextInput,
} from '../components/FormPrimitives';
import { downloadPlainLetterPdf, downloadTextFile } from '../utils/exportUtils';
import { CountryFlag } from '../components/CountryFlag';
import {
  COUNTRY_RESUME_CONFIGS,
  getCountryResumeConfig,
} from '../features/resumeBuilder/countryConfigs';
import type { CountryCodeSlug } from '../features/resumeBuilder/types';

function formatDateForCountry(slug: CountryCodeSlug): string {
  const now = new Date();
  if (slug === 'usa' || slug === 'canada') {
    return now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }
  if (slug === 'japan') {
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}/${m}/${d}`;
  }
  return now.toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
}

function getClosingForCountry(slug: CountryCodeSlug, hiringManager: string): string {
  const isCommonwealth = ['uk', 'india', 'australia', 'singapore'].includes(slug);
  if (isCommonwealth) {
    return hiringManager.trim() ? 'Yours sincerely,' : 'Yours faithfully,';
  }
  return 'Sincerely,';
}

type CoverTone = 'professional' | 'enthusiastic' | 'executive' | 'concise';
type ExpLevel = 'fresher' | 'mid' | 'senior' | 'career-change';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  date: string;
  hiringManager: string;
  companyName: string;
  jobTitle: string;
  experienceLevel: ExpLevel;
  skills: string;
  achievement: string;
  companyReason: string;
  tone: CoverTone;
}

const INITIAL_STATE: FormState = {
  fullName: 'Ananya Verma',
  email: 'ananya.verma@example.com',
  phone: '+91 98765 44110',
  location: 'Bengaluru, India',
  date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
  hiringManager: 'Hiring Team',
  companyName: 'FinBridge Systems',
  jobTitle: 'Product Designer',
  experienceLevel: 'mid',
  skills: 'design systems, user research, Figma prototyping, accessibility audits',
  achievement:
    'redesigned the onboarding flow for 80,000 monthly users, increasing self-serve activation by 27%',
  companyReason:
    'your commitment to clear, transparent financial workflows for small businesses',
  tone: 'professional',
};

function generateLetter(form: FormState, countrySlug: CountryCodeSlug = 'india'): string {
  const salutation = form.hiringManager.trim()
    ? `Dear ${form.hiringManager.trim()},`
    : `Dear Hiring Team at ${form.companyName.trim()},`;

  const skillsList = form.skills
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const formattedSkills =
    skillsList.length > 1
      ? `${skillsList.slice(0, -1).join(', ')}, and ${skillsList[skillsList.length - 1]}`
      : skillsList[0] || 'cross-functional execution';

  const openerByTone: Record<CoverTone, string> = {
    professional: `I am writing to express my strong interest in the ${form.jobTitle} position at ${form.companyName}.`,
    enthusiastic: `I was thrilled to see the opening for ${form.jobTitle} at ${form.companyName} and would love to bring my hands-on expertise to your team.`,
    executive: `Please accept this letter as my application for the ${form.jobTitle} leadership opportunity at ${form.companyName}.`,
    concise: `I am applying for the ${form.jobTitle} role at ${form.companyName}, bringing practical strength in ${formattedSkills}.`,
  };

  const levelSentence: Record<ExpLevel, string> = {
    fresher: `As an early-career candidate with strong academic grounding and applied project experience in ${formattedSkills}, I focus on delivering clean, reliable work from day one.`,
    mid: `Across my professional career, I have built deep capability in ${formattedSkills}, collaborating closely with stakeholders to ship dependable outcomes.`,
    senior: `Over the course of my senior career, I have led high-visibility initiatives spanning ${formattedSkills}, mentoring teams while staying accountable for measurable business results.`,
    'career-change': `As I transition into ${form.jobTitle}, I combine transferable analytical discipline with dedicated mastery of ${formattedSkills} to offer a fresh, structured perspective.`,
  };

  const achievementPara = form.achievement.trim()
    ? `A highlight of my recent work is when I ${form.achievement.trim().replace(/\.$/, '')}. This experience taught me how to balance user priorities with clear delivery timelines—an approach I would bring directly to ${form.companyName}.`
    : `In my previous roles, I consistently translated complex goals into organized execution plans while maintaining strong communication across technical and non-technical teams.`;

  const motivationPara = form.companyReason.trim()
    ? `I am particularly drawn to ${form.companyName} because of ${form.companyReason.trim().replace(/\.$/, '')}. I would welcome the opportunity to contribute my background in ${formattedSkills} to support your upcoming roadmap.`
    : `I have followed ${form.companyName}’s work closely and would welcome the chance to contribute my skills in ${formattedSkills} toward your team’s goals.`;

  const closingLine =
    form.tone === 'concise'
      ? `Thank you for reviewing my application. I look forward to discussing how I can contribute to ${form.companyName}.`
      : `Thank you for your time and consideration. I have enclosed my resume with further details of my background and would welcome the opportunity to discuss how I can support ${form.companyName} in an interview.`;

  const contactHeader = [form.location, form.phone, form.email].filter(Boolean).join(' | ');

  return [
    form.fullName.trim(),
    contactHeader,
    '',
    form.date.trim(),
    '',
    form.hiringManager.trim() || 'Hiring Manager',
    form.companyName.trim(),
    '',
    salutation,
    '',
    `${openerByTone[form.tone]} ${form.tone === 'concise' ? '' : levelSentence[form.experienceLevel]}`.trim(),
    '',
    achievementPara,
    '',
    motivationPara,
    '',
    closingLine,
    '',
    getClosingForCountry(countrySlug, form.hiringManager),
    form.fullName.trim(),
  ].join('\n');
}

export function CoverLetterTool() {
  const [selectedCountry, setSelectedCountry] = useState<CountryCodeSlug>('india');
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [output, setOutput] = useState<string>(() => generateLetter(INITIAL_STATE, 'india'));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const activeCountry = getCountryResumeConfig(selectedCountry) || COUNTRY_RESUME_CONFIGS[0];

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.companyName.trim()) nextErrors.companyName = 'Company name is required.';
    if (!form.jobTitle.trim()) nextErrors.jobTitle = 'Target job title is required.';
    if (!form.skills.trim()) nextErrors.skills = 'Please enter at least one relevant skill.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setOutput(generateLetter(form, selectedCountry));
  };

  const handleReset = () => {
    const blank: FormState = {
      ...INITIAL_STATE,
      fullName: '',
      email: '',
      phone: '',
      location: '',
      hiringManager: '',
      companyName: '',
      jobTitle: '',
      skills: '',
      achievement: '',
      companyReason: '',
    };
    setForm(blank);
    setOutput('');
    setErrors({});
  };

  const wordCount = output.trim() ? output.trim().split(/\s+/).length : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleGenerate}
        className="lg:col-span-5 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 space-y-4 no-print"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#172033] dark:text-[#F8FAFC]">
            Cover Letter Details
          </h2>
          <button
            type="button"
            onClick={() => {
              setForm(INITIAL_STATE);
              setOutput(generateLetter(INITIAL_STATE, selectedCountry));
              setErrors({});
            }}
            className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
          >
            Load sample
          </button>
        </div>

        <div className="rounded-lg bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/70 p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="cl-country" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E1B4B] dark:text-violet-100">
              <CountryFlag code={activeCountry.flagCode} className="w-4 h-3 rounded-[2px] shrink-0" />
              <span>Target Country Format</span>
            </label>
            <select
              id="cl-country"
              value={selectedCountry}
              onChange={(e) => {
                const next = e.target.value as CountryCodeSlug;
                setSelectedCountry(next);
                const nextForm = { ...form, date: formatDateForCountry(next) };
                setForm(nextForm);
                if (output) setOutput(generateLetter(nextForm, next));
              }}
              className="rounded-md border border-violet-200 dark:border-violet-700 bg-white dark:bg-[#191638] px-2.5 py-1 text-xs font-semibold text-[#1E1B4B] dark:text-white focus:border-[#6D28D9] focus:outline-none cursor-pointer"
            >
              {COUNTRY_RESUME_CONFIGS.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <p className="text-[11px] text-[#64748B] dark:text-violet-300/80 leading-relaxed">
            {activeCountry.defaultPaper} · {activeCountry.defaultDateFormat} · Closing: &ldquo;{getClosingForCountry(selectedCountry, form.hiringManager)}&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Full Name" htmlFor="cl-name" required error={errors.fullName}>
            <TextInput
              id="cl-name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="Your full name"
            />
          </FormField>
          <FormField label="Email" htmlFor="cl-email">
            <TextInput
              id="cl-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
          </FormField>
          <FormField label="Phone" htmlFor="cl-phone">
            <TextInput
              id="cl-phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+1 555 0199"
            />
          </FormField>
          <FormField label="Location" htmlFor="cl-loc">
            <TextInput
              id="cl-loc"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="City, Country"
            />
          </FormField>
          <FormField label="Job Title" htmlFor="cl-title" required error={errors.jobTitle}>
            <TextInput
              id="cl-title"
              value={form.jobTitle}
              onChange={(e) => setForm({ ...form, jobTitle: e.target.value })}
              placeholder="e.g. Product Designer"
            />
          </FormField>
          <FormField label="Company Name" htmlFor="cl-company" required error={errors.companyName}>
            <TextInput
              id="cl-company"
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              placeholder="e.g. FinBridge Systems"
            />
          </FormField>
          <FormField label="Hiring Manager" htmlFor="cl-mgr" hint="Optional">
            <TextInput
              id="cl-mgr"
              value={form.hiringManager}
              onChange={(e) => setForm({ ...form, hiringManager: e.target.value })}
              placeholder="e.g. Ms. Priya Nair"
            />
          </FormField>
          <FormField label="Date" htmlFor="cl-date">
            <TextInput
              id="cl-date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </FormField>
          <FormField label="Experience Stage" htmlFor="cl-exp">
            <SelectInput
              id="cl-exp"
              value={form.experienceLevel}
              onChange={(e) => setForm({ ...form, experienceLevel: e.target.value as ExpLevel })}
            >
              <option value="fresher">Fresher / Entry-Level</option>
              <option value="mid">Mid-Level Professional</option>
              <option value="senior">Senior / Leadership</option>
              <option value="career-change">Career Changer</option>
            </SelectInput>
          </FormField>
          <FormField label="Writing Tone" htmlFor="cl-tone">
            <SelectInput
              id="cl-tone"
              value={form.tone}
              onChange={(e) => setForm({ ...form, tone: e.target.value as CoverTone })}
            >
              <option value="professional">Professional</option>
              <option value="enthusiastic">Warm &amp; Enthusiastic</option>
              <option value="executive">Executive</option>
              <option value="concise">Concise</option>
            </SelectInput>
          </FormField>
        </div>

        <FormField label="Key Skills" htmlFor="cl-skills" required error={errors.skills}>
          <TextInput
            id="cl-skills"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
            placeholder="Comma-separated skills matching the job post"
          />
        </FormField>

        <FormField
          label="Standout Achievement"
          htmlFor="cl-ach"
          hint="Start with a past-tense verb"
        >
          <TextAreaInput
            id="cl-ach"
            rows={2}
            value={form.achievement}
            onChange={(e) => setForm({ ...form, achievement: e.target.value })}
            placeholder="e.g. led a migration that reduced checkout latency by 30%"
          />
        </FormField>

        <FormField label="Why This Company?" htmlFor="cl-reason">
          <TextAreaInput
            id="cl-reason"
            rows={2}
            value={form.companyReason}
            onChange={(e) => setForm({ ...form, companyReason: e.target.value })}
            placeholder="e.g. your focus on developer-first documentation and reliability"
          />
        </FormField>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95 transition-opacity"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Cover Letter</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-slate-700 text-[#64748B] hover:text-[#172033] dark:hover:text-white transition-colors"
          >
            Reset
          </button>
        </div>
      </form>

      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="text-xs text-[#64748B] dark:text-slate-400">
            Editable Cover Letter Preview &middot;{' '}
            <span className="font-mono tabular-nums font-medium text-[#172033] dark:text-slate-200">
              {wordCount} words
            </span>
          </div>
          <DocumentActionBar
            onCopyText={output}
            onDownloadPdf={() =>
              output &&
              downloadPlainLetterPdf(
                `Cover Letter — ${form.jobTitle || 'Application'}`,
                output,
                `${(form.fullName || 'cover-letter').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-cover-letter.pdf`
              )
            }
            onDownloadTxt={() =>
              output && downloadTextFile('cover-letter.txt', output)
            }
            onPrint={() => output && window.print()}
          />
        </div>

        <div className="print-only-container rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8">
          {output ? (
            <textarea
              aria-label="Editable cover letter preview"
              value={output}
              onChange={(e) => setOutput(e.target.value)}
              rows={24}
              className="w-full bg-transparent text-sm leading-relaxed text-[#172033] dark:text-slate-100 focus:outline-none resize-y font-sans"
            />
          ) : (
            <div className="py-16 text-center text-sm text-[#64748B]">
              Complete the required fields and click &ldquo;Generate Cover Letter&rdquo; to preview
              your personalized letter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

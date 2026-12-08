import { useState } from 'react';
import { FileSignature } from 'lucide-react';
import {
  DocumentActionBar,
  FormField,
  TextAreaInput,
  TextInput,
} from '../components/FormPrimitives';
import { downloadPlainLetterPdf, downloadTextFile } from '../utils/exportUtils';

interface ApplicationForm {
  applicantName: string;
  address: string;
  email: string;
  phone: string;
  date: string;
  recipientTitle: string;
  organization: string;
  orgAddress: string;
  positionTitle: string;
  vacancyRef: string;
  sourceFound: string;
  qualification: string;
  experienceSummary: string;
  availability: string;
  enclosures: string[];
}

const ENCLOSURE_OPTIONS = [
  'Updated Resume / Curriculum Vitae',
  'Academic Degree & Transcript Copies',
  'Professional Portfolio / Work Samples',
  'Reference Letters',
  'Relevant Certifications',
];

const SAMPLE_APPLICATION: ApplicationForm = {
  applicantName: 'Siddharth Tiwari',
  address: '42 Civil Lines, Lucknow, UP 226001',
  email: 'siddharth.tiwari@example.com',
  phone: '+91 98390 11224',
  date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
  recipientTitle: 'The Human Resources Manager',
  organization: 'National Urban Infrastructure Authority',
  orgAddress: 'Sector 18, Gurugram, Haryana 122015',
  positionTitle: 'Junior Civil Engineer',
  vacancyRef: 'INF-2026-084',
  sourceFound: 'your official careers portal',
  qualification: 'B.Tech in Civil Engineering (First Class with Distinction)',
  experienceSummary:
    'two years supervising structural quality checks, CAD site drawings, and contractor compliance on municipal highway projects',
  availability: 'within 15 days of selection',
  enclosures: ['Updated Resume / Curriculum Vitae', 'Academic Degree & Transcript Copies'],
};

function buildApplicationLetter(form: ApplicationForm): string {
  const refPart = form.vacancyRef.trim() ? ` (Ref: ${form.vacancyRef.trim()})` : '';
  const sourcePart = form.sourceFound.trim()
    ? ` advertised on ${form.sourceFound.trim()}`
    : '';

  const lines = [
    form.applicantName.trim(),
    form.address.trim(),
    [form.phone.trim(), form.email.trim()].filter(Boolean).join(' | '),
    '',
    form.date.trim(),
    '',
    'To,',
    form.recipientTitle.trim() || 'The Hiring Manager',
    form.organization.trim(),
    form.orgAddress.trim(),
    '',
    `Subject: Application for the Position of ${form.positionTitle.trim()}${refPart}`,
    '',
    'Dear Sir / Madam,',
    '',
    `With reference to the opening for the position of ${form.positionTitle.trim()}${sourcePart}, I respectfully submit my formal application for your consideration.`,
    '',
    `I hold a ${form.qualification.trim()}${
      form.experienceSummary.trim()
        ? ` and bring ${form.experienceSummary.trim().replace(/\.$/, '')}`
        : ''
    }. Throughout my academic and professional tenure, I have maintained high standards of accuracy, safety, and timely documentation.`,
    '',
    `I am confident that my technical training and disciplined work ethic align closely with the requirements of ${form.organization.trim()}. If selected, I am available to join ${
      form.availability.trim() || 'at your earliest convenience'
    } and would be pleased to attend an interview or technical assessment at a mutually suitable date.`,
    '',
    'Thank you for considering my application. Please find my supporting credentials enclosed below for your review.',
    '',
    'Yours faithfully,',
    '',
    form.applicantName.trim(),
  ];

  if (form.enclosures.length > 0) {
    lines.push('', 'Enclosures:');
    form.enclosures.forEach((enc, idx) => lines.push(`${idx + 1}. ${enc}`));
  }

  return lines.filter((line, idx, arr) => !(line === '' && arr[idx - 1] === '')).join('\n');
}

export function JobApplicationLetterTool() {
  const [form, setForm] = useState<ApplicationForm>(SAMPLE_APPLICATION);
  const [letter, setLetter] = useState<string>(() => buildApplicationLetter(SAMPLE_APPLICATION));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const toggleEnclosure = (item: string) => {
    setForm((prev) => ({
      ...prev,
      enclosures: prev.enclosures.includes(item)
        ? prev.enclosures.filter((x) => x !== item)
        : [...prev.enclosures, item],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.applicantName.trim()) nextErrors.applicantName = 'Applicant name is required.';
    if (!form.organization.trim()) nextErrors.organization = 'Organization name is required.';
    if (!form.positionTitle.trim()) nextErrors.positionTitle = 'Position title is required.';
    if (!form.qualification.trim()) nextErrors.qualification = 'Highest qualification is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setLetter(buildApplicationLetter(form));
  };

  const handleReset = () => {
    setForm({
      ...SAMPLE_APPLICATION,
      applicantName: '',
      address: '',
      email: '',
      phone: '',
      organization: '',
      orgAddress: '',
      positionTitle: '',
      vacancyRef: '',
      qualification: '',
      experienceSummary: '',
      enclosures: [],
    });
    setLetter('');
    setErrors({});
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 space-y-4 no-print"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#172033] dark:text-[#F8FAFC]">
            Formal Application Information
          </h2>
          <button
            type="button"
            onClick={() => {
              setForm(SAMPLE_APPLICATION);
              setLetter(buildApplicationLetter(SAMPLE_APPLICATION));
              setErrors({});
            }}
            className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
          >
            Load sample
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="Applicant Full Name"
            htmlFor="ja-name"
            required
            error={errors.applicantName}
          >
            <TextInput
              id="ja-name"
              value={form.applicantName}
              onChange={(e) => setForm({ ...form, applicantName: e.target.value })}
            />
          </FormField>
          <FormField label="Date" htmlFor="ja-date">
            <TextInput
              id="ja-date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </FormField>
          <FormField label="Email" htmlFor="ja-email">
            <TextInput
              id="ja-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </FormField>
          <FormField label="Phone" htmlFor="ja-phone">
            <TextInput
              id="ja-phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </FormField>
        </div>

        <FormField label="Your Mailing Address" htmlFor="ja-addr">
          <TextInput
            id="ja-addr"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </FormField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Recipient Title" htmlFor="ja-rec">
            <TextInput
              id="ja-rec"
              value={form.recipientTitle}
              onChange={(e) => setForm({ ...form, recipientTitle: e.target.value })}
            />
          </FormField>
          <FormField
            label="Organization Name"
            htmlFor="ja-org"
            required
            error={errors.organization}
          >
            <TextInput
              id="ja-org"
              value={form.organization}
              onChange={(e) => setForm({ ...form, organization: e.target.value })}
            />
          </FormField>
        </div>

        <FormField label="Organization Address" htmlFor="ja-org-addr">
          <TextInput
            id="ja-org-addr"
            value={form.orgAddress}
            onChange={(e) => setForm({ ...form, orgAddress: e.target.value })}
          />
        </FormField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="Advertised Position"
            htmlFor="ja-pos"
            required
            error={errors.positionTitle}
          >
            <TextInput
              id="ja-pos"
              value={form.positionTitle}
              onChange={(e) => setForm({ ...form, positionTitle: e.target.value })}
            />
          </FormField>
          <FormField label="Job Reference / ID" htmlFor="ja-ref" hint="Optional">
            <TextInput
              id="ja-ref"
              value={form.vacancyRef}
              onChange={(e) => setForm({ ...form, vacancyRef: e.target.value })}
            />
          </FormField>
          <FormField label="Where Listing Was Found" htmlFor="ja-src">
            <TextInput
              id="ja-src"
              value={form.sourceFound}
              onChange={(e) => setForm({ ...form, sourceFound: e.target.value })}
            />
          </FormField>
          <FormField label="Joining Availability" htmlFor="ja-avail">
            <TextInput
              id="ja-avail"
              value={form.availability}
              onChange={(e) => setForm({ ...form, availability: e.target.value })}
            />
          </FormField>
        </div>

        <FormField
          label="Highest Qualification"
          htmlFor="ja-qual"
          required
          error={errors.qualification}
        >
          <TextInput
            id="ja-qual"
            value={form.qualification}
            onChange={(e) => setForm({ ...form, qualification: e.target.value })}
          />
        </FormField>

        <FormField label="Relevant Experience Summary" htmlFor="ja-exp">
          <TextAreaInput
            id="ja-exp"
            rows={2}
            value={form.experienceSummary}
            onChange={(e) => setForm({ ...form, experienceSummary: e.target.value })}
          />
        </FormField>

        <fieldset className="space-y-2">
          <legend className="text-xs font-semibold text-[#172033] dark:text-slate-200">
            Enclosed Documents
          </legend>
          <div className="space-y-1.5">
            {ENCLOSURE_OPTIONS.map((item) => (
              <label
                key={item}
                className="flex items-center gap-2 text-xs text-[#172033] dark:text-slate-300 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={form.enclosures.includes(item)}
                  onChange={() => toggleEnclosure(item)}
                  className="rounded border-slate-300 text-[#6D4AFF] focus:ring-[#6D4AFF]"
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95 transition-opacity"
          >
            <FileSignature className="w-4 h-4" />
            <span>Generate Application Letter</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-slate-700 text-[#64748B]"
          >
            Reset
          </button>
        </div>
      </form>

      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3 no-print">
          <span className="text-xs font-medium text-[#64748B] dark:text-slate-400">
            Editable Formal Business Letter Preview
          </span>
          <DocumentActionBar
            onCopyText={letter}
            onDownloadPdf={() =>
              letter &&
              downloadPlainLetterPdf(
                'Formal Job Application Letter',
                letter,
                'job-application-letter.pdf'
              )
            }
            onDownloadTxt={() => letter && downloadTextFile('job-application-letter.txt', letter)}
            onPrint={() => letter && window.print()}
          />
        </div>

        <div className="print-only-container rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8">
          {letter ? (
            <textarea
              aria-label="Editable job application letter"
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
              rows={26}
              className="w-full bg-transparent text-sm leading-relaxed text-[#172033] dark:text-slate-100 focus:outline-none resize-y font-sans"
            />
          ) : (
            <div className="py-16 text-center text-sm text-[#64748B]">
              Fill in the required fields and generate your formal job application letter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

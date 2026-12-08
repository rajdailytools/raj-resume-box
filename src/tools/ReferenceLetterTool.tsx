import { useState } from 'react';
import { Award } from 'lucide-react';
import {
  DocumentActionBar,
  FormField,
  SelectInput,
  TextAreaInput,
  TextInput,
} from '../components/FormPrimitives';
import { downloadPlainLetterPdf, downloadTextFile } from '../utils/exportUtils';

type RefPurpose = 'employment' | 'graduate-school' | 'scholarship' | 'character';

interface ReferenceForm {
  recommenderName: string;
  recommenderTitle: string;
  recommenderOrg: string;
  recommenderEmail: string;
  recommenderPhone: string;
  date: string;
  recipientLine: string;
  candidateName: string;
  candidateRole: string;
  relationship: string;
  durationKnown: string;
  purpose: RefPurpose;
  targetOpportunity: string;
  strengths: string;
  concreteExample: string;
}

const SAMPLE_REFERENCE: ReferenceForm = {
  recommenderName: 'Rajeshwari Menon',
  recommenderTitle: 'Senior Engineering Manager',
  recommenderOrg: 'Crestline Digital Solutions',
  recommenderEmail: 'r.menon@crestlinedigital.example',
  recommenderPhone: '+91 98204 55678',
  date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
  recipientLine: 'To Whom It May Concern',
  candidateName: 'Meera Joshi',
  candidateRole: 'Senior Frontend Engineer',
  relationship: 'direct reporting manager',
  durationKnown: 'three years',
  purpose: 'employment',
  targetOpportunity: 'Lead Frontend Engineer roles',
  strengths: 'architectural judgment, calm ownership under deadlines, and thoughtful mentorship',
  concreteExample:
    'she spearheaded our design system unification across four web products and mentored four junior engineers, reducing UI regression defects by over 40%',
};

function generateReferenceLetter(form: ReferenceForm): string {
  const purposeLabel: Record<RefPurpose, string> = {
    employment: `for ${form.targetOpportunity.trim() || 'future professional opportunities'}`,
    'graduate-school': `for admission to ${form.targetOpportunity.trim() || 'your graduate program'}`,
    scholarship: `for ${form.targetOpportunity.trim() || 'your scholarship fellowship'}`,
    character: `as a trusted professional and individual of high integrity`,
  };

  const salutation = form.recipientLine.trim()
    ? `${form.recipientLine.trim().replace(/[:,]$/, '')},`
    : 'To Whom It May Concern,';

  const contactBlock = [form.recommenderEmail.trim(), form.recommenderPhone.trim()]
    .filter(Boolean)
    .join(' | ');

  return [
    form.recommenderName.trim(),
    [form.recommenderTitle.trim(), form.recommenderOrg.trim()].filter(Boolean).join(', '),
    contactBlock,
    '',
    form.date.trim(),
    '',
    `Subject: Letter of Recommendation for ${form.candidateName.trim()}`,
    '',
    salutation,
    '',
    `It is my genuine pleasure to recommend ${form.candidateName.trim()} ${purposeLabel[form.purpose]}. I have known ${form.candidateName.trim()} for ${
      form.durationKnown.trim() || 'an extended period'
    } in my capacity as ${form.relationship.trim() || 'a direct supervisor'} at ${form.recommenderOrg.trim()}, where ${form.candidateName.trim()} served as ${form.candidateRole.trim()}.`,
    '',
    `Throughout our time working together, ${form.candidateName.trim()} consistently stood out for ${
      form.strengths.trim().replace(/\.$/, '') || 'reliability, analytical depth, and collaboration'
    }. ${
      form.concreteExample.trim()
        ? `As one concrete example, ${form.concreteExample.trim().replace(/\.$/, '')}.`
        : 'They approached every assignment with thorough preparation and delivered dependable results on schedule.'
    }`,
    '',
    `Beyond technical execution, ${form.candidateName.trim()} is a respected colleague who elevates team standards, communicates transparently, and adapts constructively to feedback. I am confident they will bring the same professionalism and positive momentum to your organization.`,
    '',
    `I endorse ${form.candidateName.trim()} without reservation. Please feel free to reach out to me directly${
      form.recommenderEmail.trim() ? ` at ${form.recommenderEmail.trim()}` : ''
    } if you would like any additional context.`,
    '',
    'Sincerely,',
    '',
    form.recommenderName.trim(),
    form.recommenderTitle.trim(),
    form.recommenderOrg.trim(),
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');
}

export function ReferenceLetterTool() {
  const [form, setForm] = useState<ReferenceForm>(SAMPLE_REFERENCE);
  const [letter, setLetter] = useState<string>(() => generateReferenceLetter(SAMPLE_REFERENCE));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.recommenderName.trim()) nextErrors.recommenderName = 'Recommender name is required.';
    if (!form.recommenderOrg.trim()) nextErrors.recommenderOrg = 'Organization is required.';
    if (!form.candidateName.trim()) nextErrors.candidateName = 'Candidate name is required.';
    if (!form.candidateRole.trim()) nextErrors.candidateRole = 'Candidate role is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setLetter(generateReferenceLetter(form));
  };

  const handleReset = () => {
    setForm({
      ...SAMPLE_REFERENCE,
      recommenderName: '',
      recommenderTitle: '',
      recommenderOrg: '',
      recommenderEmail: '',
      recommenderPhone: '',
      candidateName: '',
      candidateRole: '',
      relationship: '',
      durationKnown: '',
      targetOpportunity: '',
      strengths: '',
      concreteExample: '',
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
            Reference Letter Inputs
          </h2>
          <button
            type="button"
            onClick={() => {
              setForm(SAMPLE_REFERENCE);
              setLetter(generateReferenceLetter(SAMPLE_REFERENCE));
              setErrors({});
            }}
            className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
          >
            Load sample
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="Recommender Name"
            htmlFor="rl-rname"
            required
            error={errors.recommenderName}
          >
            <TextInput
              id="rl-rname"
              value={form.recommenderName}
              onChange={(e) => setForm({ ...form, recommenderName: e.target.value })}
            />
          </FormField>
          <FormField label="Recommender Title" htmlFor="rl-rtitle">
            <TextInput
              id="rl-rtitle"
              value={form.recommenderTitle}
              onChange={(e) => setForm({ ...form, recommenderTitle: e.target.value })}
            />
          </FormField>
          <FormField
            label="Organization"
            htmlFor="rl-org"
            required
            error={errors.recommenderOrg}
          >
            <TextInput
              id="rl-org"
              value={form.recommenderOrg}
              onChange={(e) => setForm({ ...form, recommenderOrg: e.target.value })}
            />
          </FormField>
          <FormField label="Recommender Email" htmlFor="rl-remail">
            <TextInput
              id="rl-remail"
              type="email"
              value={form.recommenderEmail}
              onChange={(e) => setForm({ ...form, recommenderEmail: e.target.value })}
            />
          </FormField>
          <FormField
            label="Candidate Name"
            htmlFor="rl-cname"
            required
            error={errors.candidateName}
          >
            <TextInput
              id="rl-cname"
              value={form.candidateName}
              onChange={(e) => setForm({ ...form, candidateName: e.target.value })}
            />
          </FormField>
          <FormField
            label="Candidate Role / Capacity"
            htmlFor="rl-crole"
            required
            error={errors.candidateRole}
          >
            <TextInput
              id="rl-crole"
              value={form.candidateRole}
              onChange={(e) => setForm({ ...form, candidateRole: e.target.value })}
            />
          </FormField>
          <FormField label="Relationship" htmlFor="rl-rel">
            <TextInput
              id="rl-rel"
              value={form.relationship}
              onChange={(e) => setForm({ ...form, relationship: e.target.value })}
              placeholder="e.g. direct manager / professor"
            />
          </FormField>
          <FormField label="Duration Known" htmlFor="rl-dur">
            <TextInput
              id="rl-dur"
              value={form.durationKnown}
              onChange={(e) => setForm({ ...form, durationKnown: e.target.value })}
              placeholder="e.g. two years"
            />
          </FormField>
          <FormField label="Letter Purpose" htmlFor="rl-purp">
            <SelectInput
              id="rl-purp"
              value={form.purpose}
              onChange={(e) => setForm({ ...form, purpose: e.target.value as RefPurpose })}
            >
              <option value="employment">Employment Reference</option>
              <option value="graduate-school">Graduate School / Academic</option>
              <option value="scholarship">Scholarship / Fellowship</option>
              <option value="character">Character Reference</option>
            </SelectInput>
          </FormField>
          <FormField label="Target Role / Program" htmlFor="rl-target">
            <TextInput
              id="rl-target"
              value={form.targetOpportunity}
              onChange={(e) => setForm({ ...form, targetOpportunity: e.target.value })}
            />
          </FormField>
        </div>

        <FormField label="Top 3 Strengths" htmlFor="rl-str">
          <TextInput
            id="rl-str"
            value={form.strengths}
            onChange={(e) => setForm({ ...form, strengths: e.target.value })}
          />
        </FormField>

        <FormField label="Concrete Project or Achievement Example" htmlFor="rl-ex">
          <TextAreaInput
            id="rl-ex"
            rows={3}
            value={form.concreteExample}
            onChange={(e) => setForm({ ...form, concreteExample: e.target.value })}
          />
        </FormField>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95"
          >
            <Award className="w-4 h-4" />
            <span>Generate Reference Letter</span>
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
          <span className="text-xs font-medium text-[#64748B]">
            Editable Formal Reference Letter
          </span>
          <DocumentActionBar
            onCopyText={letter}
            onDownloadPdf={() =>
              letter &&
              downloadPlainLetterPdf(
                `Reference Letter — ${form.candidateName}`,
                letter,
                'reference-letter.pdf'
              )
            }
            onDownloadTxt={() => letter && downloadTextFile('reference-letter.txt', letter)}
            onPrint={() => letter && window.print()}
          />
        </div>

        <div className="print-only-container rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8">
          {letter ? (
            <textarea
              aria-label="Editable reference letter"
              rows={25}
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
              className="w-full bg-transparent text-sm leading-relaxed text-[#172033] dark:text-slate-100 focus:outline-none resize-y font-sans"
            />
          ) : (
            <div className="py-16 text-center text-sm text-[#64748B]">
              Enter recommender and candidate details to generate a formal reference letter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

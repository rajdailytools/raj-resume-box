import { useState } from 'react';
import { UserCheck } from 'lucide-react';
import {
  DocumentActionBar,
  FormField,
  SelectInput,
  TextAreaInput,
  TextInput,
} from '../components/FormPrimitives';
import { downloadPlainLetterPdf, downloadTextFile } from '../utils/exportUtils';

type BioPerspective = 'first' | 'third-they' | 'third-he' | 'third-she';
type BioLength = 'short' | 'medium' | 'full';

interface BioForm {
  fullName: string;
  role: string;
  organization: string;
  field: string;
  years: string;
  specialties: string;
  achievements: string;
  credentials: string;
  personalTouch: string;
  perspective: BioPerspective;
  length: BioLength;
}

const SAMPLE_BIO: BioForm = {
  fullName: 'Vikram Nair',
  role: 'Director of Platform Engineering',
  organization: 'Crestline Cloud',
  field: 'enterprise financial infrastructure',
  years: '11',
  specialties: 'distributed reliability, cloud cost optimization, and engineering mentorship',
  achievements: 'guided three core platform migrations supporting 99.98% uptime for 2M+ daily transactions',
  credentials: 'an M.S. in Computer Science from IIT Madras',
  personalTouch: 'mentoring first-generation engineering graduates and writing about calm software operations',
  perspective: 'third-he',
  length: 'medium',
};

function buildBio(form: BioForm): string {
  const isFirst = form.perspective === 'first';
  const subj = isFirst
    ? 'I'
    : form.perspective === 'third-he'
      ? 'He'
      : form.perspective === 'third-she'
        ? 'She'
        : 'They';
  const subjLower = isFirst ? 'I' : subj.toLowerCase();
  const poss = isFirst
    ? 'my'
    : form.perspective === 'third-he'
      ? 'his'
      : form.perspective === 'third-she'
        ? 'her'
        : 'their';
  const verb = (singular: string, plural: string) =>
    isFirst || form.perspective === 'third-they' ? plural : singular;

  const orgPart = form.organization.trim() ? ` at ${form.organization.trim()}` : '';
  const yearsPart = form.years.trim() ? ` with over ${form.years.trim()} years of experience` : '';
  const fieldPart = form.field.trim() ? ` in ${form.field.trim()}` : '';

  const sentence1 = isFirst
    ? `I am ${form.fullName.trim()}, a ${form.role.trim()}${orgPart}${yearsPart}${fieldPart}.`
    : `${form.fullName.trim()} is a ${form.role.trim()}${orgPart}${yearsPart}${fieldPart}.`;

  const sentence2 = form.specialties.trim()
    ? `${subj} ${verb('specializes', 'specialize')} in ${form.specialties.trim().replace(/\.$/, '')}.`
    : '';

  const sentence3 = form.achievements.trim()
    ? `Across ${poss} career, ${subjLower} ${verb('has', 'have')} ${form.achievements.trim().replace(/\.$/, '')}.`
    : '';

  const sentence4 = form.credentials.trim()
    ? `${subj} ${verb('holds', 'hold')} ${form.credentials.trim().replace(/\.$/, '')}.`
    : '';

  const sentence5 = form.personalTouch.trim()
    ? `Outside of day-to-day delivery, ${subjLower} ${verb('enjoys', 'enjoy')} ${form.personalTouch.trim().replace(/\.$/, '')}.`
    : '';

  if (form.length === 'short') {
    return [sentence1, sentence2, sentence4].filter(Boolean).join(' ');
  }

  if (form.length === 'medium') {
    return [
      [sentence1, sentence2].filter(Boolean).join(' '),
      [sentence3, sentence4].filter(Boolean).join(' '),
    ]
      .filter(Boolean)
      .join('\n\n');
  }

  return [
    [sentence1, sentence2].filter(Boolean).join(' '),
    [
      sentence3,
      `Known for pairing clear communication with disciplined execution, ${subjLower} ${verb('partners', 'partner')} closely with cross-functional teams to turn complex goals into lasting results.`,
    ]
      .filter(Boolean)
      .join(' '),
    [sentence4, sentence5].filter(Boolean).join(' '),
  ]
    .filter(Boolean)
    .join('\n\n');
}

export function ProfessionalBioTool() {
  const [form, setForm] = useState<BioForm>(SAMPLE_BIO);
  const [bio, setBio] = useState<string>(() => buildBio(SAMPLE_BIO));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.role.trim()) nextErrors.role = 'Current role or title is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setBio(buildBio(form));
  };

  const handleReset = () => {
    setForm({
      ...SAMPLE_BIO,
      fullName: '',
      role: '',
      organization: '',
      field: '',
      years: '',
      specialties: '',
      achievements: '',
      credentials: '',
      personalTouch: '',
    });
    setBio('');
    setErrors({});
  };

  const wordCount = bio.trim() ? bio.trim().split(/\s+/).length : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 space-y-4 no-print"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#172033] dark:text-[#F8FAFC]">
            Biography Details
          </h2>
          <button
            type="button"
            onClick={() => {
              setForm(SAMPLE_BIO);
              setBio(buildBio(SAMPLE_BIO));
              setErrors({});
            }}
            className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
          >
            Load sample
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Full Name" htmlFor="pb-name" required error={errors.fullName}>
            <TextInput
              id="pb-name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
          </FormField>
          <FormField label="Current Title / Role" htmlFor="pb-role" required error={errors.role}>
            <TextInput
              id="pb-role"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
          </FormField>
          <FormField label="Company / Organization" htmlFor="pb-org" hint="Optional">
            <TextInput
              id="pb-org"
              value={form.organization}
              onChange={(e) => setForm({ ...form, organization: e.target.value })}
            />
          </FormField>
          <FormField label="Years of Experience" htmlFor="pb-yrs">
            <TextInput
              id="pb-yrs"
              value={form.years}
              onChange={(e) => setForm({ ...form, years: e.target.value })}
              placeholder="e.g. 8"
            />
          </FormField>
          <FormField label="Perspective" htmlFor="pb-persp">
            <SelectInput
              id="pb-persp"
              value={form.perspective}
              onChange={(e) =>
                setForm({ ...form, perspective: e.target.value as BioPerspective })
              }
            >
              <option value="first">First Person (I / My)</option>
              <option value="third-they">Third Person (They / Their)</option>
              <option value="third-he">Third Person (He / His)</option>
              <option value="third-she">Third Person (She / Her)</option>
            </SelectInput>
          </FormField>
          <FormField label="Bio Length" htmlFor="pb-len">
            <SelectInput
              id="pb-len"
              value={form.length}
              onChange={(e) => setForm({ ...form, length: e.target.value as BioLength })}
            >
              <option value="short">Short (Social / Author)</option>
              <option value="medium">Medium (Speaker / Team)</option>
              <option value="full">Full (About Page / LinkedIn)</option>
            </SelectInput>
          </FormField>
        </div>

        <FormField label="Industry / Field" htmlFor="pb-field">
          <TextInput
            id="pb-field"
            value={form.field}
            onChange={(e) => setForm({ ...form, field: e.target.value })}
          />
        </FormField>

        <FormField label="Core Specialties" htmlFor="pb-spec">
          <TextInput
            id="pb-spec"
            value={form.specialties}
            onChange={(e) => setForm({ ...form, specialties: e.target.value })}
          />
        </FormField>

        <FormField label="Notable Achievement" htmlFor="pb-ach">
          <TextAreaInput
            id="pb-ach"
            rows={2}
            value={form.achievements}
            onChange={(e) => setForm({ ...form, achievements: e.target.value })}
          />
        </FormField>

        <FormField label="Education or Credentials" htmlFor="pb-cred">
          <TextInput
            id="pb-cred"
            value={form.credentials}
            onChange={(e) => setForm({ ...form, credentials: e.target.value })}
          />
        </FormField>

        <FormField label="Personal Mission / Community Interest" htmlFor="pb-pers" hint="Used in Full length">
          <TextInput
            id="pb-pers"
            value={form.personalTouch}
            onChange={(e) => setForm({ ...form, personalTouch: e.target.value })}
          />
        </FormField>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95"
          >
            <UserCheck className="w-4 h-4" />
            <span>Generate Bio</span>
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
          <div className="text-xs text-[#64748B]">
            Editable Bio Preview &middot;{' '}
            <span className="font-mono tabular-nums font-medium text-[#172033] dark:text-slate-200">
              {wordCount} words
            </span>
          </div>
          <DocumentActionBar
            onCopyText={bio}
            onDownloadPdf={() =>
              bio &&
              downloadPlainLetterPdf(
                `Professional Biography — ${form.fullName}`,
                bio,
                'professional-bio.pdf'
              )
            }
            onDownloadTxt={() => bio && downloadTextFile('professional-bio.txt', bio)}
            onPrint={() => bio && window.print()}
          />
        </div>

        <div className="print-only-container rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8">
          {bio ? (
            <textarea
              aria-label="Editable professional biography"
              rows={14}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full bg-transparent text-sm leading-relaxed text-[#172033] dark:text-slate-100 focus:outline-none resize-y font-sans"
            />
          ) : (
            <div className="py-16 text-center text-sm text-[#64748B]">
              Enter your name and current role to generate your professional biography.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

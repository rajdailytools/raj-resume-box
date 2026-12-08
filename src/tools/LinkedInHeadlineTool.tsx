import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  CopyActionButton,
  FormField,
  SelectInput,
  TextInput,
} from '../components/FormPrimitives';
import { downloadTextFile } from '../utils/exportUtils';

const LINKEDIN_MAX = 220;

interface HeadlineForm {
  fullName: string;
  role: string;
  specialty: string;
  skills: string;
  valueProp: string;
  industry: string;
  goal: 'job-search' | 'authority' | 'freelance' | 'student';
}

interface HeadlineOption {
  formula: string;
  text: string;
}

const SAMPLE_HEADLINE: HeadlineForm = {
  fullName: 'Rohan Kulkarni',
  role: 'Senior Product Manager',
  specialty: 'B2B SaaS & Billing Systems',
  skills: 'SQL, Experimentation, Pricing Strategy',
  valueProp: 'Driving Self-Serve Activation & Net Retention',
  industry: 'FinTech',
  goal: 'job-search',
};

function clampHeadline(raw: string): string {
  const clean = raw.replace(/\s+/g, ' ').trim();
  return clean.length <= LINKEDIN_MAX ? clean : `${clean.slice(0, LINKEDIN_MAX - 1).trim()}…`;
}

function buildHeadlines(form: HeadlineForm): HeadlineOption[] {
  const role = form.role.trim();
  const spec = form.specialty.trim();
  const skills = form.skills.trim();
  const value = form.valueProp.trim();
  const ind = form.industry.trim();

  const list: HeadlineOption[] = [
    {
      formula: 'Value + Keyword Stack',
      text: clampHeadline(
        [role, spec, value, skills].filter(Boolean).join(' | ')
      ),
    },
    {
      formula: 'Role & Outcome Focused',
      text: clampHeadline(
        `${role}${ind ? ` in ${ind}` : ''}${value ? ` — ${value}` : ''}${skills ? ` | ${skills}` : ''}`
      ),
    },
    {
      formula: 'Recruiter Search Optimized',
      text: clampHeadline(
        [role, skills, spec || ind].filter(Boolean).join(' · ')
      ),
    },
    {
      formula: 'Clean Executive Format',
      text: clampHeadline(
        `${role}${spec ? ` | ${spec}` : ''}${ind ? ` (${ind})` : ''}`
      ),
    },
    {
      formula: 'Helping-Statement Style',
      text: clampHeadline(
        `${role} | Helping ${ind || 'modern'} teams achieve ${value ? value.toLowerCase() : 'measurable growth'}${skills ? ` with ${skills}` : ''}`
      ),
    },
    {
      formula:
        form.goal === 'student'
          ? 'Graduate & Early-Career'
          : form.goal === 'freelance'
            ? 'Independent Consultant'
            : 'Open & Approachable',
      text: clampHeadline(
        form.goal === 'student'
          ? `Aspiring ${role} | ${skills || spec} | Building practical projects in ${ind || 'technology'}`
          : form.goal === 'freelance'
            ? `Independent ${role} & Advisor | ${spec || ind} | ${value || skills}`
            : `${role} | ${spec || ind} | ${skills}${value ? ` | Focused on ${value}` : ''}`
      ),
    },
  ];

  return list;
}

export function LinkedInHeadlineTool() {
  const [form, setForm] = useState<HeadlineForm>(SAMPLE_HEADLINE);
  const [options, setOptions] = useState<HeadlineOption[]>(() => buildHeadlines(SAMPLE_HEADLINE));
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.role.trim()) nextErrors.role = 'Current or target role is required.';
    if (!form.skills.trim() && !form.specialty.trim()) {
      nextErrors.skills = 'Provide at least a specialty or key skills.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setOptions(buildHeadlines(form));
    setSelectedIdx(0);
  };

  const handleReset = () => {
    setForm({
      fullName: '',
      role: '',
      specialty: '',
      skills: '',
      valueProp: '',
      industry: '',
      goal: 'job-search',
    });
    setOptions([]);
    setErrors({});
  };

  const activeHeadline = options[selectedIdx]?.text || '';
  const charCount = activeHeadline.length;
  const overLimit = charCount > LINKEDIN_MAX;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#172033] dark:text-[#F8FAFC]">
            LinkedIn Profile Inputs
          </h2>
          <button
            type="button"
            onClick={() => {
              setForm(SAMPLE_HEADLINE);
              setOptions(buildHeadlines(SAMPLE_HEADLINE));
              setSelectedIdx(0);
              setErrors({});
            }}
            className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
          >
            Load sample
          </button>
        </div>

        <FormField label="Your Name (for Preview)" htmlFor="li-name">
          <TextInput
            id="li-name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="e.g. Rohan Kulkarni"
          />
        </FormField>

        <FormField label="Current or Target Role" htmlFor="li-role" required error={errors.role}>
          <TextInput
            id="li-role"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            placeholder="e.g. Senior Product Manager"
          />
        </FormField>

        <FormField label="Specialty / Niche" htmlFor="li-spec">
          <TextInput
            id="li-spec"
            value={form.specialty}
            onChange={(e) => setForm({ ...form, specialty: e.target.value })}
            placeholder="e.g. B2B SaaS & Billing Systems"
          />
        </FormField>

        <FormField label="Searchable Skills / Tech Stack" htmlFor="li-skills" error={errors.skills}>
          <TextInput
            id="li-skills"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
            placeholder="e.g. React, TypeScript, Cloud Architecture"
          />
        </FormField>

        <FormField label="Value Proposition or Impact" htmlFor="li-val" hint="Optional">
          <TextInput
            id="li-val"
            value={form.valueProp}
            onChange={(e) => setForm({ ...form, valueProp: e.target.value })}
            placeholder="e.g. Helping SaaS teams cut churn by 20%"
          />
        </FormField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Industry" htmlFor="li-ind">
            <TextInput
              id="li-ind"
              value={form.industry}
              onChange={(e) => setForm({ ...form, industry: e.target.value })}
              placeholder="e.g. FinTech, Healthcare"
            />
          </FormField>
          <FormField label="Primary Goal" htmlFor="li-goal">
            <SelectInput
              id="li-goal"
              value={form.goal}
              onChange={(e) => setForm({ ...form, goal: e.target.value as HeadlineForm['goal'] })}
            >
              <option value="job-search">Job Seeking / Visibility</option>
              <option value="authority">Industry Authority</option>
              <option value="freelance">Freelance / Consulting</option>
              <option value="student">Student / Career Entry</option>
            </SelectInput>
          </FormField>
        </div>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Headlines</span>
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

      <div className="lg:col-span-7 space-y-5">
        {options.length > 0 ? (
          <>
            {/* Live Profile Card Preview */}
            <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 overflow-hidden">
              <div className="h-20 bg-gradient-to-r from-[#172554] via-[#1E3A8A] to-[#6D4AFF]" />
              <div className="px-6 pb-6">
                <div className="-mt-9 w-16 h-16 rounded-full bg-[#172554] dark:bg-[#6D4AFF] border-4 border-white dark:border-[#151F33] flex items-center justify-center text-white text-lg font-extrabold">
                  {(form.fullName.trim() || 'Your Name')
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((p) => p[0]?.toUpperCase() || '')
                    .join('')}
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#172033] dark:text-[#F8FAFC]">
                  {form.fullName.trim() || 'Your Name'}
                </h3>
                <p className="mt-1 text-sm text-[#172033] dark:text-slate-200 leading-snug">
                  {activeHeadline}
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span
                    className={`font-mono tabular-nums font-semibold ${
                      overLimit
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {charCount} / {LINKEDIN_MAX} characters
                  </span>
                  <div className="flex items-center gap-2">
                    <CopyActionButton text={activeHeadline} label="Copy Selected" />
                    <button
                      type="button"
                      onClick={() =>
                        downloadTextFile(
                          'linkedin-headlines.txt',
                          options.map((o) => `${o.formula}\n${o.text}`).join('\n\n')
                        )
                      }
                      className="px-3 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-[#172033] dark:text-slate-200 hover:border-[#6D4AFF]"
                    >
                      Download All (.txt)
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 6 Selectable & Editable Formulas */}
            <div className="space-y-3">
              {options.map((item, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <div
                    key={item.formula}
                    onClick={() => setSelectedIdx(idx)}
                    className={`rounded-xl bg-white dark:bg-[#151F33] border p-4 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#6D4AFF] dark:border-[#A78BFA]'
                        : 'border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-[#172554] dark:text-[#A78BFA]">
                        {item.formula}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[11px] font-mono tabular-nums ${
                            item.text.length > LINKEDIN_MAX
                              ? 'text-rose-600 dark:text-rose-400 font-semibold'
                              : 'text-[#64748B]'
                          }`}
                        >
                          {item.text.length}/{LINKEDIN_MAX}
                        </span>
                        <CopyActionButton text={item.text} label="Copy" />
                      </div>
                    </div>
                    <input
                      type="text"
                      aria-label={`Edit ${item.formula} headline`}
                      value={item.text}
                      onChange={(e) =>
                        setOptions((prev) =>
                          prev.map((o, i) => (i === idx ? { ...o, text: e.target.value } : o))
                        )
                      }
                      className="w-full rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200/80 dark:border-slate-800 px-3 py-2 text-sm text-[#172033] dark:text-slate-100 focus:border-[#6D4AFF] focus:outline-none"
                    />
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-14 text-center text-sm text-[#64748B]">
            Enter your role and skills to generate six LinkedIn headlines checked against the
            220-character limit.
          </div>
        )}
      </div>
    </div>
  );
}

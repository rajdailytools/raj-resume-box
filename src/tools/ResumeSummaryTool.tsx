import { useState } from 'react';
import { AlignLeft } from 'lucide-react';
import {
  CopyActionButton,
  FormField,
  SelectInput,
  TextAreaInput,
  TextInput,
} from '../components/FormPrimitives';
import { downloadTextFile } from '../utils/exportUtils';

interface SummaryForm {
  role: string;
  years: string;
  industry: string;
  skills: string;
  achievement: string;
  focus: 'balanced' | 'technical' | 'leadership' | 'client-facing';
}

interface SummaryVariation {
  label: string;
  text: string;
}

const SAMPLE_SUMMARY: SummaryForm = {
  role: 'Digital Marketing Specialist',
  years: '5',
  industry: 'B2B SaaS',
  skills: 'SEO strategy, paid search, lifecycle email, Google Analytics 4, conversion optimization',
  achievement: 'increased qualified demo pipeline by 48% while reducing acquisition cost by 19%',
  focus: 'balanced',
};

function generateSummaries(form: SummaryForm): SummaryVariation[] {
  const skills = form.skills
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const topThree = skills.slice(0, 3).join(', ') || 'core domain execution';
  const allSkills = skills.join(', ') || topThree;
  const expPhrase = form.years.trim() ? `${form.years.trim()}+ years of experience` : 'hands-on experience';
  const industryPhrase = form.industry.trim() ? ` within ${form.industry.trim()}` : '';
  const achClean = form.achievement.trim().replace(/\.$/, '');
  const focusAdj =
    form.focus === 'technical'
      ? 'Detail-oriented'
      : form.focus === 'leadership'
        ? 'Strategic'
        : form.focus === 'client-facing'
          ? 'Client-focused'
          : 'Results-driven';

  return [
    {
      label: 'Impact-Focused (Recommended)',
      text: `${focusAdj} ${form.role} with ${expPhrase}${industryPhrase}, specializing in ${topThree}.${
        achClean
          ? ` Proven track record of measurable delivery, including having ${achClean}.`
          : ' Recognized for translating operational goals into clear, repeatable outcomes.'
      } Committed to driving scalable growth through structured execution and cross-functional collaboration.`,
    },
    {
      label: 'ATS Keyword-Rich',
      text: `${form.role} offering ${expPhrase}${industryPhrase} across ${allSkills}.${
        achClean ? ` Notable impact includes having ${achClean}.` : ''
      } Adept at partnering with stakeholders, documenting repeatable processes, and maintaining high quality standards under tight deadlines.`,
    },
    {
      label: 'Concise 2-Line Profile',
      text: `${form.role} (${expPhrase}) skilled in ${topThree}${industryPhrase}.${
        achClean
          ? ` Previously ${achClean} while maintaining consistent delivery quality.`
          : ' Focused on practical execution and reliable team outcomes.'
      }`,
    },
    {
      label: 'Leadership & Ownership',
      text: `Seasoned ${form.role} combining ${expPhrase}${industryPhrase} with deep capability in ${topThree}. Known for mentoring peers, aligning multi-team roadmaps, and delivering tangible business value${
        achClean ? `—most recently having ${achClean}` : ''
      }.`,
    },
  ];
}

export function ResumeSummaryTool() {
  const [form, setForm] = useState<SummaryForm>(SAMPLE_SUMMARY);
  const [variations, setVariations] = useState<SummaryVariation[]>(() =>
    generateSummaries(SAMPLE_SUMMARY)
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.role.trim()) nextErrors.role = 'Target job title is required.';
    if (!form.skills.trim()) nextErrors.skills = 'Enter at least 2 core skills.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setVariations(generateSummaries(form));
  };

  const handleReset = () => {
    setForm({ role: '', years: '', industry: '', skills: '', achievement: '', focus: 'balanced' });
    setVariations([]);
    setErrors({});
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#172033] dark:text-[#F8FAFC]">
            Profile Inputs
          </h2>
          <button
            type="button"
            onClick={() => {
              setForm(SAMPLE_SUMMARY);
              setVariations(generateSummaries(SAMPLE_SUMMARY));
              setErrors({});
            }}
            className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
          >
            Load sample
          </button>
        </div>

        <FormField label="Target Job Title" htmlFor="rs-role" required error={errors.role}>
          <TextInput
            id="rs-role"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            placeholder="e.g. Senior Financial Analyst"
          />
        </FormField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Years of Experience" htmlFor="rs-years">
            <TextInput
              id="rs-years"
              value={form.years}
              onChange={(e) => setForm({ ...form, years: e.target.value })}
              placeholder="e.g. 5"
            />
          </FormField>
          <FormField label="Industry / Domain" htmlFor="rs-ind">
            <TextInput
              id="rs-ind"
              value={form.industry}
              onChange={(e) => setForm({ ...form, industry: e.target.value })}
              placeholder="e.g. FinTech, Healthcare"
            />
          </FormField>
        </div>

        <FormField label="Primary Emphasis" htmlFor="rs-focus">
          <SelectInput
            id="rs-focus"
            value={form.focus}
            onChange={(e) =>
              setForm({ ...form, focus: e.target.value as SummaryForm['focus'] })
            }
          >
            <option value="balanced">Balanced &amp; Outcome-Driven</option>
            <option value="technical">Technical Depth</option>
            <option value="leadership">Leadership &amp; Strategy</option>
            <option value="client-facing">Client &amp; Stakeholder Impact</option>
          </SelectInput>
        </FormField>

        <FormField
          label="Core Skills (Comma-Separated)"
          htmlFor="rs-skills"
          required
          error={errors.skills}
        >
          <TextAreaInput
            id="rs-skills"
            rows={2}
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
            placeholder="e.g. Financial modeling, SQL, forecasting, stakeholder reporting"
          />
        </FormField>

        <FormField
          label="Key Quantified Achievement"
          htmlFor="rs-ach"
          hint="Optional but recommended"
        >
          <TextAreaInput
            id="rs-ach"
            rows={3}
            value={form.achievement}
            onChange={(e) => setForm({ ...form, achievement: e.target.value })}
            placeholder="e.g. cut monthly close cycle time by 4 days across 3 subsidiaries"
          />
        </FormField>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95 transition-opacity"
          >
            <AlignLeft className="w-4 h-4" />
            <span>Generate Summaries</span>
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
        {variations.length > 0 ? (
          <>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#64748B]">
                4 Editable Variations (click inside any card to tweak)
              </span>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    'resume-summaries.txt',
                    variations.map((v) => `${v.label}\n${v.text}`).join('\n\n')
                  )
                }
                className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
              >
                Download All (.txt)
              </button>
            </div>
            {variations.map((item, idx) => {
              const words = item.text.trim() ? item.text.trim().split(/\s+/).length : 0;
              return (
                <div
                  key={item.label}
                  className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                        {item.label}
                      </h3>
                      <span className="text-xs font-mono tabular-nums text-[#64748B]">
                        · {words} words · {item.text.length} chars
                      </span>
                    </div>
                    <CopyActionButton text={item.text} label="Copy" />
                  </div>
                  <textarea
                    aria-label={`${item.label} editable summary`}
                    rows={4}
                    value={item.text}
                    onChange={(e) =>
                      setVariations((prev) =>
                        prev.map((v, i) => (i === idx ? { ...v, text: e.target.value } : v))
                      )
                    }
                    className="w-full rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200/80 dark:border-slate-800 p-3.5 text-sm leading-relaxed text-[#172033] dark:text-slate-100 focus:border-[#6D4AFF] focus:outline-none resize-y"
                  />
                </div>
              );
            })}
          </>
        ) : (
          <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-14 text-center text-sm text-[#64748B]">
            Enter your role and core skills, then click &ldquo;Generate Summaries&rdquo; to compare
            four ready-to-use resume profile paragraphs.
          </div>
        )}
      </div>
    </div>
  );
}

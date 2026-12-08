import { useState } from 'react';
import { Compass } from 'lucide-react';
import {
  CopyActionButton,
  FormField,
  SelectInput,
  TextAreaInput,
  TextInput,
} from '../components/FormPrimitives';
import { downloadTextFile } from '../utils/exportUtils';

const JOB_CATEGORIES: Record<string, { label: string; domainValue: string }> = {
  it: { label: 'Information Technology & Software', domainValue: 'build reliable, maintainable digital systems' },
  finance: { label: 'Finance, Accounting & Banking', domainValue: 'strengthen reporting accuracy and disciplined capital planning' },
  marketing: { label: 'Marketing, Growth & Brand', domainValue: 'grow qualified audience demand through measurable campaigns' },
  healthcare: { label: 'Healthcare & Clinical Operations', domainValue: 'elevate care quality, documentation accuracy, and patient outcomes' },
  engineering: { label: 'Core Engineering (Civil / Mech / Elec)', domainValue: 'deliver safe, efficient designs within quality and schedule standards' },
  education: { label: 'Education, Training & EdTech', domainValue: 'create engaging learning outcomes and supportive student progress' },
  operations: { label: 'Operations, Logistics & Supply Chain', domainValue: 'improve process throughput, inventory reliability, and cost efficiency' },
  design: { label: 'Design, UX & Creative Media', domainValue: 'craft intuitive, accessible user experiences aligned with product goals' },
  sales: { label: 'Sales & Business Development', domainValue: 'build consultative client partnerships and sustainable revenue growth' },
  hr: { label: 'Human Resources & Talent', domainValue: 'support fair hiring, smooth onboarding, and strong workplace culture' },
  legal: { label: 'Legal, Risk & Compliance', domainValue: 'safeguard organizational integrity through thorough regulatory review' },
  hospitality: { label: 'Hospitality & Client Services', domainValue: 'deliver attentive guest experiences and smooth daily operations' },
};

interface CareerObjForm {
  category: string;
  targetRole: string;
  experienceTier: 'entry' | 'early' | 'mid' | 'senior';
  strengths: string;
  longTermGoal: string;
}

const SAMPLE_CAREER_OBJ: CareerObjForm = {
  category: 'healthcare',
  targetRole: 'Patient Operations Coordinator',
  experienceTier: 'entry',
  strengths: 'clinical scheduling, compliance documentation, and cross-team coordination',
  longTermGoal: 'grow into hospital operations leadership',
};

function generateCareerObjectives(form: CareerObjForm) {
  const cat = JOB_CATEGORIES[form.category] || JOB_CATEGORIES.it;
  const tierPrefix =
    form.experienceTier === 'entry'
      ? 'Dedicated entry-level professional'
      : form.experienceTier === 'early'
        ? 'Driven early-career specialist'
        : form.experienceTier === 'mid'
          ? 'Experienced mid-career professional'
          : 'Seasoned senior leader';
  const growthClause = form.longTermGoal.trim()
    ? ` while continuing to ${form.longTermGoal.trim().replace(/\.$/, '')}`
    : '';

  return [
    {
      label: `${cat.label} — Value-First`,
      text: `${tierPrefix} targeting a ${form.targetRole} position in ${cat.label}. Aiming to apply strengths in ${form.strengths.trim()} to ${cat.domainValue}${growthClause}.`,
    },
    {
      label: 'Contribution & Growth',
      text: `Seeking a ${form.targetRole} opportunity where practical capability in ${form.strengths.trim()} helps ${cat.domainValue}. Committed to dependable day-to-day execution${growthClause}.`,
    },
    {
      label: 'Concise Specialist Statement',
      text: `Goal-focused ${form.targetRole} candidate combining ${form.strengths.trim()} to ${cat.domainValue} within a collaborative ${cat.label.toLowerCase()} team.`,
    },
  ];
}

export function CareerObjectiveTool() {
  const [form, setForm] = useState<CareerObjForm>(SAMPLE_CAREER_OBJ);
  const [items, setItems] = useState(() => generateCareerObjectives(SAMPLE_CAREER_OBJ));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.targetRole.trim()) nextErrors.targetRole = 'Target role is required.';
    if (!form.strengths.trim()) nextErrors.strengths = 'Please enter your key strengths.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setItems(generateCareerObjectives(form));
  };

  const handleReset = () => {
    setForm({
      category: 'it',
      targetRole: '',
      experienceTier: 'entry',
      strengths: '',
      longTermGoal: '',
    });
    setItems([]);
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
            Career Direction
          </h2>
          <button
            type="button"
            onClick={() => {
              setForm(SAMPLE_CAREER_OBJ);
              setItems(generateCareerObjectives(SAMPLE_CAREER_OBJ));
              setErrors({});
            }}
            className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
          >
            Load sample
          </button>
        </div>

        <FormField label="Job Category" htmlFor="co-cat">
          <SelectInput
            id="co-cat"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {Object.entries(JOB_CATEGORIES).map(([key, item]) => (
              <option key={key} value={key}>
                {item.label}
              </option>
            ))}
          </SelectInput>
        </FormField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Target Role" htmlFor="co-role" required error={errors.targetRole}>
            <TextInput
              id="co-role"
              value={form.targetRole}
              onChange={(e) => setForm({ ...form, targetRole: e.target.value })}
              placeholder="e.g. Operations Analyst"
            />
          </FormField>
          <FormField label="Career Tier" htmlFor="co-tier">
            <SelectInput
              id="co-tier"
              value={form.experienceTier}
              onChange={(e) =>
                setForm({
                  ...form,
                  experienceTier: e.target.value as CareerObjForm['experienceTier'],
                })
              }
            >
              <option value="entry">Entry-Level / Fresher</option>
              <option value="early">Early Career (1–3 yrs)</option>
              <option value="mid">Mid-Career (4–8 yrs)</option>
              <option value="senior">Senior / Leadership (8+ yrs)</option>
            </SelectInput>
          </FormField>
        </div>

        <FormField label="Core Strengths & Skills" htmlFor="co-str" required error={errors.strengths}>
          <TextAreaInput
            id="co-str"
            rows={2}
            value={form.strengths}
            onChange={(e) => setForm({ ...form, strengths: e.target.value })}
            placeholder="e.g. supply chain planning, Excel analytics, vendor communication"
          />
        </FormField>

        <FormField label="Long-Term Career Goal" htmlFor="co-goal" hint="Optional">
          <TextInput
            id="co-goal"
            value={form.longTermGoal}
            onChange={(e) => setForm({ ...form, longTermGoal: e.target.value })}
            placeholder="e.g. grow into regional operations leadership"
          />
        </FormField>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95"
          >
            <Compass className="w-4 h-4" />
            <span>Generate Career Objectives</span>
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
        {items.length > 0 ? (
          <>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#64748B]">
                Industry-Tailored Career Objectives
              </span>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    'career-objectives.txt',
                    items.map((x) => `${x.label}\n${x.text}`).join('\n\n')
                  )
                }
                className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
              >
                Download All (.txt)
              </button>
            </div>
            {items.map((item, idx) => (
              <div
                key={item.label}
                className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                      {item.label}
                    </h3>
                    <span className="text-xs font-mono tabular-nums text-[#64748B]">
                      · {item.text.length} chars
                    </span>
                  </div>
                  <CopyActionButton text={item.text} label="Copy" />
                </div>
                <textarea
                  aria-label={`${item.label} editable career objective`}
                  rows={3}
                  value={item.text}
                  onChange={(e) =>
                    setItems((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, text: e.target.value } : x))
                    )
                  }
                  className="w-full rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200/80 dark:border-slate-800 p-3.5 text-sm leading-relaxed text-[#172033] dark:text-slate-100 focus:border-[#6D4AFF] focus:outline-none resize-y"
                />
              </div>
            ))}
          </>
        ) : (
          <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-14 text-center text-sm text-[#64748B]">
            Choose your job category and strengths to generate tailored career objectives.
          </div>
        )}
      </div>
    </div>
  );
}

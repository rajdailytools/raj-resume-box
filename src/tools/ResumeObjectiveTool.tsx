import { useState } from 'react';
import { Target } from 'lucide-react';
import {
  CopyActionButton,
  FormField,
  SelectInput,
  TextAreaInput,
  TextInput,
} from '../components/FormPrimitives';
import { downloadTextFile } from '../utils/exportUtils';

type CandidateStage = 'graduate' | 'student' | 'career-changer' | 'returning';

interface ObjectiveForm {
  stage: CandidateStage;
  background: string;
  targetRole: string;
  targetOrgOrIndustry: string;
  skills: string;
  valueGoal: string;
}

const SAMPLE_OBJ: ObjectiveForm = {
  stage: 'graduate',
  background: 'B.Tech Computer Science graduate',
  targetRole: 'Junior Frontend Developer',
  targetOrgOrIndustry: 'product-led technology companies',
  skills: 'React, TypeScript, responsive UI design, and REST API integration',
  valueGoal: 'deliver accessible, fast web interfaces while growing alongside experienced engineers',
};

function generateObjectives(form: ObjectiveForm) {
  const org = form.targetOrgOrIndustry.trim() || 'a growth-focused organization';
  const goal =
    form.valueGoal.trim().replace(/\.$/, '') ||
    'contribute dependable execution and measurable team outcomes';
  const bg = form.background.trim() || 'motivated professional';

  const stageLead: Record<CandidateStage, string> = {
    graduate: `Motivated ${bg}`,
    student: `Proactive ${bg}`,
    'career-changer': `Adaptable ${bg} transitioning into ${form.targetRole}`,
    returning: `Experienced ${bg} returning to the workforce as a ${form.targetRole}`,
  };

  return [
    {
      label: 'Employer-Value Focused',
      text: `${stageLead[form.stage]} seeking a ${form.targetRole} position within ${org}. Ready to apply hands-on strengths in ${form.skills.trim()} to ${goal}.`,
    },
    {
      label: 'Concise & Direct',
      text: `Seeking a ${form.targetRole} role at ${org} where my background as a ${bg} and practical skills in ${form.skills.trim()} can immediately help ${goal}.`,
    },
    {
      label: 'Skills-Forward Objective',
      text: `Combining practical capability in ${form.skills.trim()} with solid foundations as a ${bg} to step into a ${form.targetRole} role at ${org} and ${goal}.`,
    },
    {
      label: 'Growth & Contribution Balance',
      text: `Dedicated ${bg} pursuing a ${form.targetRole} opportunity with ${org}. Eager to leverage ${form.skills.trim()} to support day-one priorities, ${goal}, and build long-term domain depth.`,
    },
  ];
}

export function ResumeObjectiveTool() {
  const [form, setForm] = useState<ObjectiveForm>(SAMPLE_OBJ);
  const [results, setResults] = useState(() => generateObjectives(SAMPLE_OBJ));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.targetRole.trim()) nextErrors.targetRole = 'Target role is required.';
    if (!form.skills.trim()) nextErrors.skills = 'Please list your relevant skills.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setResults(generateObjectives(form));
  };

  const handleReset = () => {
    setForm({
      stage: 'graduate',
      background: '',
      targetRole: '',
      targetOrgOrIndustry: '',
      skills: '',
      valueGoal: '',
    });
    setResults([]);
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
            Objective Details
          </h2>
          <button
            type="button"
            onClick={() => {
              setForm(SAMPLE_OBJ);
              setResults(generateObjectives(SAMPLE_OBJ));
              setErrors({});
            }}
            className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
          >
            Load sample
          </button>
        </div>

        <FormField label="Candidate Stage" htmlFor="ro-stage">
          <SelectInput
            id="ro-stage"
            value={form.stage}
            onChange={(e) => setForm({ ...form, stage: e.target.value as CandidateStage })}
          >
            <option value="graduate">Fresh Graduate</option>
            <option value="student">Student / Internship Applicant</option>
            <option value="career-changer">Career Changer</option>
            <option value="returning">Returning Professional</option>
          </SelectInput>
        </FormField>

        <FormField label="Degree or Prior Background" htmlFor="ro-bg">
          <TextInput
            id="ro-bg"
            value={form.background}
            onChange={(e) => setForm({ ...form, background: e.target.value })}
            placeholder="e.g. B.Com Honors graduate / former educator"
          />
        </FormField>

        <FormField label="Target Job Role" htmlFor="ro-role" required error={errors.targetRole}>
          <TextInput
            id="ro-role"
            value={form.targetRole}
            onChange={(e) => setForm({ ...form, targetRole: e.target.value })}
            placeholder="e.g. Junior Data Analyst"
          />
        </FormField>

        <FormField label="Target Company or Industry" htmlFor="ro-org">
          <TextInput
            id="ro-org"
            value={form.targetOrgOrIndustry}
            onChange={(e) => setForm({ ...form, targetOrgOrIndustry: e.target.value })}
            placeholder="e.g. Acme Corp or healthcare technology"
          />
        </FormField>

        <FormField label="Key Skills" htmlFor="ro-skills" required error={errors.skills}>
          <TextInput
            id="ro-skills"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
            placeholder="e.g. SQL, Excel modeling, Power BI, statistical analysis"
          />
        </FormField>

        <FormField label="Value You Want to Deliver" htmlFor="ro-goal">
          <TextAreaInput
            id="ro-goal"
            rows={2}
            value={form.valueGoal}
            onChange={(e) => setForm({ ...form, valueGoal: e.target.value })}
            placeholder="e.g. support clear reporting and faster operational decisions"
          />
        </FormField>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95 transition-opacity"
          >
            <Target className="w-4 h-4" />
            <span>Generate Objectives</span>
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
        {results.length > 0 ? (
          <>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#64748B]">
                4 Editable Resume Objective Options
              </span>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    'resume-objectives.txt',
                    results.map((r) => `${r.label}\n${r.text}`).join('\n\n')
                  )
                }
                className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
              >
                Download All (.txt)
              </button>
            </div>
            {results.map((item, idx) => (
              <div
                key={item.label}
                className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                    {item.label}
                  </h3>
                  <CopyActionButton text={item.text} label="Copy" />
                </div>
                <textarea
                  aria-label={`${item.label} editable objective`}
                  rows={3}
                  value={item.text}
                  onChange={(e) =>
                    setResults((prev) =>
                      prev.map((r, i) => (i === idx ? { ...r, text: e.target.value } : r))
                    )
                  }
                  className="w-full rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200/80 dark:border-slate-800 p-3.5 text-sm leading-relaxed text-[#172033] dark:text-slate-100 focus:border-[#6D4AFF] focus:outline-none resize-y"
                />
              </div>
            ))}
          </>
        ) : (
          <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-14 text-center text-sm text-[#64748B]">
            Complete the target role and skills fields to generate tailored resume objectives.
          </div>
        )}
      </div>
    </div>
  );
}

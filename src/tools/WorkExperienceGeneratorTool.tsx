import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { CopyActionButton, DocumentActionBar, FormField, SelectInput, TextInput } from '../components/FormPrimitives';
import { downloadTextFile } from '../utils/exportUtils';

const VERB_SETS: Record<string, string[]> = {
  Engineering: ['Engineered', 'Architected', 'Automated', 'Optimized', 'Delivered'],
  Product: ['Spearheaded', 'Defined', 'Launched', 'Prioritized', 'Scaled'],
  Marketing: ['Executed', 'Grew', 'Repositioned', 'Orchestrated', 'Expanded'],
  Sales: ['Closed', 'Cultivated', 'Exceeded', 'Negotiated', 'Built'],
  Operations: ['Streamlined', 'Coordinated', 'Standardized', 'Reduced', 'Managed'],
  Finance: ['Forecasted', 'Reconciled', 'Audited', 'Modeled', 'Directed'],
  Design: ['Redesigned', 'Prototyped', 'Established', 'Validated', 'Crafted'],
};

export function WorkExperienceGeneratorTool() {
  const [role, setRole] = useState('Operations Analyst');
  const [field, setField] = useState('Operations');
  const [tense, setTense] = useState<'past' | 'present'>('past');
  const [task, setTask] = useState('weekly vendor invoice checks and escalation handoffs');
  const [toolUsed, setToolUsed] = useState('Excel macros and Jira');
  const [outcome, setOutcome] = useState('reducing turnaround time by 28%');
  const [savedBullets, setSavedBullets] = useState<string[]>([]);

  const verbs = VERB_SETS[field] || VERB_SETS.Operations;
  const formatVerb = (v: string) => {
    if (tense === 'past') return v;
    if (v.endsWith('ed')) return v.slice(0, -1);
    return v;
  };

  const cleanTask = task.trim().replace(/\.$/, '') || 'key team workflows';
  const cleanTool = toolUsed.trim();
  const cleanOutcome = outcome.trim().replace(/\.$/, '');

  const generated = [
    `${formatVerb(verbs[0])} ${cleanTask}${cleanTool ? ` using ${cleanTool}` : ''}${cleanOutcome ? `, ${cleanOutcome}` : ''}.`,
    `${formatVerb(verbs[1])} end-to-end execution of ${cleanTask}${cleanTool ? ` across ${cleanTool}` : ''}${cleanOutcome ? `, resulting in ${cleanOutcome}` : ''}.`,
    `${formatVerb(verbs[2])} ${cleanTask} as part of core ${role || 'team'} delivery${cleanOutcome ? `, achieving ${cleanOutcome}` : ''}${cleanTool ? ` with ${cleanTool}` : ''}.`,
    `${formatVerb(verbs[3])} recurring ${cleanTask}${cleanTool ? ` by introducing structured ${cleanTool} workflows` : ''}${cleanOutcome ? ` and ${cleanOutcome}` : ''}.`,
  ];

  const addBullet = (bullet: string) => {
    setSavedBullets((prev) => (prev.includes(bullet) ? prev : [...prev, bullet]));
  };

  const removeBullet = (idx: number) => {
    setSavedBullets((prev) => prev.filter((_, i) => i !== idx));
  };

  const combinedText = savedBullets.map((b) => `• ${b}`).join('\n');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 space-y-4 shadow-soft-purple">
        <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
          Describe Your Work
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Role Title" htmlFor="we-role">
            <TextInput id="we-role" value={role} onChange={(e) => setRole(e.target.value)} />
          </FormField>
          <FormField label="Function" htmlFor="we-field">
            <SelectInput id="we-field" value={field} onChange={(e) => setField(e.target.value)}>
              {Object.keys(VERB_SETS).map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </SelectInput>
          </FormField>
        </div>

        <FormField label="Verb Tense" htmlFor="we-tense">
          <SelectInput id="we-tense" value={tense} onChange={(e) => setTense(e.target.value as 'past' | 'present')}>
            <option value="past">Past Tense (previous roles or completed wins)</option>
            <option value="present">Present Tense (ongoing current responsibilities)</option>
          </SelectInput>
        </FormField>

        <FormField label="Core Task or Responsibility" htmlFor="we-task" required>
          <TextInput
            id="we-task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="e.g., customer onboarding and support documentation"
          />
        </FormField>

        <FormField label="Tools or Methods Used (optional)" htmlFor="we-tool">
          <TextInput
            id="we-tool"
            value={toolUsed}
            onChange={(e) => setToolUsed(e.target.value)}
            placeholder="e.g., SQL, React, Salesforce, HubSpot"
          />
        </FormField>

        <FormField label="Measured Result or Scope (optional)" htmlFor="we-outcome">
          <TextInput
            id="we-outcome"
            value={outcome}
            onChange={(e) => setOutcome(e.target.value)}
            placeholder="e.g., cutting response time by 25%"
          />
        </FormField>
      </div>

      <div className="lg:col-span-7 space-y-6">
        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 shadow-soft-purple space-y-3">
          <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
            Generated Bullet Options
          </h2>
          {generated.map((bullet, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
            >
              <p className="text-sm text-[#1E1B4B] dark:text-violet-100 leading-relaxed">
                &bull; {bullet}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <CopyActionButton text={`• ${bullet}`} label="Copy" />
                <button
                  type="button"
                  onClick={() => addBullet(bullet)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-bold bg-[#EDE9FE] text-[#6D28D9] dark:bg-[#6D28D9]/30 dark:text-[#DDD6FE] hover:bg-[#6D28D9] hover:text-white transition-colors whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 shadow-soft-purple space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
              Your Saved Bullet Stack ({savedBullets.length})
            </h2>
            <DocumentActionBar
              onCopyText={combinedText}
              onDownloadTxt={() => downloadTextFile('work-experience-bullets.txt', combinedText)}
              onReset={() => setSavedBullets([])}
            />
          </div>

          {savedBullets.length === 0 ? (
            <p className="text-sm text-[#64748B] dark:text-violet-300/75">
              Click <strong>Add</strong> on any generated bullet above to build a copy-ready experience list for your resume.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {savedBullets.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start justify-between gap-3 p-3 rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 text-sm text-[#1E1B4B] dark:text-violet-100"
                >
                  <span>&bull; {item}</span>
                  <button
                    type="button"
                    onClick={() => removeBullet(idx)}
                    aria-label="Remove bullet"
                    className="p-1 text-[#64748B] hover:text-rose-600 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { DocumentActionBar, FormField, SelectInput, TextInput } from '../components/FormPrimitives';
import { downloadStructuredPdf, downloadTextFile } from '../utils/exportUtils';

interface RoadmapStage {
  title: string;
  timeframe: string;
  tasks: string[];
}

function buildStages(currentRole: string, targetRole: string, horizon: '6' | '12' | '24', strengths: string): RoadmapStage[] {
  const months = Number(horizon);
  const p1 = Math.max(1, Math.round(months * 0.28));
  const p2 = Math.max(p1 + 1, Math.round(months * 0.68));
  const skillText = strengths.trim() || 'your core domain strengths';

  return [
    {
      title: 'Stage 1 — Foundation & Gap Mapping',
      timeframe: `Months 1–${p1}`,
      tasks: [
        `Compare 8–10 real job descriptions for ${targetRole || 'your target role'} to confirm recurring skills.`,
        `Position ${skillText} clearly as transferable value from ${currentRole || 'your current role'}.`,
        'Close the top 1–2 practical tool or methodology gaps through structured projects.',
      ],
    },
    {
      title: 'Stage 2 — Applied Portfolio & Proof',
      timeframe: `Months ${p1 + 1}–${p2}`,
      tasks: [
        `Deliver one measurable case study or project demonstrating ${targetRole || 'target-role'} judgment.`,
        'Document clear before-and-after metrics so every outcome converts directly into resume bullets.',
        'Request constructive feedback from two peers or mentors working in the destination track.',
      ],
    },
    {
      title: 'Stage 3 — Positioning & Applications',
      timeframe: `Months ${p2 + 1}–${months}`,
      tasks: [
        `Rebuild your resume and LinkedIn headline around ${targetRole || 'your target role'} outcomes.`,
        'Prepare 6 versatile STAR stories covering problem solving, collaboration, and ownership.',
        'Apply selectively to well-matched roles with tailored cover letters and direct outreach.',
      ],
    },
  ];
}

export function CareerPathPlannerTool() {
  const [currentRole, setCurrentRole] = useState('Business Analyst');
  const [targetRole, setTargetRole] = useState('Product Manager');
  const [horizon, setHorizon] = useState<'6' | '12' | '24'>('12');
  const [strengths, setStrengths] = useState('SQL, stakeholder communication, process mapping');
  const [doneKeys, setDoneKeys] = useState<string[]>([]);

  const stages = buildStages(currentRole, targetRole, horizon, strengths);
  const totalTasks = stages.reduce((sum, s) => sum + s.tasks.length, 0);
  const pct = totalTasks ? Math.round((doneKeys.length / totalTasks) * 100) : 0;

  const toggleTask = (key: string) => {
    setDoneKeys((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  const plainText = [
    `Career Path Roadmap: ${currentRole} → ${targetRole} (${horizon} Months)`,
    `Existing Strengths: ${strengths}`,
    `Progress: ${doneKeys.length}/${totalTasks} milestones completed (${pct}%)`,
    '',
    ...stages.flatMap((stage) => [
      `${stage.title} (${stage.timeframe})`,
      ...stage.tasks.map((t, i) => `  [${doneKeys.includes(`${stage.title}-${i}`) ? 'x' : ' '}] ${t}`),
      '',
    ]),
  ].join('\n');

  const handlePdf = () => {
    downloadStructuredPdf({
      title: 'Career Path Roadmap',
      subtitle: `${currentRole} → ${targetRole} (${horizon}-Month Plan)`,
      contactLine: `Core Strengths: ${strengths}`,
      accentHex: '#6D28D9',
      filename: 'career-path-roadmap.pdf',
      blocks: stages.map((s) => ({
        heading: `${s.title} (${s.timeframe})`,
        bullets: s.tasks,
      })),
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 space-y-4 shadow-soft-purple no-print">
        <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
          Define Your Goal
        </h2>
        <FormField label="Current Role or Background" htmlFor="cp-curr">
          <TextInput id="cp-curr" value={currentRole} onChange={(e) => setCurrentRole(e.target.value)} />
        </FormField>
        <FormField label="Target Role" htmlFor="cp-target">
          <TextInput id="cp-target" value={targetRole} onChange={(e) => setTargetRole(e.target.value)} />
        </FormField>
        <FormField label="Timeline Horizon" htmlFor="cp-horizon">
          <SelectInput id="cp-horizon" value={horizon} onChange={(e) => setHorizon(e.target.value as '6' | '12' | '24')}>
            <option value="6">6 Months (Accelerated)</option>
            <option value="12">12 Months (Balanced)</option>
            <option value="24">24 Months (Long-Term)</option>
          </SelectInput>
        </FormField>
        <FormField label="Key Existing Strengths" htmlFor="cp-strengths">
          <TextInput id="cp-strengths" value={strengths} onChange={(e) => setStrengths(e.target.value)} />
        </FormField>

        <div className="pt-2 border-t border-violet-100 dark:border-violet-800/60">
          <div className="flex items-center justify-between text-xs font-bold mb-1.5">
            <span className="text-[#1E1B4B] dark:text-white">Milestone Progress</span>
            <span className="text-[#6D28D9] dark:text-[#A78BFA] tabular-nums">{pct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-[#EDE9FE] dark:bg-[#0F0D24] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#6D28D9] to-[#F97316] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-8 space-y-5">
        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3 no-print">
          <span className="text-xs font-bold text-[#64748B] dark:text-violet-300/80">
            {currentRole} &rarr; {targetRole} ({horizon} mo)
          </span>
          <DocumentActionBar
            onCopyText={plainText}
            onDownloadPdf={handlePdf}
            onDownloadTxt={() => downloadTextFile('career-path-roadmap.txt', plainText)}
            onPrint={() => window.print()}
            onReset={() => setDoneKeys([])}
          />
        </div>

        <div className="print-only-container space-y-4">
          {stages.map((stage) => (
            <section
              key={stage.title}
              className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 shadow-soft-purple"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-violet-100 dark:border-violet-800/60">
                <h3 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
                  {stage.title}
                </h3>
                <span className="text-xs font-bold text-[#F97316]">{stage.timeframe}</span>
              </div>
              <ul className="space-y-2.5">
                {stage.tasks.map((task, idx) => {
                  const key = `${stage.title}-${idx}`;
                  const checked = doneKeys.includes(key);
                  return (
                    <li key={key}>
                      <button
                        type="button"
                        onClick={() => toggleTask(key)}
                        className="w-full text-left flex items-start gap-3 p-3 rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100/80 dark:border-violet-800/50 hover:border-[#A78BFA] transition-colors"
                      >
                        {checked ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-5 h-5 text-[#A78BFA] shrink-0 mt-0.5" />
                        )}
                        <span
                          className={`text-sm leading-relaxed ${
                            checked
                              ? 'line-through text-[#64748B]'
                              : 'text-[#1E1B4B] dark:text-violet-100'
                          }`}
                        >
                          {task}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { DocumentActionBar, FormField, TextAreaInput } from '../components/FormPrimitives';
import { downloadTextFile } from '../utils/exportUtils';

const DEFAULT_MY_SKILLS = 'React, TypeScript, CSS, Figma, Accessibility, Git, REST APIs, Performance Profiling';
const DEFAULT_TARGET_SKILLS = 'React, TypeScript, Accessibility, Storybook, Visual Regression Testing, Figma, Design Tokens, Git';

function parseSkillList(input: string): string[] {
  return Array.from(
    new Set(
      input
        .split(/[\n,;]+/)
        .map((s) => s.trim())
        .filter((s) => s.length > 0)
    )
  );
}

export function ProfessionalSkillsMatcherTool() {
  const [mySkillsText, setMySkillsText] = useState(DEFAULT_MY_SKILLS);
  const [targetSkillsText, setTargetSkillsText] = useState(DEFAULT_TARGET_SKILLS);

  const result = useMemo(() => {
    const mine = parseSkillList(mySkillsText);
    const target = parseSkillList(targetSkillsText);
    const mineLower = new Set(mine.map((s) => s.toLowerCase()));
    const targetLower = new Set(target.map((s) => s.toLowerCase()));

    const matched = target.filter((s) => mineLower.has(s.toLowerCase()));
    const gaps = target.filter((s) => !mineLower.has(s.toLowerCase()));
    const bonus = mine.filter((s) => !targetLower.has(s.toLowerCase()));
    const pct = target.length ? Math.round((matched.length / target.length) * 100) : 0;

    return { mine, target, matched, gaps, bonus, pct };
  }, [mySkillsText, targetSkillsText]);

  const summaryText = [
    `Skill Fit Snapshot: ${result.matched.length}/${result.target.length} target skills matched (${result.pct}%)`,
    `Matched Strengths: ${result.matched.join(', ') || 'None'}`,
    `Skill Gaps to Build or Note: ${result.gaps.join(', ') || 'None'}`,
    `Additional Differentiators: ${result.bonus.join(', ') || 'None'}`,
  ].join('\n\n');

  const exportCsv = () => {
    const rows = [
      'Skill,Category',
      ...result.matched.map((s) => `"${s.replace(/"/g, '""')}",Matched`),
      ...result.gaps.map((s) => `"${s.replace(/"/g, '""')}",Gap`),
      ...result.bonus.map((s) => `"${s.replace(/"/g, '""')}",Bonus Strength`),
    ].join('\n');
    downloadTextFile('skills-match-matrix.csv', rows, 'text/csv;charset=utf-8');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 shadow-soft-purple">
          <FormField label="Your Current Skills (comma or line separated)" htmlFor="sm-mine">
            <TextAreaInput
              id="sm-mine"
              rows={6}
              value={mySkillsText}
              onChange={(e) => setMySkillsText(e.target.value)}
            />
          </FormField>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 shadow-soft-purple">
          <FormField label="Target Job Required Skills (comma or line separated)" htmlFor="sm-target">
            <TextAreaInput
              id="sm-target"
              rows={6}
              value={targetSkillsText}
              onChange={(e) => setTargetSkillsText(e.target.value)}
            />
          </FormField>
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 shadow-soft-purple space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
              Role Competency Comparison
            </p>
            <h2 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white mt-0.5 tabular-nums">
              {result.matched.length} of {result.target.length} Required Skills Matched ({result.pct}%)
            </h2>
          </div>
          <DocumentActionBar
            onCopyText={summaryText}
            onDownloadCsv={exportCsv}
            onDownloadTxt={() => downloadTextFile('skills-match-summary.txt', summaryText)}
            onReset={() => {
              setMySkillsText(DEFAULT_MY_SKILLS);
              setTargetSkillsText(DEFAULT_TARGET_SKILLS);
            }}
          />
        </div>

        <div className="h-3 w-full rounded-full bg-[#EDE9FE] dark:bg-[#0F0D24] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#6D28D9] to-[#22C55E] transition-all duration-300"
            style={{ width: `${result.pct}%` }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-emerald-200/80 dark:border-emerald-800/50 p-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-3">
              Matched ({result.matched.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {result.matched.map((skill) => (
                <span key={skill} className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 text-xs font-semibold">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-orange-200/80 dark:border-orange-800/50 p-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C] dark:text-[#FDBA74] mb-3">
              Skill Gaps ({result.gaps.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {result.gaps.length === 0 ? (
                <p className="text-xs text-[#64748B]">No gaps detected.</p>
              ) : (
                result.gaps.map((skill) => (
                  <span key={skill} className="px-2.5 py-1 rounded-full bg-[#FFEDD5] dark:bg-[#F97316]/25 text-[#C2410C] dark:text-[#FED7AA] text-xs font-semibold">
                    {skill}
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-200 dark:border-violet-800/60 p-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-[#C4B5FD] mb-3">
              Bonus Strengths ({result.bonus.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {result.bonus.map((skill) => (
                <span key={skill} className="px-2.5 py-1 rounded-full bg-[#EDE9FE] dark:bg-[#6D28D9]/30 text-[#5B21B6] dark:text-[#DDD6FE] text-xs font-semibold">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

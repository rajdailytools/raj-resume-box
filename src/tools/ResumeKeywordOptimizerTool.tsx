import { useMemo, useState } from 'react';
import { DocumentActionBar, FormField, TextAreaInput } from '../components/FormPrimitives';
import { downloadTextFile } from '../utils/exportUtils';

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'your', 'will', 'have', 'has', 'are', 'was',
  'were', 'not', 'but', 'all', 'any', 'can', 'our', 'you', 'they', 'their', 'into', 'over', 'more',
  'than', 'then', 'such', 'also', 'able', 'about', 'across', 'must', 'should', 'using', 'work',
  'role', 'team', 'years', 'experience', 'strong', 'skills', 'ability', 'including', 'required',
  'preferred', 'within', 'well', 'both', 'plus', 'who', 'what', 'when', 'where', 'how', 'per', 'via',
]);

function extractTerms(text: string): Map<string, number> {
  const counts = new Map<string, number>();
  const matches = text.toLowerCase().match(/[a-z][a-z0-9+#.-]{2,}/g) || [];
  for (const token of matches) {
    const clean = token.replace(/[.,-]+$/, '');
    if (clean.length < 3 || STOP_WORDS.has(clean)) continue;
    counts.set(clean, (counts.get(clean) || 0) + 1);
  }
  return counts;
}

const DEFAULT_RESUME = `Frontend Developer with 4 years building accessible React, TypeScript, and Tailwind CSS applications. Experienced with REST APIs, automated testing, Git workflows, performance optimization, and Agile sprints.`;
const DEFAULT_JD = `We are seeking a Frontend Engineer experienced in React, TypeScript, Next.js, GraphQL, REST APIs, Docker, Accessibility, automated testing, and performance optimization. Familiarity with CI/CD pipelines and Tailwind CSS is a plus.`;

export function ResumeKeywordOptimizerTool() {
  const [resumeText, setResumeText] = useState(DEFAULT_RESUME);
  const [jobDesc, setJobDesc] = useState(DEFAULT_JD);

  const analysis = useMemo(() => {
    const resumeMap = extractTerms(resumeText);
    const jdMap = extractTerms(jobDesc);
    const entries = Array.from(jdMap.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 30);

    const matched = entries
      .filter(([term]) => resumeMap.has(term))
      .map(([term, jdCount]) => ({ term, jdCount, resumeCount: resumeMap.get(term) || 0 }));

    const missing = entries
      .filter(([term]) => !resumeMap.has(term))
      .map(([term, jdCount]) => ({ term, jdCount, resumeCount: 0 }));

    const pct = entries.length ? Math.round((matched.length / entries.length) * 100) : 0;
    return { entries, matched, missing, pct };
  }, [resumeText, jobDesc]);

  const exportCsv = () => {
    const rows = [
      'Keyword,Status,JD Count,Resume Count',
      ...analysis.matched.map((m) => `${m.term},Matched,${m.jdCount},${m.resumeCount}`),
      ...analysis.missing.map((m) => `${m.term},Missing,${m.jdCount},0`),
    ].join('\n');
    downloadTextFile('resume-keyword-gap.csv', rows, 'text/csv;charset=utf-8');
  };

  const summaryText = [
    `Keyword Match: ${analysis.matched.length}/${analysis.entries.length} (${analysis.pct}%)`,
    `Matched: ${analysis.matched.map((m) => m.term).join(', ') || 'None'}`,
    `Missing: ${analysis.missing.map((m) => m.term).join(', ') || 'None'}`,
  ].join('\n\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 shadow-soft-purple">
          <FormField label="Your Resume Text" htmlFor="ko-resume">
            <TextAreaInput
              id="ko-resume"
              rows={9}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
            />
          </FormField>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 shadow-soft-purple">
          <FormField label="Target Job Description" htmlFor="ko-jd">
            <TextAreaInput
              id="ko-jd"
              rows={9}
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
            />
          </FormField>
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 shadow-soft-purple space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
              Literal Term Overlap (Local)
            </p>
            <h2 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white mt-0.5 tabular-nums">
              {analysis.matched.length} / {analysis.entries.length} Keywords Matched ({analysis.pct}%)
            </h2>
          </div>
          <DocumentActionBar
            onCopyText={summaryText}
            onDownloadCsv={exportCsv}
            onDownloadTxt={() => downloadTextFile('resume-keyword-summary.txt', summaryText)}
            onReset={() => {
              setResumeText(DEFAULT_RESUME);
              setJobDesc(DEFAULT_JD);
            }}
          />
        </div>

        <div className="h-3 w-full rounded-full bg-[#EDE9FE] dark:bg-[#0F0D24] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#6D28D9] to-[#F97316] transition-all duration-300"
            style={{ width: `${analysis.pct}%` }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-emerald-200/70 dark:border-emerald-800/50 p-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-3">
              Matched Keywords ({analysis.matched.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {analysis.matched.length === 0 ? (
                <p className="text-xs text-[#64748B]">No overlapping keywords found yet.</p>
              ) : (
                analysis.matched.map((item) => (
                  <span
                    key={item.term}
                    className="px-2.5 py-1 rounded-full bg-emerald-100/90 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 text-xs font-semibold tabular-nums"
                  >
                    {item.term} ({item.resumeCount}&times;)
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-orange-200/80 dark:border-orange-800/50 p-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C] dark:text-[#FDBA74] mb-3">
              Missing From Resume ({analysis.missing.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {analysis.missing.length === 0 ? (
                <p className="text-xs text-[#64748B]">Every top keyword from the job description is covered.</p>
              ) : (
                analysis.missing.map((item) => (
                  <span
                    key={item.term}
                    className="px-2.5 py-1 rounded-full bg-[#FFEDD5] dark:bg-[#F97316]/25 text-[#C2410C] dark:text-[#FED7AA] text-xs font-semibold tabular-nums"
                  >
                    {item.term} ({item.jdCount}&times; in JD)
                  </span>
                ))
              )}
            </div>
            <p className="mt-3 text-[11px] text-[#64748B]">
              Add missing terms only where they accurately describe your real skills and experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

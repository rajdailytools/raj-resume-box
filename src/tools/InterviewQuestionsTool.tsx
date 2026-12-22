import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { DocumentActionBar, FormField, SelectInput, TextAreaInput } from '../components/FormPrimitives';
import { downloadStructuredPdf, downloadTextFile } from '../utils/exportUtils';

const QUESTION_BANK: Record<string, { q: string; cue: string }[]> = {
  Software: [
    { q: 'Walk me through a tricky technical bug you diagnosed and fixed from start to finish.', cue: 'Highlight root-cause investigation, testing discipline, and prevention.' },
    { q: 'Tell me about a time you balanced shipping speed against code maintainability.', cue: 'Explain the trade-off, stakeholder communication, and follow-up plan.' },
    { q: 'Describe a system or feature you designed that scaled beyond initial expectations.', cue: 'Focus on architecture choices, bottlenecks solved, and measurable impact.' },
    { q: 'How do you handle constructive disagreement during a code review?', cue: 'Show curiosity, objective criteria, and commitment to team velocity.' },
  ],
  Product: [
    { q: 'Tell me about a feature you deprioritized despite strong stakeholder requests.', cue: 'Explain evidence, user value, and how you preserved alignment.' },
    { q: 'Describe a launch that did not hit its initial metric target. What did you learn?', cue: 'Show ownership, data analysis, and concrete iteration.' },
    { q: 'How do you decide which customer problems deserve engineering capacity first?', cue: 'Walk through discovery evidence, impact vs. effort, and business alignment.' },
    { q: 'Share an example of aligning Engineering, Design, and Sales around a tight deadline.', cue: 'Highlight clear communication, scope checkpoints, and outcomes.' },
  ],
  Marketing: [
    { q: 'Walk through a campaign you led end to end and how you measured success.', cue: 'Cite target audience, channel strategy, hypothesis, and results.' },
    { q: 'Tell me about an experiment that underperformed and how you pivoted.', cue: 'Show analytical objectivity and faster learning cycles.' },
    { q: 'How do you collaborate with Sales or Product to keep messaging grounded?', cue: 'Emphasize customer interviews, feedback loops, and shared KPIs.' },
    { q: 'Describe how you allocate a constrained budget across brand and acquisition.', cue: 'Show prioritization tied to pipeline stages and payback.' },
  ],
  Operations: [
    { q: 'Describe a repetitive process you streamlined or automated.', cue: 'Quantify time saved, fewer errors, or faster turnaround.' },
    { q: 'Tell me about a time priorities shifted suddenly mid-week. How did you adapt?', cue: 'Show calm triage, proactive communication, and on-time delivery.' },
    { q: 'Share an example of solving a recurring cross-team handoff bottleneck.', cue: 'Explain root causes, ownership agreements, and ongoing monitoring.' },
    { q: 'How do you maintain quality standards while scaling volume?', cue: 'Focus on checklists, metrics, and exception handling.' },
  ],
  Finance: [
    { q: 'Tell me about a forecast variance you uncovered and what action followed.', cue: 'Walk through analytical rigor, assumptions, and leadership decision impact.' },
    { q: 'Describe how you communicate complex financial models to non-finance teams.', cue: 'Emphasize clarity, decision options, and risk framing.' },
    { q: 'Share a time you tightened monthly close or reconciliation accuracy.', cue: 'Highlight controls, automation, and days saved.' },
    { q: 'Walk through a recommendation where you weighed risk against growth.', cue: 'Focus on scenario analysis and clear downside protection.' },
  ],
  General: [
    { q: 'Tell me about a project you are especially proud of and your exact contribution.', cue: 'Use STAR: Situation, Task, Action, Result.' },
    { q: 'Describe a time you resolved tension with a teammate or stakeholder.', cue: 'Highlight listening, shared goals, and constructive follow-through.' },
    { q: 'Tell me about a time you had to learn an unfamiliar tool or domain quickly.', cue: 'Show resourcefulness, structured learning, and practical output.' },
    { q: 'What motivates you most in this next step of your career?', cue: 'Connect your strengths to the role’s core challenges.' },
  ],
};

export function InterviewQuestionsTool() {
  const [track, setTrack] = useState('Software');
  const [level, setLevel] = useState('Mid-Level');
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [practiced, setPracticed] = useState<string[]>([]);

  const questions = [...(QUESTION_BANK[track] || []), ...(track !== 'General' ? QUESTION_BANK.General.slice(0, 2) : [])];

  const togglePracticed = (q: string) => {
    setPracticed((prev) => (prev.includes(q) ? prev.filter((item) => item !== q) : [...prev, q]));
  };

  const exportText = [
    `RajResumeBox Interview Prep Deck — ${track} (${level})`,
    `Practiced: ${practiced.length}/${questions.length}`,
    '',
    ...questions.map(
      (item, idx) =>
        `${idx + 1}. ${item.q}\n   Focus: ${item.cue}\n   My Notes: ${notes[item.q]?.trim() || '(Add your STAR story here)'}\n`
    ),
  ].join('\n');

  const handlePdf = () => {
    downloadStructuredPdf({
      title: `${track} Interview Prep Sheet`,
      subtitle: `${level} Level · ${questions.length} Practice Questions`,
      accentHex: '#6D28D9',
      filename: `interview-questions-${track.toLowerCase()}.pdf`,
      blocks: questions.map((item, idx) => ({
        heading: `Question ${idx + 1}`,
        subheading: item.q,
        body: `What to cover: ${item.cue}${notes[item.q]?.trim() ? `\n\nYour STAR Notes:\n${notes[item.q].trim()}` : ''}`,
      })),
    });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4 shadow-soft-purple no-print">
        <div className="grid grid-cols-2 gap-3 w-full sm:w-auto sm:min-w-[340px]">
          <FormField label="Career Track" htmlFor="iq-track">
            <SelectInput id="iq-track" value={track} onChange={(e) => setTrack(e.target.value)}>
              {Object.keys(QUESTION_BANK).map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </SelectInput>
          </FormField>
          <FormField label="Seniority" htmlFor="iq-level">
            <SelectInput id="iq-level" value={level} onChange={(e) => setLevel(e.target.value)}>
              <option value="Fresher / Entry">Fresher / Entry</option>
              <option value="Mid-Level">Mid-Level</option>
              <option value="Senior / Lead">Senior / Lead</option>
              <option value="Manager / Director">Manager / Director</option>
            </SelectInput>
          </FormField>
        </div>

        <DocumentActionBar
          onCopyText={exportText}
          onDownloadPdf={handlePdf}
          onDownloadTxt={() => downloadTextFile(`interview-prep-${track.toLowerCase()}.txt`, exportText)}
          onPrint={() => window.print()}
          onReset={() => {
            setNotes({});
            setPracticed([]);
          }}
        />
      </div>

      <div className="space-y-4">
        {questions.map((item, idx) => {
          const isDone = practiced.includes(item.q);
          return (
            <section
              key={item.q}
              className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 shadow-soft-purple space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
                    Question {idx + 1} &middot; {level}
                  </span>
                  <h3 className="text-base font-extrabold text-[#1E1B4B] dark:text-white leading-snug">
                    {item.q}
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-violet-200/80">
                    <strong className="text-[#1E1B4B] dark:text-violet-100">STAR Focus:</strong> {item.cue}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => togglePracticed(item.q)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shrink-0 border transition-colors ${
                    isDone
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-900/30 dark:border-emerald-700 dark:text-emerald-300'
                      : 'bg-[#F8F7FF] border-violet-200 text-[#64748B] dark:bg-[#0F0D24] dark:border-violet-800'
                  }`}
                >
                  {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                  <span>{isDone ? 'Practiced' : 'Mark Done'}</span>
                </button>
              </div>

              <TextAreaInput
                rows={2}
                value={notes[item.q] || ''}
                onChange={(e) => setNotes((prev) => ({ ...prev, [item.q]: e.target.value }))}
                placeholder="Write your Situation, Task, Action, and Result talking points here (stays strictly in your browser)..."
              />
            </section>
          );
        })}
      </div>
    </div>
  );
}

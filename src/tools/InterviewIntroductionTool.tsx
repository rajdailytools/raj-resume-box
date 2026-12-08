import { useState } from 'react';
import { Clock, Mic } from 'lucide-react';
import {
  DocumentActionBar,
  FormField,
  SelectInput,
  TextAreaInput,
  TextInput,
} from '../components/FormPrimitives';
import { downloadPlainLetterPdf, downloadTextFile } from '../utils/exportUtils';

type PitchDuration = '30s' | '60s' | '90s';

interface IntroForm {
  name: string;
  targetRole: string;
  targetCompany: string;
  currentRole: string;
  education: string;
  yearsExp: string;
  skills: string;
  achievement: string;
  motivation: string;
  duration: PitchDuration;
}

interface IntroResult {
  presentCue: string;
  pastCue: string;
  futureCue: string;
  fullScript: string;
}

const SAMPLE_INTRO: IntroForm = {
  name: 'Siddharth Rao',
  targetRole: 'QA Automation Lead',
  targetCompany: 'ClearGrid Technologies',
  currentRole: 'Software QA Engineer focusing on Playwright web testing',
  education: 'B.E. in Information Technology from Pune University',
  yearsExp: '4',
  skills: 'Playwright, TypeScript, CI/CD release pipelines, and API regression testing',
  achievement:
    'converted our manual release checklist into automated CI test suites, cutting pre-release defects by 38%',
  motivation:
    'your engineering team is scaling multi-region releases where dependable quality infrastructure makes a direct customer impact',
  duration: '60s',
};

function buildInterviewIntro(form: IntroForm): IntroResult {
  const companyRef = form.targetCompany.trim() || 'your team';
  const expText = form.yearsExp.trim()
    ? `over the past ${form.yearsExp.trim()} years`
    : 'through my recent projects and training';

  const present = `Hi, I’m ${form.name.trim()}. Currently, I’m a ${form.currentRole.trim()}${
    form.skills.trim() ? `, working closely with ${form.skills.trim()}` : ''
  }.`;

  const pastShort = form.achievement.trim()
    ? `Recently, I ${form.achievement.trim().replace(/\.$/, '')}.`
    : `My background includes ${form.education.trim() || 'hands-on project delivery'} focused on reliable execution.`;

  const pastDetailed = [
    form.education.trim() ? `I completed my ${form.education.trim().replace(/\.$/, '')}, and ${expText}` : `${expText[0].toUpperCase()}${expText.slice(1)}`,
    form.achievement.trim()
      ? `a standout highlight was when I ${form.achievement.trim().replace(/\.$/, '')}.`
      : `I focused on building clean, measurable solutions with cross-functional partners.`,
  ].join(', ');

  const pastFull = `${pastDetailed} Working across collaborative teams taught me how to spot bottlenecks early, communicate clearly with stakeholders, and stay accountable for end-to-end quality.`;

  const future = form.motivation.trim()
    ? `I’m genuinely excited about the ${form.targetRole.trim()} role at ${companyRef} because ${form.motivation.trim().replace(/\.$/, '')}, and I’d love to bring my hands-on experience to support that next phase.`
    : `I’m excited about the ${form.targetRole.trim()} opportunity at ${companyRef} because it aligns closely with my core strengths and where I want to create value next.`;

  const pastChoice =
    form.duration === '30s' ? pastShort : form.duration === '90s' ? pastFull : pastDetailed;

  return {
    presentCue: present,
    pastCue: pastChoice,
    futureCue: future,
    fullScript: `${present}\n\n${pastChoice}\n\n${future}`,
  };
}

export function InterviewIntroductionTool() {
  const [form, setForm] = useState<IntroForm>(SAMPLE_INTRO);
  const [result, setResult] = useState<IntroResult | null>(() => buildInterviewIntro(SAMPLE_INTRO));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Your name is required.';
    if (!form.targetRole.trim()) nextErrors.targetRole = 'Target role is required.';
    if (!form.currentRole.trim()) nextErrors.currentRole = 'Current role or student status is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setResult(buildInterviewIntro(form));
  };

  const handleReset = () => {
    setForm({
      name: '',
      targetRole: '',
      targetCompany: '',
      currentRole: '',
      education: '',
      yearsExp: '',
      skills: '',
      achievement: '',
      motivation: '',
      duration: '60s',
    });
    setResult(null);
    setErrors({});
  };

  const wordCount = result?.fullScript.trim()
    ? result.fullScript.trim().split(/\s+/).length
    : 0;
  const estSeconds = Math.max(10, Math.round((wordCount / 135) * 60));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 space-y-4 no-print"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#172033] dark:text-[#F8FAFC]">
            Your Story Inputs
          </h2>
          <button
            type="button"
            onClick={() => {
              setForm(SAMPLE_INTRO);
              setResult(buildInterviewIntro(SAMPLE_INTRO));
              setErrors({});
            }}
            className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
          >
            Load sample
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Your Name" htmlFor="ii-name" required error={errors.name}>
            <TextInput
              id="ii-name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </FormField>
          <FormField label="Target Speaking Length" htmlFor="ii-dur">
            <SelectInput
              id="ii-dur"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value as PitchDuration })}
            >
              <option value="30s">30-Second Elevator Pitch</option>
              <option value="60s">60-Second Standard</option>
              <option value="90s">90-Second Detailed</option>
            </SelectInput>
          </FormField>
          <FormField label="Target Role" htmlFor="ii-role" required error={errors.targetRole}>
            <TextInput
              id="ii-role"
              value={form.targetRole}
              onChange={(e) => setForm({ ...form, targetRole: e.target.value })}
            />
          </FormField>
          <FormField label="Target Company" htmlFor="ii-comp" hint="Optional">
            <TextInput
              id="ii-comp"
              value={form.targetCompany}
              onChange={(e) => setForm({ ...form, targetCompany: e.target.value })}
            />
          </FormField>
        </div>

        <FormField
          label="Current Role or Student Status"
          htmlFor="ii-curr"
          required
          error={errors.currentRole}
        >
          <TextInput
            id="ii-curr"
            value={form.currentRole}
            onChange={(e) => setForm({ ...form, currentRole: e.target.value })}
            placeholder="e.g. Final-year MBA student / Backend Engineer at Acme"
          />
        </FormField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Education Background" htmlFor="ii-edu">
            <TextInput
              id="ii-edu"
              value={form.education}
              onChange={(e) => setForm({ ...form, education: e.target.value })}
            />
          </FormField>
          <FormField label="Years of Experience" htmlFor="ii-yrs" hint="Leave blank if fresher">
            <TextInput
              id="ii-yrs"
              value={form.yearsExp}
              onChange={(e) => setForm({ ...form, yearsExp: e.target.value })}
            />
          </FormField>
        </div>

        <FormField label="Key Skills" htmlFor="ii-skills">
          <TextInput
            id="ii-skills"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
          />
        </FormField>

        <FormField label="Standout Achievement or Project" htmlFor="ii-ach">
          <TextAreaInput
            id="ii-ach"
            rows={2}
            value={form.achievement}
            onChange={(e) => setForm({ ...form, achievement: e.target.value })}
          />
        </FormField>

        <FormField label="Why This Role / Company?" htmlFor="ii-why">
          <TextAreaInput
            id="ii-why"
            rows={2}
            value={form.motivation}
            onChange={(e) => setForm({ ...form, motivation: e.target.value })}
          />
        </FormField>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95"
          >
            <Mic className="w-4 h-4" />
            <span>Generate Script</span>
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
        {result ? (
          <>
            <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3 no-print">
              <div className="flex items-center gap-2 text-xs text-[#64748B]">
                <Clock className="w-4 h-4 text-[#6D4AFF] dark:text-[#A78BFA]" />
                <span className="font-mono tabular-nums font-semibold text-[#172033] dark:text-[#F8FAFC]">
                  ~{estSeconds}s speaking time
                </span>
                <span>&middot;</span>
                <span className="font-mono tabular-nums">{wordCount} words</span>
              </div>
              <DocumentActionBar
                onCopyText={result.fullScript}
                onDownloadPdf={() =>
                  downloadPlainLetterPdf(
                    `Interview Self-Introduction — ${form.targetRole}`,
                    result.fullScript,
                    'interview-introduction-script.pdf'
                  )
                }
                onDownloadTxt={() =>
                  downloadTextFile('interview-introduction.txt', result.fullScript)
                }
                onPrint={() => window.print()}
              />
            </div>

            {/* Editable Full Script */}
            <div className="print-only-container rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6">
              <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC] mb-3">
                Complete Practice Script (Editable)
              </h3>
              <textarea
                aria-label="Editable interview introduction script"
                rows={11}
                value={result.fullScript}
                onChange={(e) => setResult({ ...result, fullScript: e.target.value })}
                className="w-full bg-transparent text-sm leading-relaxed text-[#172033] dark:text-slate-100 focus:outline-none resize-y font-sans"
              />
            </div>

            {/* Present-Past-Future Cue Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 no-print">
              {[
                { step: '01. Present', text: result.presentCue },
                { step: '02. Past Proof', text: result.pastCue },
                { step: '03. Future Fit', text: result.futureCue },
              ].map((cue) => (
                <div
                  key={cue.step}
                  className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-4"
                >
                  <p className="text-xs font-bold text-[#6D4AFF] dark:text-[#A78BFA]">{cue.step}</p>
                  <p className="mt-2 text-xs text-[#64748B] dark:text-slate-300 leading-relaxed">
                    {cue.text}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-14 text-center text-sm text-[#64748B]">
            Fill in your current status and target role to generate a structured Present–Past–Future
            interview introduction.
          </div>
        )}
      </div>
    </div>
  );
}

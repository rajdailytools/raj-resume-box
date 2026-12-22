import { useState } from 'react';
import { AlertCircle, CheckCircle2, Upload } from 'lucide-react';
import { DocumentActionBar, FormField, TextAreaInput } from '../components/FormPrimitives';
import { downloadTextFile, extractResumeFileText } from '../utils/exportUtils';

const SAMPLE_RESUME = `Aarav Mehta
aarav.mehta@example.com | +91 98765 43210 | Bengaluru, India | linkedin.com/in/aaravmehta

SUMMARY
Results-oriented Product Analyst with 5 years of experience translating usage analytics into product roadmap wins across B2B SaaS platforms.

EXPERIENCE
Senior Product Analyst — FinEdge Cloud (2022 – Present)
- Led funnel redesign analysis that improved trial-to-paid conversion by 19%.
- Responsible for tracking weekly activation metrics across 4 product squads.
- Automated stakeholder KPI decks, saving 5 hours every week.

EDUCATION
B.Tech in Computer Science — NIT Surathkal (2016 – 2020)

SKILLS
SQL, Python, Amplitude, Tableau, A/B Testing, Jira`;

const WEAK_PHRASES = [
  'responsible for',
  'helped with',
  'worked on',
  'assisted in',
  'duties included',
  'hardworking',
  'team player',
  'go-getter',
  'think outside the box',
];

const STRONG_VERBS = [
  'led', 'built', 'created', 'designed', 'launched', 'automated', 'reduced', 'improved',
  'increased', 'delivered', 'streamlined', 'managed', 'engineered', 'analyzed', 'developed',
];

export function ResumeCheckerTool() {
  const [text, setText] = useState(SAMPLE_RESUME);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  const lower = text.toLowerCase();
  const words = text.trim() ? text.trim().split(/\s+/) : [];
  const wordCount = words.length;
  const lines = text.split('\n').filter((l) => l.trim().length > 0);

  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text);
  const hasPhone = /(\+?\d[\d\s\-()]{7,}\d)/.test(text);
  const hasLinkedIn = /linkedin\.com|github\.com|portfolio/i.test(text);
  const sections = {
    summary: /\b(summary|profile|objective|about)\b/i.test(text),
    experience: /\b(experience|employment|work history|career)\b/i.test(text),
    education: /\b(education|academic|university|degree|b\.tech|b\.s|m\.s)\b/i.test(text),
    skills: /\b(skills|technologies|competencies|tools)\b/i.test(text),
  };

  const weakHits = WEAK_PHRASES.filter((phrase) => lower.includes(phrase));
  const strongHits = STRONG_VERBS.filter((verb) => new RegExp(`\\b${verb}\\b`, 'i').test(text));
  const metricsCount = (text.match(/\b\d+(?:%|k|m|x|\+)?\b/gi) || []).length;
  const bulletCount = lines.filter((l) => /^\s*[-•*]/.test(l)).length;
  const longLines = lines.filter((l) => l.split(/\s+/).length > 38).length;

  const checks = [
    { label: 'Contact email present', ok: hasEmail, tip: 'Include a clear, professional email address.' },
    { label: 'Phone number detected', ok: hasPhone, tip: 'Add a reachable phone number with country code if applying internationally.' },
    { label: 'Portfolio or LinkedIn link', ok: hasLinkedIn, tip: 'Adding LinkedIn or portfolio links strengthens credibility.' },
    { label: 'Summary / Profile section', ok: sections.summary, tip: 'Lead with a 2–3 line summary stating your target focus.' },
    { label: 'Work Experience section', ok: sections.experience, tip: 'Add an Experience or Projects heading so reviewers can scan your impact.' },
    { label: 'Education section', ok: sections.education, tip: 'List degree, institution, and graduation year.' },
    { label: 'Skills section', ok: sections.skills, tip: 'Group relevant technical and workplace skills cleanly.' },
    { label: 'Balanced word length (250–800 words)', ok: wordCount >= 250 && wordCount <= 800, tip: `Current word count is ${wordCount}. Aim for concise, scannable density.` },
    { label: 'Uses measurable numbers / outcomes', ok: metricsCount >= 2, tip: 'Add numbers (percentages, volume, savings, or team scope) where truthful.' },
    { label: 'Avoids weak cliché phrases', ok: weakHits.length === 0, tip: weakHits.length ? `Consider tightening: ${weakHits.join(', ')}.` : 'Clean, direct phrasing detected.' },
  ];

  const passedCount = checks.filter((c) => c.ok).length;
  const scorePct = Math.round((passedCount / checks.length) * 100);

  const reportText = [
    'RajResumeBox — Local Resume Quality Audit',
    `Readiness Checklist Score: ${passedCount}/${checks.length} checks (${scorePct}%)`,
    `Word Count: ${wordCount} · Bullet Lines: ${bulletCount} · Strong Verbs Found: ${strongHits.length}`,
    '',
    ...checks.map((c) => `[${c.ok ? 'PASS' : 'FIX'}] ${c.label}${c.ok ? '' : ` — ${c.tip}`}`),
  ].join('\n');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const result = await extractResumeFileText(file);
      if (result.text) setText(result.text);
      setUploadNotice(result.warning || `Loaded "${file.name}" locally in your browser.`);
    } catch (err) {
      setUploadNotice(err instanceof Error ? err.message : 'Unable to read file.');
    }
    e.target.value = '';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 space-y-4 shadow-soft-purple">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
            Paste or Upload Resume
          </h2>
          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#EDE9FE] text-[#6D28D9] dark:bg-[#6D28D9]/30 dark:text-[#DDD6FE] cursor-pointer hover:brightness-95 transition">
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Local File</span>
            <input type="file" accept=".txt,.md,.docx,.rtf,.html,.htm,.pdf" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>

        {uploadNotice && (
          <p className="text-xs rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-200 dark:border-violet-800 px-3 py-2 text-[#1E1B4B] dark:text-violet-100">
            {uploadNotice}
          </p>
        )}

        <FormField label="Resume Text" htmlFor="rc-text" hint={`${wordCount} words · ${bulletCount} bullets`}>
          <TextAreaInput id="rc-text" rows={16} value={text} onChange={(e) => setText(e.target.value)} />
        </FormField>

        <DocumentActionBar
          onCopyText={reportText}
          onDownloadTxt={() => downloadTextFile('resume-quality-audit.txt', reportText)}
          onReset={() => {
            setText(SAMPLE_RESUME);
            setUploadNotice(null);
          }}
        />
      </div>

      <div className="lg:col-span-6 space-y-5">
        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 shadow-soft-purple">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
                Local Quality Checklist
              </p>
              <h3 className="text-3xl font-extrabold text-[#1E1B4B] dark:text-white mt-1 tabular-nums">
                {passedCount} / {checks.length} Passed
              </h3>
              <p className="text-xs text-[#64748B] dark:text-violet-200/75 mt-1">
                Rule-based browser check — does not guarantee hiring outcomes.
              </p>
            </div>
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#6D28D9] to-[#A78BFA] text-white flex flex-col items-center justify-center shrink-0 shadow-purple-cta">
              <span className="text-xl font-extrabold tabular-nums">{scorePct}%</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 mt-5 pt-5 border-t border-violet-100 dark:border-violet-800/60 text-center">
            <div className="rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] p-3">
              <p className="text-lg font-extrabold text-[#1E1B4B] dark:text-white tabular-nums">{strongHits.length}</p>
              <p className="text-[11px] text-[#64748B]">Action Verbs</p>
            </div>
            <div className="rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] p-3">
              <p className="text-lg font-extrabold text-[#1E1B4B] dark:text-white tabular-nums">{metricsCount}</p>
              <p className="text-[11px] text-[#64748B]">Numbers / Metrics</p>
            </div>
            <div className="rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] p-3">
              <p className="text-lg font-extrabold text-[#1E1B4B] dark:text-white tabular-nums">{longLines}</p>
              <p className="text-[11px] text-[#64748B]">Dense Lines</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 shadow-soft-purple space-y-2.5">
          {checks.map((check) => (
            <div
              key={check.label}
              className="flex items-start gap-3 p-3 rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100/80 dark:border-violet-800/50"
            >
              {check.ok ? (
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4.5 h-4.5 text-[#F97316] shrink-0 mt-0.5" />
              )}
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-[#1E1B4B] dark:text-white">
                  {check.label}
                </p>
                {!check.ok && (
                  <p className="text-xs text-[#64748B] dark:text-violet-200/80 mt-0.5">
                    {check.tip}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

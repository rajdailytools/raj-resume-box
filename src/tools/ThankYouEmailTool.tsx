import { useState } from 'react';
import { ExternalLink, Send } from 'lucide-react';
import {
  CopyActionButton,
  FormField,
  SelectInput,
  TextAreaInput,
  TextInput,
} from '../components/FormPrimitives';
import { downloadTextFile } from '../utils/exportUtils';

interface ThankYouForm {
  candidateName: string;
  interviewerName: string;
  jobTitle: string;
  companyName: string;
  format: 'video' | 'phone' | 'in-person' | 'panel';
  discussedTopic: string;
  keyStrength: string;
  followUpNote: string;
}

interface GeneratedEmail {
  label: string;
  subject: string;
  body: string;
}

const SAMPLE_THANK_YOU: ThankYouForm = {
  candidateName: 'Meera Joshi',
  interviewerName: 'Priya Nair',
  jobTitle: 'Product Analyst',
  companyName: 'Northstar Commerce',
  format: 'video',
  discussedTopic: 'how your team evaluates checkout conversion funnels and experiment velocity',
  keyStrength: 'my SQL modeling and self-serve retention analytics experience',
  followUpNote: 'As promised, here is the link to the sample cohort workbook we discussed: portfolio.example.com/cohorts',
};

function generateEmails(form: ThankYouForm): GeneratedEmail[] {
  const greetingName = form.interviewerName.trim() || 'Hiring Team';
  const formatPhrase =
    form.format === 'phone'
      ? 'speaking by phone'
      : form.format === 'in-person'
        ? 'meeting in person'
        : form.format === 'panel'
          ? 'speaking with you and the panel'
          : 'connecting on our video call';

  const topicClause = form.discussedTopic.trim()
    ? `I especially appreciated discussing ${form.discussedTopic.trim().replace(/\.$/, '')}.`
    : `Learning more about the team’s priorities gave me an even clearer view of the role.`;

  const strengthClause = form.keyStrength.trim()
    ? `Our conversation reinforced how directly ${form.keyStrength.trim().replace(/\.$/, '')} can support ${form.companyName.trim()}’s upcoming goals.`
    : `Our discussion confirmed my enthusiasm for contributing to ${form.companyName.trim()}’s upcoming goals.`;

  const extra = form.followUpNote.trim() ? `\n\n${form.followUpNote.trim()}` : '';

  return [
    {
      label: 'Warm & Professional',
      subject: `Thank you — ${form.jobTitle} interview`,
      body: `Hi ${greetingName},\n\nThank you for taking the time to meet with me today about the ${form.jobTitle} position at ${form.companyName}. I truly enjoyed ${formatPhrase} and learning how your team approaches its roadmap.\n\n${topicClause} ${strengthClause}${extra}\n\nPlease let me know if I can share any additional details as you move forward with the selection process. I look forward to staying in touch.\n\nBest regards,\n${form.candidateName}`,
    },
    {
      label: 'Concise & Direct',
      subject: `Thank you for your time — ${form.jobTitle} (${form.candidateName})`,
      body: `Dear ${greetingName},\n\nThank you for ${formatPhrase} regarding the ${form.jobTitle} role at ${form.companyName}. ${topicClause}\n\n${strengthClause}${extra}\n\nThank you again for your consideration, and I look forward to the next steps.\n\nSincerely,\n${form.candidateName}`,
    },
    {
      label: 'Executive / Senior Follow-Up',
      subject: `Following up on our ${form.jobTitle} conversation — ${form.companyName}`,
      body: `Dear ${greetingName},\n\nI appreciate your thoughtful perspective during our conversation about the ${form.jobTitle} role at ${form.companyName}. ${topicClause}\n\n${strengthClause} I remain excited about the opportunity to partner with your leadership team and drive measurable outcomes in the first 90 days.${extra}\n\nThank you again for your time and insight.\n\nWarm regards,\n${form.candidateName}`,
    },
  ];
}

export function ThankYouEmailTool() {
  const [form, setForm] = useState<ThankYouForm>(SAMPLE_THANK_YOU);
  const [emails, setEmails] = useState<GeneratedEmail[]>(() => generateEmails(SAMPLE_THANK_YOU));
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.candidateName.trim()) nextErrors.candidateName = 'Your name is required.';
    if (!form.jobTitle.trim()) nextErrors.jobTitle = 'Job title is required.';
    if (!form.companyName.trim()) nextErrors.companyName = 'Company name is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setEmails(generateEmails(form));
    setSelectedIdx(0);
  };

  const handleReset = () => {
    setForm({
      candidateName: '',
      interviewerName: '',
      jobTitle: '',
      companyName: '',
      format: 'video',
      discussedTopic: '',
      keyStrength: '',
      followUpNote: '',
    });
    setEmails([]);
    setErrors({});
  };

  const activeEmail = emails[selectedIdx];
  const updateActiveEmail = (patch: Partial<GeneratedEmail>) => {
    setEmails((prev) =>
      prev.map((item, idx) => (idx === selectedIdx ? { ...item, ...patch } : item))
    );
  };

  const mailtoHref = activeEmail
    ? `mailto:?subject=${encodeURIComponent(activeEmail.subject)}&body=${encodeURIComponent(
        activeEmail.body
      )}`
    : '#';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 space-y-4 no-print"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#172033] dark:text-[#F8FAFC]">
            Interview Context
          </h2>
          <button
            type="button"
            onClick={() => {
              setForm(SAMPLE_THANK_YOU);
              setEmails(generateEmails(SAMPLE_THANK_YOU));
              setSelectedIdx(0);
              setErrors({});
            }}
            className="text-xs font-semibold text-[#6D4AFF] dark:text-[#A78BFA] hover:underline"
          >
            Load sample
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="Your Name"
            htmlFor="ty-name"
            required
            error={errors.candidateName}
          >
            <TextInput
              id="ty-name"
              value={form.candidateName}
              onChange={(e) => setForm({ ...form, candidateName: e.target.value })}
            />
          </FormField>
          <FormField label="Interviewer Name" htmlFor="ty-int" hint="Optional">
            <TextInput
              id="ty-int"
              value={form.interviewerName}
              onChange={(e) => setForm({ ...form, interviewerName: e.target.value })}
              placeholder="e.g. Priya Nair"
            />
          </FormField>
          <FormField label="Job Title" htmlFor="ty-role" required error={errors.jobTitle}>
            <TextInput
              id="ty-role"
              value={form.jobTitle}
              onChange={(e) => setForm({ ...form, jobTitle: e.target.value })}
            />
          </FormField>
          <FormField
            label="Company Name"
            htmlFor="ty-company"
            required
            error={errors.companyName}
          >
            <TextInput
              id="ty-company"
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            />
          </FormField>
        </div>

        <FormField label="Interview Format" htmlFor="ty-fmt">
          <SelectInput
            id="ty-fmt"
            value={form.format}
            onChange={(e) =>
              setForm({ ...form, format: e.target.value as ThankYouForm['format'] })
            }
          >
            <option value="video">Video Interview</option>
            <option value="phone">Phone Screen</option>
            <option value="in-person">In-Person Interview</option>
            <option value="panel">Panel Interview</option>
          </SelectInput>
        </FormField>

        <FormField label="Specific Topic Discussed" htmlFor="ty-topic">
          <TextAreaInput
            id="ty-topic"
            rows={2}
            value={form.discussedTopic}
            onChange={(e) => setForm({ ...form, discussedTopic: e.target.value })}
            placeholder="e.g. your Q3 product launch milestones and testing strategy"
          />
        </FormField>

        <FormField label="Key Strength to Reinforce" htmlFor="ty-str">
          <TextInput
            id="ty-str"
            value={form.keyStrength}
            onChange={(e) => setForm({ ...form, keyStrength: e.target.value })}
            placeholder="e.g. my B2B analytics and stakeholder reporting background"
          />
        </FormField>

        <FormField label="Optional Follow-Up Link / Note" htmlFor="ty-note">
          <TextAreaInput
            id="ty-note"
            rows={2}
            value={form.followUpNote}
            onChange={(e) => setForm({ ...form, followUpNote: e.target.value })}
            placeholder="Optional portfolio sample or clarification"
          />
        </FormField>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95 transition-opacity"
          >
            <Send className="w-4 h-4" />
            <span>Generate Emails</span>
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
        {emails.length > 0 && activeEmail ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-[#151F33] border border-slate-200/80 dark:border-slate-800">
                {emails.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                      selectedIdx === idx
                        ? 'bg-white dark:bg-[#6D4AFF] text-[#172554] dark:text-white shadow-xs'
                        : 'text-[#64748B] dark:text-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <CopyActionButton text={activeEmail.subject} label="Copy Subject" />
                <CopyActionButton
                  text={`Subject: ${activeEmail.subject}\n\n${activeEmail.body}`}
                  label="Copy Full Email"
                />
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      'thank-you-email.txt',
                      `Subject: ${activeEmail.subject}\n\n${activeEmail.body}`
                    )
                  }
                  className="px-3 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151F33] text-[#172033] dark:text-[#F8FAFC] hover:border-[#6D4AFF]"
                >
                  Download TXT
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95"
                >
                  <span>Open Email App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
                <span className="text-xs font-semibold text-[#64748B] shrink-0">Subject:</span>
                <input
                  type="text"
                  aria-label="Email subject line"
                  value={activeEmail.subject}
                  onChange={(e) => updateActiveEmail({ subject: e.target.value })}
                  className="w-full bg-transparent text-sm font-semibold text-[#172033] dark:text-[#F8FAFC] focus:outline-none"
                />
              </div>
              <div className="p-6">
                <textarea
                  aria-label="Editable email body"
                  value={activeEmail.body}
                  onChange={(e) => updateActiveEmail({ body: e.target.value })}
                  rows={14}
                  className="w-full bg-transparent text-sm leading-relaxed text-[#172033] dark:text-slate-100 focus:outline-none resize-y font-sans"
                />
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-14 text-center text-sm text-[#64748B]">
            Enter your interview details and click &ldquo;Generate Emails&rdquo; to create ready-to-send follow-up drafts.
          </div>
        )}
      </div>
    </div>
  );
}

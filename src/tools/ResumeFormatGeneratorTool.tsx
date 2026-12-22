import { useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { DocumentActionBar, FormField, SelectInput, TextInput } from '../components/FormPrimitives';
import { downloadStructuredPdf, downloadTextFile } from '../utils/exportUtils';

type FormatKey = 'chronological' | 'hybrid' | 'functional' | 'academic';

const FORMAT_INFO: Record<
  FormatKey,
  { label: string; bestFor: string; sections: string[]; notes: Record<string, string> }
> = {
  chronological: {
    label: 'Reverse-Chronological',
    bestFor: 'Steady career growth in the same field and general corporate roles.',
    sections: ['Contact Header', 'Professional Summary', 'Work Experience', 'Education', 'Skills', 'Certifications', 'Projects'],
    notes: {
      'Contact Header': 'Full name, city/country, phone, email, LinkedIn/portfolio URL.',
      'Professional Summary': '2–3 lines highlighting role title, years of experience, and standout outcomes.',
      'Work Experience': 'Newest role first. Add 3–5 bullet points starting with action verbs and measurable results.',
      Education: 'Degree, institution, graduation year, and notable academic honors.',
      Skills: 'Grouped technical tools, domain skills, and languages.',
      Certifications: 'Active industry credentials with issuing body and year.',
      Projects: 'Optional key projects or portfolio highlights.',
    },
  },
  hybrid: {
    label: 'Hybrid (Combination)',
    bestFor: 'Career switchers, technical specialists, and mid-to-senior applicants.',
    sections: ['Contact Header', 'Professional Summary', 'Core Competencies', 'Selected Achievements', 'Work Experience', 'Education', 'Certifications'],
    notes: {
      'Contact Header': 'Name, target job title, email, phone, and portfolio/LinkedIn.',
      'Professional Summary': 'Short narrative bridging past expertise with the target role.',
      'Core Competencies': '8–12 tightly relevant skills grouped in 2–3 clear rows.',
      'Selected Achievements': '3 high-impact quantified highlights independent of employer chronology.',
      'Work Experience': 'Concise reverse-chronological work history.',
      Education: 'Degrees, bootcamps, or specialized coursework.',
      Certifications: 'Relevant licenses and professional training.',
    },
  },
  functional: {
    label: 'Functional (Skills-First)',
    bestFor: 'Returning professionals or applicants with non-linear employment histories.',
    sections: ['Contact Header', 'Career Objective', 'Skill Group Highlights', 'Projects & Portfolio', 'Employment Summary', 'Education'],
    notes: {
      'Contact Header': 'Clear contact line plus target role focus.',
      'Career Objective': 'Focused statement explaining transferable strengths and goal.',
      'Skill Group Highlights': 'Organize accomplishments under 2–3 skill themes (e.g., Operations, Analytics).',
      'Projects & Portfolio': 'Concrete proof of recent hands-on work or volunteer output.',
      'Employment Summary': 'Brief chronological list of titles, organizations, and years.',
      Education: 'Academic credentials and recent upskilling.',
    },
  },
  academic: {
    label: 'Academic / Research CV',
    bestFor: 'PhD candidates, faculty, postdoctoral researchers, and fellowship applicants.',
    sections: ['Academic Header & ORCID', 'Research Interests', 'Education & Thesis', 'Publications', 'Grants & Fellowships', 'Teaching Experience', 'Presentations', 'Academic References'],
    notes: {
      'Academic Header & ORCID': 'Full name, title, institution, email, ORCID / Google Scholar links.',
      'Research Interests': '3–5 concise areas of scholarly inquiry.',
      'Education & Thesis': 'Degrees, thesis/dissertation titles, and advisor names.',
      Publications: 'Peer-reviewed papers, preprints, and book chapters in reverse chronological order.',
      'Grants & Fellowships': 'Funding awards, role, amount, and period.',
      'Teaching Experience': 'Courses taught or assisted, institution, and term.',
      Presentations: 'Invited talks, posters, and conference proceedings.',
      'Academic References': 'Named faculty referees with permission and contact info.',
    },
  },
};

export function ResumeFormatGeneratorTool() {
  const [format, setFormat] = useState<FormatKey>('chronological');
  const [fullName, setFullName] = useState('Riya Sharma');
  const [targetRole, setTargetRole] = useState('Software Engineer');
  const [sections, setSections] = useState<string[]>(FORMAT_INFO.chronological.sections);

  const info = FORMAT_INFO[format];

  const handleFormatChange = (next: FormatKey) => {
    setFormat(next);
    setSections([...FORMAT_INFO[next].sections]);
  };

  const moveSection = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= sections.length) return;
    setSections((prev) => {
      const next = [...prev];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return next;
    });
  };

  const outlineText = [
    `${fullName || 'Your Name'} — ${targetRole || 'Target Role'}`,
    `Format: ${info.label}`,
    '',
    ...sections.map((sec, idx) => `${idx + 1}. ${sec.toUpperCase()}\n   Guide: ${info.notes[sec] || 'Add concise, relevant details for this section.'}`),
  ].join('\n');

  const handlePdf = () => {
    downloadStructuredPdf({
      title: `${fullName || 'Your Name'} — Resume Structure`,
      subtitle: `${targetRole} · ${info.label} Format`,
      accentHex: '#6D28D9',
      filename: `resume-format-${format}.pdf`,
      blocks: sections.map((sec, idx) => ({
        heading: `${idx + 1}. ${sec}`,
        body: info.notes[sec] || 'Add concise, relevant details for this section.',
      })),
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 space-y-4 shadow-soft-purple no-print">
        <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
          Select Format &amp; Order Sections
        </h2>

        <FormField label="Resume Format Type" htmlFor="fmt-type">
          <SelectInput
            id="fmt-type"
            value={format}
            onChange={(e) => handleFormatChange(e.target.value as FormatKey)}
          >
            <option value="chronological">Reverse-Chronological</option>
            <option value="hybrid">Hybrid (Combination)</option>
            <option value="functional">Functional (Skills-First)</option>
            <option value="academic">Academic / Research CV</option>
          </SelectInput>
        </FormField>

        <div className="rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 p-3.5 text-xs text-[#64748B] dark:text-violet-200/85">
          <strong className="text-[#1E1B4B] dark:text-white">Best for:</strong> {info.bestFor}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FormField label="Your Name" htmlFor="fmt-name">
            <TextInput id="fmt-name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </FormField>
          <FormField label="Target Role" htmlFor="fmt-role">
            <TextInput id="fmt-role" value={targetRole} onChange={(e) => setTargetRole(e.target.value)} />
          </FormField>
        </div>

        <div className="space-y-2 pt-2">
          <p className="text-xs font-bold text-[#1E1B4B] dark:text-white">
            Reorder Sections ({sections.length})
          </p>
          {sections.map((sec, idx) => (
            <div
              key={sec}
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60"
            >
              <span className="text-xs font-semibold text-[#1E1B4B] dark:text-violet-100 truncate">
                <span className="font-mono text-[#6D28D9] dark:text-[#A78BFA] mr-2">0{idx + 1}</span>
                {sec}
              </span>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => moveSection(idx, -1)}
                  disabled={idx === 0}
                  aria-label={`Move ${sec} up`}
                  className="p-1 rounded-md text-[#64748B] hover:text-[#6D28D9] disabled:opacity-30"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveSection(idx, 1)}
                  disabled={idx === sections.length - 1}
                  aria-label={`Move ${sec} down`}
                  className="p-1 rounded-md text-[#64748B] hover:text-[#6D28D9] disabled:opacity-30"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3 no-print">
          <span className="text-xs font-bold text-[#64748B] dark:text-violet-300/80">
            {info.label} Blueprint
          </span>
          <DocumentActionBar
            onCopyText={outlineText}
            onDownloadPdf={handlePdf}
            onDownloadTxt={() => downloadTextFile(`resume-format-${format}.txt`, outlineText)}
            onPrint={() => window.print()}
            onReset={() => handleFormatChange('chronological')}
          />
        </div>

        <div className="print-only-container rounded-2xl bg-white text-[#1E1B4B] border border-violet-200/80 shadow-xl p-6 sm:p-8 space-y-5">
          <div className="border-b-2 border-[#6D28D9] pb-4">
            <h3 className="text-2xl font-extrabold text-[#1E1B4B]">{fullName || 'Your Name'}</h3>
            <p className="text-sm font-semibold text-[#6D28D9] mt-0.5">
              {targetRole || 'Target Role'} &middot; {info.label} Structure
            </p>
          </div>
          {sections.map((sec, idx) => (
            <div key={sec} className="space-y-1 border-b border-dashed border-violet-100 pb-4 last:border-b-0 last:pb-0">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#6D28D9]">
                {idx + 1}. {sec}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {info.notes[sec] || 'Add concise, role-relevant content for this section.'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

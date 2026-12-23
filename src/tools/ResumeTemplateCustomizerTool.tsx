import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DocumentActionBar, FormField, SelectInput, TextAreaInput, TextInput } from '../components/FormPrimitives';
import { downloadStructuredPdf } from '../utils/exportUtils';
import { CountryFlag } from '../components/CountryFlag';
import {
  COUNTRY_RESUME_CONFIGS,
  getCountryResumeConfig,
} from '../features/resumeBuilder/countryConfigs';
import type { CountryCodeSlug } from '../features/resumeBuilder/types';

type LayoutId = 'executive' | 'classic' | 'modern-split' | 'minimal';
type Density = 'compact' | 'standard' | 'airy';

const ACCENTS = [
  { label: 'Royal Purple', hex: '#6D28D9' },
  { label: 'Deep Indigo', hex: '#1E1B4B' },
  { label: 'Premium Orange', hex: '#EA580C' },
  { label: 'Ocean Blue', hex: '#2563EB' },
  { label: 'Emerald', hex: '#059669' },
];

const INITIAL = {
  fullName: 'Aarav Mehta',
  title: 'Senior Product Analyst',
  contact: 'aarav.mehta@example.com · +91 98XXX XXXXX · Bengaluru, India · linkedin.com/in/aaravmehta',
  summary:
    'Product Analyst with 5+ years turning behavioral telemetry and SQL modeling into measurable onboarding and retention gains across B2B SaaS products.',
  experienceTitle: 'Senior Product Analyst — FinEdge Cloud (2022 – Present)',
  experienceBullets:
    'Redesigned self-serve funnel instrumentation in SQL and Amplitude, lifting trial-to-paid conversion by 19%.\nPartnered with Product and Design squads on 24+ A/B experiments reducing checkout drop-off by 14%.\nAutomated executive KPI digests cutting weekly reporting time from 6 hours to 30 minutes.',
  education: 'B.Tech in Computer Science — NIT Surathkal (2016 – 2020)',
  skills: 'SQL, Python, Amplitude, Tableau, A/B Testing, Cohort Analysis, Stakeholder Reporting, Jira',
};

export function ResumeTemplateCustomizerTool() {
  const [layout, setLayout] = useState<LayoutId>('modern-split');
  const [accent, setAccent] = useState('#6D28D9');
  const [density, setDensity] = useState<Density>('standard');
  const [fontStyle, setFontStyle] = useState<'sans' | 'serif'>('sans');
  const [paperSize, setPaperSize] = useState<'A4' | 'US Letter'>('A4');
  const [selectedCountry, setSelectedCountry] = useState<CountryCodeSlug>('india');
  const [data, setData] = useState(INITIAL);
  const activeCountry = getCountryResumeConfig(selectedCountry) || COUNTRY_RESUME_CONFIGS[0];

  const bullets = data.experienceBullets
    .split('\n')
    .map((line) => line.replace(/^[-•*]\s*/, '').trim())
    .filter(Boolean);

  const skillList = data.skills
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const padClass = density === 'compact' ? 'p-5 space-y-3' : density === 'airy' ? 'p-9 space-y-6' : 'p-7 space-y-4';
  const fontClass = fontStyle === 'serif' ? 'font-serif' : 'font-sans';

  const handleDownloadPdf = () => {
    downloadStructuredPdf({
      title: data.fullName || 'Your Name',
      subtitle: data.title,
      contactLine: data.contact,
      accentHex: accent,
      filename: `${(data.fullName || 'resume').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${layout}.pdf`,
      blocks: [
        ...(data.summary.trim() ? [{ heading: 'Summary', body: data.summary.trim() }] : []),
        ...(data.experienceTitle.trim() || bullets.length
          ? [{ heading: 'Experience', subheading: data.experienceTitle, bullets }]
          : []),
        ...(data.education.trim() ? [{ heading: 'Education', body: data.education.trim() }] : []),
        ...(skillList.length ? [{ heading: 'Skills', body: skillList.join(' · ') }] : []),
      ],
    });
  };

  return (
    <div className="space-y-6">
      {/* Template Picker Strip */}
      <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-4 sm:p-5 shadow-soft-purple no-print">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <p className="text-sm font-extrabold text-[#1E1B4B] dark:text-white">
            Choose a Layout Preset
          </p>
          <Link
            to="/tools/resume-builder"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline"
          >
            <span>Need more sections? Open full Resume Builder</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { id: 'executive' as LayoutId, label: 'Executive Band', desc: 'Bold header bar' },
            { id: 'classic' as LayoutId, label: 'Classic Editorial', desc: 'Centered ruled header' },
            { id: 'modern-split' as LayoutId, label: 'Modern Split', desc: 'Two-column sidebar' },
            { id: 'minimal' as LayoutId, label: 'Clean Minimalist', desc: 'Single-column ATS-safe' },
          ].map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setLayout(preset.id)}
              className={`text-left px-3.5 py-3 rounded-xl border transition-all ${
                layout === preset.id
                  ? 'border-[#6D28D9] bg-[#EDE9FE]/60 dark:bg-[#6D28D9]/25 text-[#1E1B4B] dark:text-white shadow-sm'
                  : 'border-violet-100 dark:border-violet-800/60 bg-[#F8F7FF] dark:bg-[#0F0D24] text-[#64748B] hover:border-[#A78BFA]'
              }`}
            >
              <span className="block text-xs font-extrabold text-[#1E1B4B] dark:text-white">
                {preset.label}
              </span>
              <span className="block text-[11px] text-[#64748B] dark:text-violet-300/75 mt-0.5">
                {preset.desc}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls */}
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 space-y-4 shadow-soft-purple no-print">
          <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
            Customize Design &amp; Sample Content
          </h2>

          <div className="rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 p-3 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="tpl-country" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E1B4B] dark:text-violet-100">
                <CountryFlag code={activeCountry.flagCode} className="w-4 h-3 rounded-[2px] shrink-0" />
                <span>Target Country</span>
              </label>
              <select
                id="tpl-country"
                value={selectedCountry}
                onChange={(e) => {
                  const next = e.target.value as CountryCodeSlug;
                  setSelectedCountry(next);
                  const cfg = getCountryResumeConfig(next);
                  if (cfg) setPaperSize(cfg.defaultPaper);
                }}
                className="rounded-lg border border-violet-200 dark:border-violet-700 bg-white dark:bg-[#191638] px-2.5 py-1 text-xs font-semibold text-[#1E1B4B] dark:text-white focus:border-[#6D28D9] focus:outline-none cursor-pointer"
              >
                {COUNTRY_RESUME_CONFIGS.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-[11px] text-[#64748B] dark:text-violet-300/80 leading-relaxed">
              {activeCountry.terminologyLabel} · {activeCountry.defaultPaper} · {activeCountry.defaultDateFormat}
            </p>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#1E1B4B] dark:text-slate-200 mb-2">
              Accent Color
            </span>
            <div className="flex flex-wrap gap-2">
              {ACCENTS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => setAccent(c.hex)}
                  aria-label={`Select ${c.label} accent`}
                  title={c.label}
                  style={{ backgroundColor: c.hex }}
                  className={`w-8 h-8 rounded-full transition-transform ${
                    accent === c.hex ? 'ring-2 ring-offset-2 ring-[#6D28D9] scale-110' : 'opacity-80 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <FormField label="Typography" htmlFor="tpl-font">
              <SelectInput
                id="tpl-font"
                value={fontStyle}
                onChange={(e) => setFontStyle(e.target.value as 'sans' | 'serif')}
              >
                <option value="sans">Modern Sans</option>
                <option value="serif">Classic Serif</option>
              </SelectInput>
            </FormField>
            <FormField label="Density" htmlFor="tpl-density">
              <SelectInput
                id="tpl-density"
                value={density}
                onChange={(e) => setDensity(e.target.value as Density)}
              >
                <option value="compact">Compact</option>
                <option value="standard">Balanced</option>
                <option value="airy">Airy</option>
              </SelectInput>
            </FormField>
            <FormField label="Paper" htmlFor="tpl-paper">
              <SelectInput
                id="tpl-paper"
                value={paperSize}
                onChange={(e) => setPaperSize(e.target.value as 'A4' | 'US Letter')}
              >
                <option value="A4">A4</option>
                <option value="US Letter">US Letter</option>
              </SelectInput>
            </FormField>
          </div>

          <FormField label="Full Name" htmlFor="tpl-name">
            <TextInput
              id="tpl-name"
              value={data.fullName}
              onChange={(e) => setData((p) => ({ ...p, fullName: e.target.value }))}
            />
          </FormField>
          <FormField label="Target Role Title" htmlFor="tpl-title">
            <TextInput
              id="tpl-title"
              value={data.title}
              onChange={(e) => setData((p) => ({ ...p, title: e.target.value }))}
            />
          </FormField>
          <FormField label="Contact Line" htmlFor="tpl-contact">
            <TextInput
              id="tpl-contact"
              value={data.contact}
              onChange={(e) => setData((p) => ({ ...p, contact: e.target.value }))}
            />
          </FormField>
          <FormField label="Summary" htmlFor="tpl-summary">
            <TextAreaInput
              id="tpl-summary"
              rows={3}
              value={data.summary}
              onChange={(e) => setData((p) => ({ ...p, summary: e.target.value }))}
            />
          </FormField>
          <FormField label="Recent Role Heading" htmlFor="tpl-exp-title">
            <TextInput
              id="tpl-exp-title"
              value={data.experienceTitle}
              onChange={(e) => setData((p) => ({ ...p, experienceTitle: e.target.value }))}
            />
          </FormField>
          <FormField label="Experience Bullets (one per line)" htmlFor="tpl-exp-bullets">
            <TextAreaInput
              id="tpl-exp-bullets"
              rows={4}
              value={data.experienceBullets}
              onChange={(e) => setData((p) => ({ ...p, experienceBullets: e.target.value }))}
            />
          </FormField>
          <FormField label="Education" htmlFor="tpl-edu">
            <TextInput
              id="tpl-edu"
              value={data.education}
              onChange={(e) => setData((p) => ({ ...p, education: e.target.value }))}
            />
          </FormField>
          <FormField label="Skills (comma-separated)" htmlFor="tpl-skills">
            <TextInput
              id="tpl-skills"
              value={data.skills}
              onChange={(e) => setData((p) => ({ ...p, skills: e.target.value }))}
            />
          </FormField>
        </div>

        {/* Live Preview */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 px-4 py-3 no-print">
            <span className="text-xs font-bold text-[#64748B] dark:text-violet-300/80">
              Preview Mode: {paperSize} &middot; {layout.replace('-', ' ')}
            </span>
            <DocumentActionBar
              onDownloadPdf={handleDownloadPdf}
              onPrint={() => window.print()}
              onReset={() => setData(INITIAL)}
            />
          </div>

          <div
            className={`print-only-container rounded-2xl bg-white text-[#1E1B4B] border border-violet-200/80 shadow-xl overflow-hidden ${fontClass} ${
              paperSize === 'A4' ? 'max-w-[740px]' : 'max-w-[760px]'
            } mx-auto`}
          >
            {layout === 'executive' && (
              <div>
                <div style={{ backgroundColor: accent }} className="px-7 py-6 text-white">
                  <h3 className="text-2xl font-extrabold tracking-tight">{data.fullName || 'Your Name'}</h3>
                  <p className="text-sm font-semibold text-white/90 mt-0.5">{data.title}</p>
                  <p className="text-[11px] text-white/80 mt-2">{data.contact}</p>
                </div>
                <div className={padClass}>
                  <section>
                    <h4 style={{ color: accent }} className="text-xs font-extrabold uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
                      Professional Summary
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-700">{data.summary}</p>
                  </section>
                  <section>
                    <h4 style={{ color: accent }} className="text-xs font-extrabold uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
                      Experience
                    </h4>
                    <p className="text-xs font-bold text-[#1E1B4B]">{data.experienceTitle}</p>
                    <ul className="mt-1.5 list-disc pl-4 space-y-1 text-xs text-slate-700">
                      {bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </section>
                  <section>
                    <h4 style={{ color: accent }} className="text-xs font-extrabold uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
                      Education
                    </h4>
                    <p className="text-xs text-slate-700">{data.education}</p>
                  </section>
                  <section>
                    <h4 style={{ color: accent }} className="text-xs font-extrabold uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
                      Skills
                    </h4>
                    <p className="text-xs text-slate-700">{skillList.join(' · ')}</p>
                  </section>
                </div>
              </div>
            )}

            {layout === 'classic' && (
              <div className={padClass}>
                <div className="text-center pb-4 border-b-2" style={{ borderColor: accent }}>
                  <h3 className="text-2xl font-extrabold" style={{ color: accent }}>
                    {data.fullName || 'Your Name'}
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 mt-0.5">{data.title}</p>
                  <p className="text-[11px] text-slate-500 mt-1.5">{data.contact}</p>
                </div>
                <section>
                  <h4 style={{ color: accent }} className="text-xs font-bold uppercase tracking-widest mb-1.5">
                    Summary
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-700">{data.summary}</p>
                </section>
                <section>
                  <h4 style={{ color: accent }} className="text-xs font-bold uppercase tracking-widest mb-1.5">
                    Experience
                  </h4>
                  <p className="text-xs font-bold text-[#1E1B4B]">{data.experienceTitle}</p>
                  <ul className="mt-1.5 list-disc pl-4 space-y-1 text-xs text-slate-700">
                    {bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h4 style={{ color: accent }} className="text-xs font-bold uppercase tracking-widest mb-1.5">
                    Education
                  </h4>
                  <p className="text-xs text-slate-700">{data.education}</p>
                </section>
                <section>
                  <h4 style={{ color: accent }} className="text-xs font-bold uppercase tracking-widest mb-1.5">
                    Core Skills
                  </h4>
                  <p className="text-xs text-slate-700">{skillList.join(' • ')}</p>
                </section>
              </div>
            )}

            {layout === 'modern-split' && (
              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-4 p-6 text-white space-y-5" style={{ backgroundColor: accent }}>
                  <div>
                    <h3 className="text-xl font-extrabold leading-tight">{data.fullName || 'Your Name'}</h3>
                    <p className="text-xs font-semibold text-white/85 mt-1">{data.title}</p>
                  </div>
                  <div>
                    <h4 className="text-[10.5px] font-bold uppercase tracking-wider text-white/75 mb-1.5">
                      Contact
                    </h4>
                    <p className="text-[11px] leading-relaxed text-white/90 break-words">
                      {data.contact.replace(/ · /g, '\n')}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[10.5px] font-bold uppercase tracking-wider text-white/75 mb-2">
                      Skills
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {skillList.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded bg-white/15 text-[10.5px] font-medium text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className={`sm:col-span-8 ${padClass}`}>
                  <section>
                    <h4 style={{ color: accent }} className="text-xs font-extrabold uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
                      Profile Summary
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-700">{data.summary}</p>
                  </section>
                  <section>
                    <h4 style={{ color: accent }} className="text-xs font-extrabold uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
                      Experience
                    </h4>
                    <p className="text-xs font-bold text-[#1E1B4B]">{data.experienceTitle}</p>
                    <ul className="mt-1.5 list-disc pl-4 space-y-1 text-xs text-slate-700">
                      {bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </section>
                  <section>
                    <h4 style={{ color: accent }} className="text-xs font-extrabold uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
                      Education
                    </h4>
                    <p className="text-xs text-slate-700">{data.education}</p>
                  </section>
                </div>
              </div>
            )}

            {layout === 'minimal' && (
              <div className={padClass}>
                <div>
                  <h3 className="text-2xl font-bold text-[#1E1B4B]">{data.fullName || 'Your Name'}</h3>
                  <p className="text-sm font-medium mt-0.5" style={{ color: accent }}>
                    {data.title}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">{data.contact}</p>
                </div>
                <hr className="border-slate-200" />
                <section>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 mb-1.5">
                    Summary
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-700">{data.summary}</p>
                </section>
                <section>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 mb-1.5">
                    Experience
                  </h4>
                  <p className="text-xs font-bold text-[#1E1B4B]">{data.experienceTitle}</p>
                  <ul className="mt-1.5 list-disc pl-4 space-y-1 text-xs text-slate-700">
                    {bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 mb-1.5">
                    Education
                  </h4>
                  <p className="text-xs text-slate-700">{data.education}</p>
                </section>
                <section>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 mb-1.5">
                    Skills
                  </h4>
                  <p className="text-xs text-slate-700">{skillList.join(', ')}</p>
                </section>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

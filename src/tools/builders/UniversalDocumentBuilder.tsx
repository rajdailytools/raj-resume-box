import { useMemo, useRef, useState } from 'react';
import {
  Download,
  Eye,
  FileJson,
  PenLine,
  Plus,
  Printer,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  CopyActionButton,
  FormField,
  TextAreaInput,
  TextInput,
} from '../../components/FormPrimitives';
import { downloadStructuredPdf, downloadTextFile } from '../../utils/exportUtils';
import { CountryFlag } from '../../components/CountryFlag';
import {
  COUNTRY_RESUME_CONFIGS,
  getCountryResumeConfig,
} from '../../features/resumeBuilder/countryConfigs';
import type { CountryCodeSlug } from '../../features/resumeBuilder/types';
import { BUILDER_PRESETS } from './resumePresets';
import {
  buildPdfBlocks,
  buildPlainTextDocument,
  ResumePreviewSheet,
} from './ResumePreviewSheet';
import type {
  BuilderMode,
  BuilderSectionVisibility,
  ResumeDocumentData,
  ResumeTemplateId,
} from './resumeTypes';

interface UniversalDocumentBuilderProps {
  mode: BuilderMode;
}

const TEMPLATES: Array<{ id: ResumeTemplateId; label: string }> = [
  { id: 'executive', label: 'Executive Navy' },
  { id: 'classic', label: 'Classic Editorial' },
  { id: 'modern', label: 'Modern Two-Column' },
  { id: 'ats', label: 'ATS Minimalist' },
];

const ACCENT_OPTIONS = [
  { hex: '#172554', label: 'Primary Navy' },
  { hex: '#6D4AFF', label: 'Royal Purple' },
  { hex: '#1E293B', label: 'Executive Slate' },
  { hex: '#0F5132', label: 'Forest Slate' },
];

type EditorTab =
  | 'personal'
  | 'experience'
  | 'education'
  | 'projects'
  | 'skills'
  | 'extras';

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function UniversalDocumentBuilder({ mode }: UniversalDocumentBuilderProps) {
  const config = BUILDER_PRESETS[mode];
  const [data, setData] = useState<ResumeDocumentData>(() => {
    try {
      const saved = localStorage.getItem(config.storageKey);
      if (saved) {
        return JSON.parse(saved) as ResumeDocumentData;
      }
    } catch {
      // Fall back to sample data
    }
    return config.sampleData;
  });

  const [template, setTemplate] = useState<ResumeTemplateId>(config.defaultTemplate);
  const [accentColor, setAccentColor] = useState<string>('#172554');
  const [fontSize, setFontSize] = useState<'compact' | 'standard' | 'relaxed'>('standard');
  const [visibility, setVisibility] = useState<BuilderSectionVisibility>(config.defaultVisibility);
  const [activeTab, setActiveTab] = useState<EditorTab>('personal');
  const [selectedCountry, setSelectedCountry] = useState<CountryCodeSlug>('india');
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit');
  const [validationError, setValidationError] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const activeCountry = getCountryResumeConfig(selectedCountry) || COUNTRY_RESUME_CONFIGS[0];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateData = (updater: (prev: ResumeDocumentData) => ResumeDocumentData) => {
    setData((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(config.storageKey, JSON.stringify(next));
      } catch {
        // Ignore quota errors
      }
      return next;
    });
    if (validationError) setValidationError('');
  };

  const plainText = useMemo(
    () => buildPlainTextDocument(data, config, visibility),
    [data, config, visibility]
  );

  const validateRequired = (): boolean => {
    if (!data.personal.fullName.trim()) {
      setValidationError('Please enter your Full Name in the Personal Details tab before exporting.');
      setActiveTab('personal');
      return false;
    }
    if (!data.personal.email.trim()) {
      setValidationError('Please enter a valid Email Address in the Personal Details tab before exporting.');
      setActiveTab('personal');
      return false;
    }
    setValidationError('');
    return true;
  };

  const handleDownloadPdf = () => {
    if (!validateRequired()) return;
    const contactLine = [
      data.personal.email,
      data.personal.phone,
      data.personal.location,
      data.personal.linkedin,
      data.personal.website,
      data.personal.extraField,
    ]
      .filter(Boolean)
      .join('  |  ');

    const safeName = data.personal.fullName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');

    downloadStructuredPdf({
      title: data.personal.fullName,
      subtitle: data.personal.headline,
      contactLine,
      accentHex: accentColor,
      blocks: buildPdfBlocks(data, config, visibility),
      filename: `${safeName || 'rajresumebox'}-${mode}.pdf`,
    });
    setStatusMessage('PDF downloaded to your device.');
    setTimeout(() => setStatusMessage(''), 2500);
  };

  const handlePrint = () => {
    if (!validateRequired()) return;
    window.print();
  };

  const handleExportJson = () => {
    const safeName = data.personal.fullName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    downloadTextFile(
      `${safeName || 'rajresumebox'}-${mode}-backup.json`,
      JSON.stringify(data, null, 2),
      'application/json'
    );
    setStatusMessage('Local JSON backup saved.');
    setTimeout(() => setStatusMessage(''), 2500);
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setValidationError('Backup file is too large (max 2 MB).');
      return;
    }
    try {
      const raw = await file.text();
      const parsed = JSON.parse(raw) as ResumeDocumentData;
      if (!parsed || typeof parsed !== 'object' || !parsed.personal) {
        throw new Error('Invalid format');
      }
      updateData(() => parsed);
      setStatusMessage('Backup restored locally.');
      setTimeout(() => setStatusMessage(''), 2500);
    } catch {
      setValidationError('Could not load backup file. Please choose a valid RajResumeBox JSON file.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleLoadSample = () => {
    updateData(() => config.sampleData);
    setVisibility(config.defaultVisibility);
    setStatusMessage('Loaded tailored sample data.');
    setTimeout(() => setStatusMessage(''), 2200);
  };

  const handleReset = () => {
    updateData(() => config.emptyData);
    setStatusMessage('Cleared all fields.');
    setTimeout(() => setStatusMessage(''), 2200);
  };

  const editorTabs: Array<{ id: EditorTab; label: string }> = [
    { id: 'personal', label: 'Personal & Summary' },
    { id: 'experience', label: mode === 'academic' ? 'Appointments' : 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'projects', label: mode === 'academic' ? 'Publications & Projects' : 'Projects' },
    { id: 'skills', label: 'Skills & Certs' },
    { id: 'extras', label: 'More & Sections' },
  ];

  const sectionToggleLabels: Array<{ key: keyof BuilderSectionVisibility; label: string }> = [
    { key: 'summary', label: config.summaryLabel },
    { key: 'experience', label: config.experienceLabel },
    { key: 'education', label: 'Education' },
    { key: 'publications', label: 'Publications' },
    { key: 'projects', label: 'Projects' },
    { key: 'skills', label: 'Core Skills' },
    { key: 'certifications', label: 'Certifications' },
    { key: 'activities', label: config.activitiesLabel },
    { key: 'languages', label: 'Languages' },
    { key: 'references', label: 'References' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Customization & Action Toolbar */}
      <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-4 no-print">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0B1220]">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTemplate(t.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    template === t.id
                      ? 'bg-white dark:bg-[#151F33] text-[#172554] dark:text-[#A78BFA] shadow-xs'
                      : 'text-[#64748B] hover:text-[#172033] dark:hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5" aria-label="Accent color">
              {ACCENT_OPTIONS.map((opt) => (
                <button
                  key={opt.hex}
                  type="button"
                  onClick={() => setAccentColor(opt.hex)}
                  aria-label={`Set accent color to ${opt.label}`}
                  title={opt.label}
                  className={`w-6 h-6 rounded-full border-2 transition-transform ${
                    accentColor === opt.hex
                      ? 'scale-110 border-[#E5B84B]'
                      : 'border-white dark:border-slate-800'
                  }`}
                  style={{ backgroundColor: opt.hex }}
                />
              ))}
            </div>

            <select
              aria-label="Preview font size"
              value={fontSize}
              onChange={(e) => setFontSize(e.target.value as 'compact' | 'standard' | 'relaxed')}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1220] px-2.5 py-1.5 text-xs font-medium text-[#172033] dark:text-slate-200"
            >
              <option value="compact">Compact Text</option>
              <option value="standard">Standard Text</option>
              <option value="relaxed">Relaxed Text</option>
            </select>

            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1220] px-2.5 py-1.5">
              <CountryFlag code={activeCountry.flagCode} className="w-4 h-3 rounded-[2px] shrink-0" />
              <select
                aria-label="Target country conventions"
                value={selectedCountry}
                onChange={(e) => {
                  const next = e.target.value as CountryCodeSlug;
                  setSelectedCountry(next);
                  const cfg = getCountryResumeConfig(next);
                  if (cfg) {
                    setStatusMessage(`Loaded ${cfg.name} guidance (${cfg.defaultPaper} · ${cfg.defaultDateFormat}).`);
                    setTimeout(() => setStatusMessage(''), 2600);
                  }
                }}
                className="bg-transparent text-xs font-semibold text-[#172033] dark:text-slate-200 focus:outline-none cursor-pointer"
              >
                {COUNTRY_RESUME_CONFIGS.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.shortName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-[#172033] dark:text-slate-200 hover:border-[#6D4AFF] transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#6D4AFF] dark:text-[#A78BFA]" />
              <span>Sample</span>
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-[#172033] dark:text-slate-200 hover:border-[#6D4AFF] transition-colors whitespace-nowrap"
              title="Save local JSON backup"
            >
              <FileJson className="w-3.5 h-3.5" />
              <span>Backup</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-[#172033] dark:text-slate-200 hover:border-[#6D4AFF] transition-colors whitespace-nowrap"
              title="Restore local JSON backup"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Restore</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportJson}
              className="hidden"
            />
            <CopyActionButton text={plainText} label="Copy Text" />
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-[#172033] dark:text-[#F8FAFC] hover:border-[#6D4AFF] transition-colors whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {(validationError || statusMessage) && (
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
            {validationError ? (
              <p role="alert" className="font-semibold text-rose-600 dark:text-rose-400">
                {validationError}
              </p>
            ) : (
              <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                {statusMessage}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Mobile Edit / Preview Switcher */}
      <div className="flex lg:hidden items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-[#151F33] no-print">
        <button
          type="button"
          onClick={() => setMobileView('edit')}
          className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
            mobileView === 'edit'
              ? 'bg-white dark:bg-[#6D4AFF] text-[#172554] dark:text-white shadow-xs'
              : 'text-[#64748B] dark:text-slate-300'
          }`}
        >
          <PenLine className="w-3.5 h-3.5" />
          <span>Edit Content</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileView('preview')}
          className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
            mobileView === 'preview'
              ? 'bg-white dark:bg-[#6D4AFF] text-[#172554] dark:text-white shadow-xs'
              : 'text-[#64748B] dark:text-slate-300'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Live Preview</span>
        </button>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Editor Panel */}
        <div
          className={`lg:col-span-5 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 overflow-hidden no-print ${
            mobileView === 'preview' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="p-2 border-b border-slate-200 dark:border-slate-800 flex flex-wrap gap-1 bg-slate-50 dark:bg-[#0E1729]">
            {editorTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#172554] dark:bg-[#6D4AFF] text-white'
                    : 'text-[#64748B] dark:text-slate-300 hover:bg-white dark:hover:bg-[#151F33]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-5 space-y-5 max-h-[820px] overflow-y-auto">
            {activeTab === 'personal' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Full Name" htmlFor="rb-name" required>
                    <TextInput
                      id="rb-name"
                      value={data.personal.fullName}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          personal: { ...p.personal, fullName: e.target.value },
                        }))
                      }
                      placeholder="e.g. Aarav Mehta"
                    />
                  </FormField>
                  <FormField label="Professional Headline / Role" htmlFor="rb-headline">
                    <TextInput
                      id="rb-headline"
                      value={data.personal.headline}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          personal: { ...p.personal, headline: e.target.value },
                        }))
                      }
                      placeholder="e.g. Software Engineer"
                    />
                  </FormField>
                  <FormField label="Email Address" htmlFor="rb-email" required>
                    <TextInput
                      id="rb-email"
                      type="email"
                      value={data.personal.email}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          personal: { ...p.personal, email: e.target.value },
                        }))
                      }
                      placeholder="name@example.com"
                    />
                  </FormField>
                  <FormField label="Phone Number" htmlFor="rb-phone">
                    <TextInput
                      id="rb-phone"
                      value={data.personal.phone}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          personal: { ...p.personal, phone: e.target.value },
                        }))
                      }
                      placeholder="+91 98765 43210"
                    />
                  </FormField>
                  <FormField label="Location" htmlFor="rb-location">
                    <TextInput
                      id="rb-location"
                      value={data.personal.location}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          personal: { ...p.personal, location: e.target.value },
                        }))
                      }
                      placeholder="City, Country"
                    />
                  </FormField>
                  <FormField label="LinkedIn Profile" htmlFor="rb-linkedin">
                    <TextInput
                      id="rb-linkedin"
                      value={data.personal.linkedin}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          personal: { ...p.personal, linkedin: e.target.value },
                        }))
                      }
                      placeholder="linkedin.com/in/username"
                    />
                  </FormField>
                  <FormField label="Website / Scholar URL" htmlFor="rb-website">
                    <TextInput
                      id="rb-website"
                      value={data.personal.website}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          personal: { ...p.personal, website: e.target.value },
                        }))
                      }
                      placeholder="yourportfolio.com"
                    />
                  </FormField>
                  <FormField label={config.extraPersonalLabel} htmlFor="rb-extra">
                    <TextInput
                      id="rb-extra"
                      value={data.personal.extraField}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          personal: { ...p.personal, extraField: e.target.value },
                        }))
                      }
                      placeholder={config.extraPersonalPlaceholder}
                    />
                  </FormField>
                </div>

                <FormField label={config.summaryLabel} htmlFor="rb-summary">
                  <TextAreaInput
                    id="rb-summary"
                    rows={4}
                    value={data.summary}
                    onChange={(e) => updateData((p) => ({ ...p, summary: e.target.value }))}
                    placeholder={config.summaryPlaceholder}
                  />
                </FormField>
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                    {config.experienceLabel}
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateData((p) => ({
                        ...p,
                        experiences: [
                          ...p.experiences,
                          {
                            id: makeId('exp'),
                            role: '',
                            organization: '',
                            location: '',
                            period: '',
                            highlights: '',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#6D4AFF]/10 dark:bg-[#6D4AFF]/25 text-[#6D4AFF] dark:text-[#A78BFA] hover:bg-[#6D4AFF]/20 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Entry</span>
                  </button>
                </div>

                {data.experiences.length === 0 ? (
                  <p className="text-xs text-[#64748B] py-6 text-center border border-dashed border-slate-300 dark:border-slate-700 rounded-lg">
                    No entries added yet. Click &ldquo;Add Entry&rdquo; to add experience, internships,
                    or academic appointments.
                  </p>
                ) : (
                  data.experiences.map((exp, idx) => (
                    <div
                      key={exp.id}
                      className="p-4 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#64748B] tabular-nums">
                          Entry #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateData((p) => ({
                              ...p,
                              experiences: p.experiences.filter((item) => item.id !== exp.id),
                            }))
                          }
                          aria-label="Remove entry"
                          className="text-xs text-rose-600 dark:text-rose-400 hover:underline inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <TextInput
                          value={exp.role}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              experiences: p.experiences.map((item) =>
                                item.id === exp.id ? { ...item, role: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Job Title / Role"
                        />
                        <TextInput
                          value={exp.organization}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              experiences: p.experiences.map((item) =>
                                item.id === exp.id
                                  ? { ...item, organization: e.target.value }
                                  : item
                              ),
                            }))
                          }
                          placeholder="Company / Institution"
                        />
                        <TextInput
                          value={exp.location}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              experiences: p.experiences.map((item) =>
                                item.id === exp.id ? { ...item, location: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Location or Remote"
                        />
                        <TextInput
                          value={exp.period}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              experiences: p.experiences.map((item) =>
                                item.id === exp.id ? { ...item, period: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="e.g. Jan 2023 – Present"
                        />
                      </div>
                      <TextAreaInput
                        rows={4}
                        value={exp.highlights}
                        onChange={(e) =>
                          updateData((p) => ({
                            ...p,
                            experiences: p.experiences.map((item) =>
                              item.id === exp.id ? { ...item, highlights: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="Write each achievement bullet on a new line..."
                      />
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'education' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                    Education History
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateData((p) => ({
                        ...p,
                        education: [
                          ...p.education,
                          {
                            id: makeId('edu'),
                            degree: '',
                            institution: '',
                            location: '',
                            period: '',
                            score: '',
                            details: '',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#6D4AFF]/10 dark:bg-[#6D4AFF]/25 text-[#6D4AFF] dark:text-[#A78BFA] hover:bg-[#6D4AFF]/20 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Degree</span>
                  </button>
                </div>

                {data.education.map((edu, idx) => (
                  <div
                    key={edu.id}
                    className="p-4 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#64748B] tabular-nums">
                        Education #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateData((p) => ({
                            ...p,
                            education: p.education.filter((item) => item.id !== edu.id),
                          }))
                        }
                        className="text-xs text-rose-600 dark:text-rose-400 hover:underline inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                    <TextInput
                      value={edu.degree}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          education: p.education.map((item) =>
                            item.id === edu.id ? { ...item, degree: e.target.value } : item
                          ),
                        }))
                      }
                      placeholder="Degree / Qualification"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <TextInput
                        value={edu.institution}
                        onChange={(e) =>
                          updateData((p) => ({
                            ...p,
                            education: p.education.map((item) =>
                              item.id === edu.id ? { ...item, institution: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="University / Institution"
                      />
                      <TextInput
                        value={edu.location}
                        onChange={(e) =>
                          updateData((p) => ({
                            ...p,
                            education: p.education.map((item) =>
                              item.id === edu.id ? { ...item, location: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="City, Country"
                      />
                      <TextInput
                        value={edu.period}
                        onChange={(e) =>
                          updateData((p) => ({
                            ...p,
                            education: p.education.map((item) =>
                              item.id === edu.id ? { ...item, period: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="e.g. 2022 – 2026"
                      />
                      <TextInput
                        value={edu.score}
                        onChange={(e) =>
                          updateData((p) => ({
                            ...p,
                            education: p.education.map((item) =>
                              item.id === edu.id ? { ...item, score: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="GPA / Percentage / Honors"
                      />
                    </div>
                    <TextAreaInput
                      rows={2}
                      value={edu.details}
                      onChange={(e) =>
                        updateData((p) => ({
                          ...p,
                          education: p.education.map((item) =>
                            item.id === edu.id ? { ...item, details: e.target.value } : item
                          ),
                        }))
                      }
                      placeholder={config.educationDetailsLabel}
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-6">
                {mode === 'academic' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                        Publications &amp; Conference Papers
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          updateData((p) => ({
                            ...p,
                            publications: [
                              ...p.publications,
                              {
                                id: makeId('pub'),
                                citation: '',
                                venue: '',
                                year: '',
                                status: 'Peer-Reviewed',
                              },
                            ],
                          }))
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#6D4AFF]/10 dark:bg-[#6D4AFF]/25 text-[#6D4AFF] dark:text-[#A78BFA]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Paper</span>
                      </button>
                    </div>
                    {data.publications.map((pub) => (
                      <div
                        key={pub.id}
                        className="p-4 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 space-y-2.5"
                      >
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              updateData((p) => ({
                                ...p,
                                publications: p.publications.filter((item) => item.id !== pub.id),
                              }))
                            }
                            className="text-xs text-rose-600 dark:text-rose-400 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                        <TextAreaInput
                          rows={2}
                          value={pub.citation}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              publications: p.publications.map((item) =>
                                item.id === pub.id ? { ...item, citation: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Authors & paper title"
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <TextInput
                            value={pub.venue}
                            onChange={(e) =>
                              updateData((p) => ({
                                ...p,
                                publications: p.publications.map((item) =>
                                  item.id === pub.id ? { ...item, venue: e.target.value } : item
                                ),
                              }))
                            }
                            placeholder="Journal / Conference"
                          />
                          <TextInput
                            value={pub.year}
                            onChange={(e) =>
                              updateData((p) => ({
                                ...p,
                                publications: p.publications.map((item) =>
                                  item.id === pub.id ? { ...item, year: e.target.value } : item
                                ),
                              }))
                            }
                            placeholder="Year"
                          />
                          <TextInput
                            value={pub.status}
                            onChange={(e) =>
                              updateData((p) => ({
                                ...p,
                                publications: p.publications.map((item) =>
                                  item.id === pub.id ? { ...item, status: e.target.value } : item
                                ),
                              }))
                            }
                            placeholder="Peer-Reviewed / Under Review"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                      Projects &amp; Initiatives
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateData((p) => ({
                          ...p,
                          projects: [
                            ...p.projects,
                            {
                              id: makeId('proj'),
                              name: '',
                              techOrRole: '',
                              period: '',
                              link: '',
                              description: '',
                            },
                          ],
                        }))
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#6D4AFF]/10 dark:bg-[#6D4AFF]/25 text-[#6D4AFF] dark:text-[#A78BFA]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Project</span>
                    </button>
                  </div>

                  {data.projects.map((proj) => (
                    <div
                      key={proj.id}
                      className="p-4 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 space-y-2.5"
                    >
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            updateData((p) => ({
                              ...p,
                              projects: p.projects.filter((item) => item.id !== proj.id),
                            }))
                          }
                          className="text-xs text-rose-600 dark:text-rose-400 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <TextInput
                          value={proj.name}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              projects: p.projects.map((item) =>
                                item.id === proj.id ? { ...item, name: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Project Title"
                        />
                        <TextInput
                          value={proj.techOrRole}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              projects: p.projects.map((item) =>
                                item.id === proj.id
                                  ? { ...item, techOrRole: e.target.value }
                                  : item
                              ),
                            }))
                          }
                          placeholder="Tech Stack or Role"
                        />
                        <TextInput
                          value={proj.period}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              projects: p.projects.map((item) =>
                                item.id === proj.id ? { ...item, period: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Timeline / Year"
                        />
                        <TextInput
                          value={proj.link}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              projects: p.projects.map((item) =>
                                item.id === proj.id ? { ...item, link: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Project Link (Optional)"
                        />
                      </div>
                      <TextAreaInput
                        rows={3}
                        value={proj.description}
                        onChange={(e) =>
                          updateData((p) => ({
                            ...p,
                            projects: p.projects.map((item) =>
                              item.id === proj.id ? { ...item, description: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="Describe what you built and the measurable outcome..."
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="space-y-5">
                <FormField
                  label="Skills (Comma-Separated)"
                  htmlFor="rb-skills"
                  hint="Displayed cleanly with separators"
                >
                  <TextAreaInput
                    id="rb-skills"
                    rows={4}
                    value={data.skills}
                    onChange={(e) => updateData((p) => ({ ...p, skills: e.target.value }))}
                    placeholder="e.g. TypeScript, React, SQL, Project Management, Data Analysis"
                  />
                </FormField>

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                      Certifications &amp; Licenses
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateData((p) => ({
                          ...p,
                          certifications: [
                            ...p.certifications,
                            { id: makeId('cert'), name: '', issuer: '', date: '' },
                          ],
                        }))
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#6D4AFF]/10 dark:bg-[#6D4AFF]/25 text-[#6D4AFF] dark:text-[#A78BFA]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Certification</span>
                    </button>
                  </div>

                  {data.certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="p-3.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 space-y-2.5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <TextInput
                          value={cert.name}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              certifications: p.certifications.map((item) =>
                                item.id === cert.id ? { ...item, name: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Certification Name"
                        />
                        <TextInput
                          value={cert.issuer}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              certifications: p.certifications.map((item) =>
                                item.id === cert.id ? { ...item, issuer: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Issuing Organization"
                        />
                        <div className="flex gap-2">
                          <TextInput
                            value={cert.date}
                            onChange={(e) =>
                              updateData((p) => ({
                                ...p,
                                certifications: p.certifications.map((item) =>
                                  item.id === cert.id ? { ...item, date: e.target.value } : item
                                ),
                              }))
                            }
                            placeholder="Year"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateData((p) => ({
                                ...p,
                                certifications: p.certifications.filter((item) => item.id !== cert.id),
                              }))
                            }
                            aria-label="Remove certification"
                            className="p-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'extras' && (
              <div className="space-y-6">
                <FormField label={config.activitiesLabel} htmlFor="rb-activities">
                  <TextAreaInput
                    id="rb-activities"
                    rows={3}
                    value={data.activities}
                    onChange={(e) => updateData((p) => ({ ...p, activities: e.target.value }))}
                    placeholder={config.activitiesPlaceholder}
                  />
                </FormField>

                {/* Languages */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                      Languages
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateData((p) => ({
                          ...p,
                          languages: [
                            ...p.languages,
                            { id: makeId('lang'), language: '', proficiency: '' },
                          ],
                        }))
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#6D4AFF]/10 dark:bg-[#6D4AFF]/25 text-[#6D4AFF] dark:text-[#A78BFA]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                  {data.languages.map((lang) => (
                    <div key={lang.id} className="grid grid-cols-12 gap-2">
                      <TextInput
                        className="col-span-5"
                        value={lang.language}
                        onChange={(e) =>
                          updateData((p) => ({
                            ...p,
                            languages: p.languages.map((item) =>
                              item.id === lang.id ? { ...item, language: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="Language"
                      />
                      <TextInput
                        className="col-span-5"
                        value={lang.proficiency}
                        onChange={(e) =>
                          updateData((p) => ({
                            ...p,
                            languages: p.languages.map((item) =>
                              item.id === lang.id ? { ...item, proficiency: e.target.value } : item
                            ),
                          }))
                        }
                        placeholder="Proficiency"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateData((p) => ({
                            ...p,
                            languages: p.languages.filter((item) => item.id !== lang.id),
                          }))
                        }
                        aria-label="Remove language"
                        className="col-span-2 flex items-center justify-center rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* References */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC]">
                      References
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setVisibility((v) => ({ ...v, references: true }));
                        updateData((p) => ({
                          ...p,
                          references: [
                            ...p.references,
                            {
                              id: makeId('ref'),
                              name: '',
                              title: '',
                              organization: '',
                              contact: '',
                            },
                          ],
                        }));
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#6D4AFF]/10 dark:bg-[#6D4AFF]/25 text-[#6D4AFF] dark:text-[#A78BFA]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                  {data.references.map((ref) => (
                    <div
                      key={ref.id}
                      className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 space-y-2"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <TextInput
                          value={ref.name}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              references: p.references.map((item) =>
                                item.id === ref.id ? { ...item, name: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Referee Name"
                        />
                        <TextInput
                          value={ref.title}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              references: p.references.map((item) =>
                                item.id === ref.id ? { ...item, title: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Job Title"
                        />
                        <TextInput
                          value={ref.organization}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              references: p.references.map((item) =>
                                item.id === ref.id
                                  ? { ...item, organization: e.target.value }
                                  : item
                              ),
                            }))
                          }
                          placeholder="Organization"
                        />
                        <TextInput
                          value={ref.contact}
                          onChange={(e) =>
                            updateData((p) => ({
                              ...p,
                              references: p.references.map((item) =>
                                item.id === ref.id ? { ...item, contact: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Email / Available upon request"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          updateData((p) => ({
                            ...p,
                            references: p.references.filter((item) => item.id !== ref.id),
                          }))
                        }
                        className="text-xs text-rose-600 dark:text-rose-400 hover:underline"
                      >
                        Remove reference
                      </button>
                    </div>
                  ))}
                </div>

                {/* Section Visibility Toggles */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  <h3 className="text-sm font-bold text-[#172033] dark:text-[#F8FAFC] mb-3">
                    Visible Sections
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {sectionToggleLabels
                      .filter((item) => config.sectionOrder.includes(item.key))
                      .map((item) => (
                        <label
                          key={item.key}
                          className="flex items-center gap-2 text-xs font-medium text-[#172033] dark:text-slate-200 cursor-pointer select-none p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-[#0B1220]"
                        >
                          <input
                            type="checkbox"
                            checked={visibility[item.key]}
                            onChange={(e) =>
                              setVisibility((prev) => ({
                                ...prev,
                                [item.key]: e.target.checked,
                              }))
                            }
                            className="rounded border-slate-300 text-[#6D4AFF] focus:ring-[#6D4AFF]"
                          />
                          <span className="truncate">{item.label}</span>
                        </label>
                      ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Clear all fields and start blank</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Live Preview Sheet */}
        <div
          className={`lg:col-span-7 ${
            mobileView === 'edit' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="mb-2.5 flex items-center justify-between text-xs text-[#64748B] dark:text-slate-400 no-print">
            <span>Live Document Preview</span>
            <span>Changes auto-save locally in your browser</span>
          </div>
          <ResumePreviewSheet
            data={data}
            config={config}
            template={template}
            accentColor={accentColor}
            visibility={visibility}
            fontSize={fontSize}
          />
        </div>
      </div>
    </div>
  );
}

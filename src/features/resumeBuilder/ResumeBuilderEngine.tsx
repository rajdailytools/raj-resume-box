import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileJson,
  GripVertical,
  Laptop,
  Lightbulb,
  Minus,
  PenLine,
  Plus,
  Printer,
  Redo2,
  RotateCcw,
  Save,
  Smartphone,
  Trash2,
  Undo2,
  Upload,
  AlertTriangle,
  CopyPlus,
  FilePlus2,
} from 'lucide-react';
import {
  COUNTRY_RESUME_CONFIGS,
  getActiveLabels,
  getCountryResumeConfig,
  getLanguageOption,
} from './countryConfigs';
import {
  buildBlankResumeData,
  buildInitialResumeData,
  RESUME_PRESETS,
} from './presets';
import { ACCENT_COLORS, RESUME_TEMPLATES } from './templates';
import {
  ACTION_VERB_GROUPS,
  evaluateResumeQuality,
  ROLE_KEYWORD_SETS,
  SUMMARY_STARTERS,
} from './writingAssistant';
import {
  buildResumePlainText,
  generateResumePdf,
  hasNonLatinCharacters,
} from './pdfGenerator';
import {
  clearResumeDraft,
  getDraftKey,
  loadResumeDraft,
  saveResumeDraft,
} from './resumeStorage';
import { ResumePreview } from './ResumePreview';
import { CountryFlag } from '../../components/CountryFlag';
import { FormField, SelectInput, TextAreaInput, TextInput } from '../../components/FormPrimitives';
import { copyToClipboard, downloadTextFile } from '../../utils/exportUtils';
import type {
  AdditionalSectionCategory,
  CountryCodeSlug,
  DateFormatPattern,
  ExperienceLevel,
  PaperSize,
  ResumeData,
  ResumeDocumentType,
  ResumePresetSlug,
  SectionKey,
  SkillCategory,
} from './types';

interface ResumeBuilderEngineProps {
  initialCountry?: CountryCodeSlug;
  initialPreset?: ResumePresetSlug;
  lockCountryHeading?: boolean;
  onActiveCountryChange?: (country: CountryCodeSlug) => void;
}

const STEPS: Array<{ id: number; shortLabel: string; title: string }> = [
  { id: 1, shortLabel: 'Country', title: 'Step 1: Country & Resume Type' },
  { id: 2, shortLabel: 'Personal', title: 'Step 2: Personal Information' },
  { id: 3, shortLabel: 'Summary', title: 'Step 3: Professional Summary' },
  { id: 4, shortLabel: 'Experience', title: 'Step 4: Work Experience' },
  { id: 5, shortLabel: 'Education', title: 'Step 5: Education' },
  { id: 6, shortLabel: 'Skills', title: 'Step 6: Skills & Languages' },
  { id: 7, shortLabel: 'Projects', title: 'Step 7: Projects' },
  { id: 8, shortLabel: 'Certs', title: 'Step 8: Certifications' },
  { id: 9, shortLabel: 'Additional', title: 'Step 9: Additional Sections' },
  { id: 10, shortLabel: 'Template', title: 'Step 10: Template Selection' },
  { id: 11, shortLabel: 'Preview', title: 'Step 11: Live Preview & Reorder' },
  { id: 12, shortLabel: 'Download', title: 'Step 12: Download & Export' },
];

const ADDITIONAL_CATEGORIES: AdditionalSectionCategory[] = [
  'Awards',
  'Publications',
  'Volunteer Work',
  'Internships',
  'Professional Memberships',
  'Training',
  'Licenses',
  'Relevant Achievements',
];

const SECTION_FRIENDLY_NAMES: Record<SectionKey, string> = {
  summary: 'Summary / Objective',
  experience: 'Work Experience',
  education: 'Education',
  skills: 'Skills & Languages',
  projects: 'Projects',
  certifications: 'Certifications',
  additional: 'Additional Sections',
};

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function ResumeBuilderEngine({
  initialCountry = 'india',
  initialPreset = 'international',
  onActiveCountryChange,
}: ResumeBuilderEngineProps) {
  const draftKey = getDraftKey(initialCountry, initialPreset);

  const [data, setData] = useState<ResumeData>(() => {
    const saved = loadResumeDraft(draftKey);
    if (saved) return saved.data;
    return buildInitialResumeData(initialCountry, initialPreset);
  });

  const [history, setHistory] = useState<{ past: ResumeData[]; future: ResumeData[] }>({
    past: [],
    future: [],
  });
  const [step, setStep] = useState<number>(1);
  const [mobilePane, setMobilePane] = useState<'edit' | 'preview'>('edit');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [zoom, setZoom] = useState<number>(0.85);
  const [previewPage, setPreviewPage] = useState<number>(1);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<SkillCategory>('technical');
  const [newSkillProf, setNewSkillProf] = useState<
    'Beginner' | 'Intermediate' | 'Advanced' | 'Expert' | 'Native' | 'Fluent' | 'Conversational'
  >('Intermediate');
  const [statusMessage, setStatusMessage] = useState<{ type: 'ok' | 'err' | 'warn'; text: string } | null>(null);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [hasSavedDraft, setHasSavedDraft] = useState(() => Boolean(loadResumeDraft(draftKey)));
  const [dragSection, setDragSection] = useState<SectionKey | null>(null);
  const [showAssistant, setShowAssistant] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  const jsonInputRef = useRef<HTMLInputElement>(null);
  const previewScrollRef = useRef<HTMLDivElement>(null);

  // Sync country/preset if route changes externally
  useEffect(() => {
    const nextKey = getDraftKey(initialCountry, initialPreset);
    const saved = loadResumeDraft(nextKey);
    setData(saved ? saved.data : buildInitialResumeData(initialCountry, initialPreset));
    setHistory({ past: [], future: [] });
    setHasSavedDraft(Boolean(saved));
    setStep(1);
    setStatusMessage(null);
  }, [initialCountry, initialPreset]);

  const activeCountryConfig = useMemo(
    () => getCountryResumeConfig(data.settings.country) || COUNTRY_RESUME_CONFIGS[0],
    [data.settings.country]
  );

  const labels = useMemo(
    () => getActiveLabels(activeCountryConfig, data.settings.language),
    [activeCountryConfig, data.settings.language]
  );

  const languageOption = useMemo(
    () => getLanguageOption(activeCountryConfig, data.settings.language),
    [activeCountryConfig, data.settings.language]
  );

  const qualityChecks = useMemo(() => evaluateResumeQuality(data), [data]);
  const passedChecks = qualityChecks.filter((q) => q.passed).length;

  const plainText = useMemo(() => buildResumePlainText(data, labels), [data, labels]);

  const estimatedPages = useMemo(() => {
    const contentWeight =
      (data.summary.professionalSummary.length + data.summary.careerObjective.length) / 300 +
      data.experiences.length * 1.45 +
      data.education.length * 0.7 +
      data.projects.length * 0.8 +
      data.certifications.length * 0.35 +
      data.additional.length * 0.4 +
      (data.skills.length > 0 ? 0.65 : 0);
    return Math.max(1, Math.min(4, Math.ceil(contentWeight / 4.2)));
  }, [data]);

  const hasUnicodeScript = useMemo(
    () => Boolean(languageOption?.nonLatinNotice) || hasNonLatinCharacters(data),
    [languageOption, data]
  );

  const flashStatus = (type: 'ok' | 'err' | 'warn', text: string) => {
    setStatusMessage({ type, text });
    if (type === 'ok') {
      setTimeout(() => {
        setStatusMessage((prev) => (prev?.text === text ? null : prev));
      }, 3200);
    }
  };

  const commitChange = (updater: (prev: ResumeData) => ResumeData) => {
    setData((prev) => {
      const next = updater(prev);
      setHistory((h) => ({
        past: [...h.past.slice(-24), prev],
        future: [],
      }));
      saveResumeDraft(getDraftKey(initialCountry, initialPreset), next);
      setHasSavedDraft(true);
      return next;
    });
  };

  const handleUndo = () => {
    setHistory((h) => {
      if (h.past.length === 0) return h;
      const previous = h.past[h.past.length - 1];
      setData(previous);
      saveResumeDraft(draftKey, previous);
      return { past: h.past.slice(0, -1), future: [data, ...h.future.slice(0, 24)] };
    });
  };

  const handleRedo = () => {
    setHistory((h) => {
      if (h.future.length === 0) return h;
      const next = h.future[0];
      setData(next);
      saveResumeDraft(draftKey, next);
      return { past: [...h.past.slice(-24), data], future: h.future.slice(1) };
    });
  };

  const handleCountrySelect = (slug: CountryCodeSlug) => {
    const nextCfg = getCountryResumeConfig(slug);
    if (!nextCfg) return;
    commitChange((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        countryName: prev.personal.countryName === activeCountryConfig.name || !prev.personal.countryName
          ? nextCfg.name
          : prev.personal.countryName,
      },
      settings: {
        ...prev.settings,
        country: nextCfg.slug,
        language: nextCfg.defaultLanguage,
        paperSize: nextCfg.defaultPaper,
        dateFormat: nextCfg.defaultDateFormat,
        resumeType: nextCfg.defaultResumeType,
      },
    }));
    onActiveCountryChange?.(nextCfg.slug);
    flashStatus('ok', `Switched defaults to ${nextCfg.name} (${nextCfg.defaultPaper}, ${nextCfg.defaultDateFormat}).`);
  };

  const handleSaveDraft = () => {
    const ok = saveResumeDraft(draftKey, data);
    if (ok) {
      setHasSavedDraft(true);
      flashStatus('ok', 'Draft saved locally in your browser.');
    } else {
      flashStatus('err', 'Could not save draft — browser storage may be full or disabled.');
    }
  };

  const handleRestoreDraft = () => {
    const saved = loadResumeDraft(draftKey);
    if (!saved) {
      flashStatus('warn', 'No saved draft found for this configuration yet.');
      return;
    }
    commitChange(() => saved.data);
    flashStatus('ok', 'Saved browser draft restored.');
  };

  const handleDuplicateResume = () => {
    const copyKey = getDraftKey(data.settings.country, `${data.settings.preset}-copy-${Date.now()}`);
    const cloned: ResumeData = JSON.parse(JSON.stringify(data));
    cloned.personal.fullName = cloned.personal.fullName ? `${cloned.personal.fullName} (Copy)` : 'Copy Resume';
    saveResumeDraft(copyKey, cloned);
    commitChange(() => cloned);
    flashStatus('ok', 'Duplicated resume into a separate local draft.');
  };

  const handleLoadSample = () => {
    const sample = buildInitialResumeData(data.settings.country, data.settings.preset);
    commitChange(() => sample);
    flashStatus('ok', 'Loaded editable sample data.');
  };

  const handleStartNew = () => {
    setConfirmClearOpen(true);
  };

  const confirmClearAll = () => {
    const blank = buildBlankResumeData(data.settings.country, data.settings.preset);
    clearResumeDraft(draftKey);
    setData(blank);
    setHistory({ past: [], future: [] });
    setHasSavedDraft(false);
    setConfirmClearOpen(false);
    setStep(2);
    flashStatus('ok', 'Cleared form. Ready for a fresh resume.');
  };

  const handleExportJson = () => {
    const safeName = (data.personal.fullName || 'rajresumebox-resume')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    downloadTextFile(
      `${safeName}-${data.settings.country}-backup.json`,
      JSON.stringify(data, null, 2),
      'application/json'
    );
    flashStatus('ok', 'JSON backup downloaded locally.');
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      flashStatus('err', 'Backup file exceeds the 2 MB limit.');
      return;
    }
    try {
      const parsed = JSON.parse(await file.text()) as ResumeData;
      if (!parsed || typeof parsed !== 'object' || !parsed.personal || !parsed.settings) {
        throw new Error('Invalid JSON structure');
      }
      commitChange(() => parsed);
      flashStatus('ok', 'Backup restored successfully.');
    } catch {
      flashStatus('err', 'Invalid backup file. Please select a RajResumeBox JSON file.');
    } finally {
      if (jsonInputRef.current) jsonInputRef.current.value = '';
    }
  };

  const validateBeforeExport = (): boolean => {
    if (!data.personal.fullName.trim()) {
      setStep(2);
      setMobilePane('edit');
      flashStatus('err', 'Please enter your Full Name in Step 2 before exporting.');
      return false;
    }
    if (!data.personal.email.trim()) {
      setStep(2);
      setMobilePane('edit');
      flashStatus('err', 'Please enter your Email Address in Step 2 before exporting.');
      return false;
    }
    return true;
  };

  const handleDownloadPdf = () => {
    if (!validateBeforeExport()) return;
    try {
      const res = generateResumePdf(data, labels);
      if (res.nonLatinWarning) {
        flashStatus(
          'warn',
          `PDF saved (${res.filename}). Non-Latin script detected—for crisp Hindi, Arabic, or Japanese fonts, use "Print / Save as PDF".`
        );
      } else {
        flashStatus('ok', `Downloaded ${res.filename} (${data.settings.paperSize}, selectable text).`);
      }
    } catch {
      flashStatus('err', 'Could not generate PDF. Try Browser Print / Save as PDF instead.');
    }
  };

  const handlePrint = () => {
    if (!validateBeforeExport()) return;
    window.print();
  };

  const handleCopyPlainText = async () => {
    const ok = await copyToClipboard(plainText);
    if (ok) {
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 1800);
    }
  };

  const moveItem = <T,>(arr: T[], idx: number, dir: -1 | 1): T[] => {
    const target = idx + dir;
    if (target < 0 || target >= arr.length) return arr;
    const next = [...arr];
    [next[idx], next[target]] = [next[target], next[idx]];
    return next;
  };

  const handleAddSkill = () => {
    const cleaned = newSkillName.trim();
    if (!cleaned) return;
    commitChange((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        {
          id: makeId('sk'),
          name: cleaned,
          category: newSkillCategory,
          proficiency: newSkillProf,
        },
      ],
    }));
    setNewSkillName('');
  };

  const handleSectionDrop = (targetKey: SectionKey) => {
    if (!dragSection || dragSection === targetKey) {
      setDragSection(null);
      return;
    }
    commitChange((prev) => {
      const list = [...prev.sectionOrder];
      const fromIdx = list.indexOf(dragSection);
      const toIdx = list.indexOf(targetKey);
      if (fromIdx === -1 || toIdx === -1) return prev;
      list.splice(fromIdx, 1);
      list.splice(toIdx, 0, dragSection);
      return { ...prev, sectionOrder: list };
    });
    setDragSection(null);
  };

  const scrollPreviewToPage = (pageNum: number) => {
    setPreviewPage(pageNum);
    if (!previewScrollRef.current) return;
    const targetTop = (pageNum - 1) * 760 * zoom;
    previewScrollRef.current.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  const activeSummaryText =
    data.summary.activeMode === 'objective'
      ? data.summary.careerObjective
      : data.summary.professionalSummary;

  return (
    <div id="resume-builder-workspace" className="space-y-5">
      {/* Top Action Toolbar */}
      <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-3.5 sm:p-4 shadow-soft-purple no-print space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-violet-200/80 font-medium">
            <CountryFlag code={activeCountryConfig.flagCode} className="w-5 h-3.5 rounded-[2px] shrink-0" />
            <label htmlFor="toolbar-country-select" className="sr-only">
              Select target country
            </label>
            <select
              id="toolbar-country-select"
              value={data.settings.country}
              onChange={(e) => handleCountrySelect(e.target.value as CountryCodeSlug)}
              className="rounded-lg border border-violet-200 dark:border-violet-700 bg-[#F8F7FF] dark:bg-[#0F0D24] px-2.5 py-1 text-xs font-bold text-[#1E1B4B] dark:text-white focus:border-[#6D28D9] focus:outline-none cursor-pointer"
            >
              {COUNTRY_RESUME_CONFIGS.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
            <span aria-hidden="true">&middot;</span>
            <span>{data.settings.paperSize}</span>
            <span aria-hidden="true">&middot;</span>
            <span className="tabular-nums">{data.settings.dateFormat}</span>
            <span aria-hidden="true" className="hidden sm:inline">&middot;</span>
            <span className="hidden sm:inline">Stored locally in browser</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleUndo}
              disabled={history.past.length === 0}
              title="Undo"
              aria-label="Undo last change"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-violet-200 dark:border-violet-800 bg-[#F8F7FF] dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-violet-100 disabled:opacity-35 hover:border-[#6D28D9]"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={history.future.length === 0}
              title="Redo"
              aria-label="Redo last change"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-violet-200 dark:border-violet-800 bg-[#F8F7FF] dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-violet-100 disabled:opacity-35 hover:border-[#6D28D9]"
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleSaveDraft}
              className="inline-flex items-center gap-1 px-2.5 h-8 rounded-lg text-xs font-semibold border border-violet-200 dark:border-violet-800 bg-white dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-violet-100 hover:border-[#6D28D9] whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Save Draft</span>
            </button>
            {hasSavedDraft && (
              <button
                type="button"
                onClick={handleRestoreDraft}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-lg text-xs font-semibold border border-violet-200 dark:border-violet-800 bg-white dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-violet-100 hover:border-[#6D28D9] whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Restore</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleDuplicateResume}
              className="inline-flex items-center gap-1 px-2.5 h-8 rounded-lg text-xs font-semibold border border-violet-200 dark:border-violet-800 bg-white dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-violet-100 hover:border-[#6D28D9] whitespace-nowrap"
              title="Duplicate resume draft"
            >
              <CopyPlus className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Duplicate</span>
            </button>
            <button
              type="button"
              onClick={handleStartNew}
              className="inline-flex items-center gap-1 px-2.5 h-8 rounded-lg text-xs font-semibold border border-violet-200 dark:border-violet-800 bg-white dark:bg-[#0F0D24] text-rose-600 dark:text-rose-400 hover:border-rose-400 whitespace-nowrap"
              title="Clear form and start fresh"
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Start New</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 h-8 rounded-lg text-xs font-bold border border-violet-200 dark:border-violet-800 bg-white dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9] whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#FB923C] to-[#EA580C] shadow-orange-cta hover:brightness-105 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* 12-Step Navigation Ribbon */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-2 border-t border-violet-100 dark:border-violet-800/60">
          {STEPS.map((s) => {
            const active = step === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setStep(s.id);
                  if (s.id === 11) setMobilePane('preview');
                  else setMobilePane('edit');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-all ${
                  active
                    ? 'bg-[#6D28D9] text-white shadow-purple-cta'
                    : 'bg-[#F8F7FF] dark:bg-[#0F0D24] text-[#64748B] dark:text-violet-200/80 hover:text-[#6D28D9] dark:hover:text-white border border-violet-100 dark:border-violet-800/60'
                }`}
              >
                <span className="tabular-nums opacity-85">{s.id}.</span>
                <span>{s.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {statusMessage && (
          <div
            role={statusMessage.type === 'err' ? 'alert' : 'status'}
            className={`text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center gap-2 ${
              statusMessage.type === 'err'
                ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                : statusMessage.type === 'warn'
                  ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                  : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
            }`}
          >
            {statusMessage.type === 'ok' ? (
              <Check className="w-4 h-4 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 shrink-0" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}
      </div>

      {/* Confirmation Modal (no window.confirm) */}
      {confirmClearOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B4B]/60 backdrop-blur-xs no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm clear resume"
        >
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#191638] border border-violet-200 dark:border-violet-800 p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white">
              Start a blank resume?
            </h3>
            <p className="text-sm text-[#64748B] dark:text-violet-200/85 leading-relaxed">
              This will clear all fields in the current draft. Consider downloading a JSON backup first if you want to keep your current version.
            </p>
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmClearOpen(false)}
                className="px-4 py-2 rounded-full text-xs font-bold border border-violet-200 dark:border-violet-700 text-[#1E1B4B] dark:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                className="px-4 py-2 rounded-full text-xs font-bold border border-violet-200 dark:border-violet-700 text-[#6D28D9] dark:text-[#C4B5FD]"
              >
                Save JSON First
              </button>
              <button
                type="button"
                onClick={confirmClearAll}
                className="px-4 py-2 rounded-full text-xs font-bold bg-rose-600 text-white hover:bg-rose-700"
              >
                Clear &amp; Start Blank
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Edit / Preview Switcher */}
      <div className="flex lg:hidden items-center gap-1 p-1 rounded-xl bg-violet-100/80 dark:bg-[#191638] no-print">
        <button
          type="button"
          onClick={() => setMobilePane('edit')}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-bold transition ${
            mobilePane === 'edit'
              ? 'bg-white dark:bg-[#6D28D9] text-[#1E1B4B] dark:text-white shadow-sm'
              : 'text-[#64748B] dark:text-violet-200/75'
          }`}
        >
          <PenLine className="w-3.5 h-3.5" />
          <span>Edit Step {step}</span>
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('preview')}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-bold transition ${
            mobilePane === 'preview'
              ? 'bg-white dark:bg-[#6D28D9] text-[#1E1B4B] dark:text-white shadow-sm'
              : 'text-[#64748B] dark:text-violet-200/75'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Live Preview</span>
        </button>
      </div>

      {/* Main Split Workspace: Editor Left + Live Preview Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Editor Panel */}
        <div
          className={`lg:col-span-6 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 shadow-soft-purple overflow-hidden no-print ${
            mobilePane === 'preview' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="px-5 py-4 border-b border-violet-100 dark:border-violet-800/60 bg-[#F8F7FF] dark:bg-[#13102C] flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
                {STEPS[step - 1].title}
              </h2>
              <p className="text-xs text-[#64748B] dark:text-violet-300/75 mt-0.5 tabular-nums">
                Step {step} of 12 · Checklist {passedChecks}/{qualityChecks.length} complete
              </p>
            </div>
            <button
              type="button"
              onClick={handleLoadSample}
              className="text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD] hover:underline whitespace-nowrap"
            >
              Load Sample
            </button>
          </div>

          <div className="p-5 sm:p-6 max-h-[780px] overflow-y-auto space-y-5">
            {/* STEP 1: Country & Resume Type */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="rounded-xl bg-[#EDE9FE]/55 dark:bg-[#6D28D9]/15 border border-violet-200/80 dark:border-violet-800/60 p-3.5 text-xs text-[#1E1B4B] dark:text-violet-100 leading-relaxed">
                  <strong>Editable starting defaults:</strong> {activeCountryConfig.editableGuidance}
                </div>

                <FormField label="Target Country" htmlFor="intl-country">
                  <SelectInput
                    id="intl-country"
                    value={data.settings.country}
                    onChange={(e) => handleCountrySelect(e.target.value as CountryCodeSlug)}
                  >
                    {COUNTRY_RESUME_CONFIGS.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name} ({c.defaultPaper} · {c.defaultDateFormat})
                      </option>
                    ))}
                  </SelectInput>
                </FormField>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Language & Section Labels" htmlFor="intl-lang">
                    <SelectInput
                      id="intl-lang"
                      value={data.settings.language}
                      onChange={(e) =>
                        commitChange((p) => ({
                          ...p,
                          settings: { ...p.settings, language: e.target.value },
                        }))
                      }
                    >
                      {activeCountryConfig.languages.map((l) => (
                        <option key={l.code} value={l.code}>
                          {l.label}
                        </option>
                      ))}
                    </SelectInput>
                  </FormField>

                  <FormField label="Document Type" htmlFor="intl-type">
                    <SelectInput
                      id="intl-type"
                      value={data.settings.resumeType}
                      onChange={(e) =>
                        commitChange((p) => ({
                          ...p,
                          settings: { ...p.settings, resumeType: e.target.value as ResumeDocumentType },
                        }))
                      }
                    >
                      <option value="resume">Resume</option>
                      <option value="cv">Curriculum Vitae (CV)</option>
                      <option value="lebenslauf">Lebenslauf (German CV)</option>
                      <option value="rirekisho">Rirekisho / Career History (Japan)</option>
                      <option value="academic-cv">Academic CV</option>
                      <option value="internship-resume">Internship Resume</option>
                    </SelectInput>
                  </FormField>

                  <FormField label="Experience Level" htmlFor="intl-level">
                    <SelectInput
                      id="intl-level"
                      value={data.settings.experienceLevel}
                      onChange={(e) =>
                        commitChange((p) => ({
                          ...p,
                          settings: { ...p.settings, experienceLevel: e.target.value as ExperienceLevel },
                        }))
                      }
                    >
                      <option value="student">Student</option>
                      <option value="fresher">Fresher / Graduate</option>
                      <option value="entry-level">Entry-Level (0–2 yrs)</option>
                      <option value="mid-level">Mid-Level (3–7 yrs)</option>
                      <option value="senior">Senior / Experienced (8+ yrs)</option>
                      <option value="executive">Executive / Director / VP</option>
                      <option value="academic">Academic / Research</option>
                      <option value="career-change">Career Changer</option>
                    </SelectInput>
                  </FormField>

                  <FormField label="Preset Focus" htmlFor="intl-preset">
                    <SelectInput
                      id="intl-preset"
                      value={data.settings.preset}
                      onChange={(e) => {
                        const chosen = RESUME_PRESETS.find((r) => r.slug === e.target.value);
                        if (!chosen) return;
                        commitChange((p) => ({
                          ...p,
                          sectionOrder: [...chosen.defaultSectionOrder],
                          summary: { ...p.summary, activeMode: chosen.summaryActiveMode },
                          settings: {
                            ...p.settings,
                            preset: chosen.slug,
                            experienceLevel: chosen.defaultLevel,
                            template: chosen.defaultTemplate,
                          },
                        }));
                      }}
                    >
                      {RESUME_PRESETS.map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {p.name}
                        </option>
                      ))}
                    </SelectInput>
                  </FormField>

                  <FormField label="Paper Size" htmlFor="intl-paper">
                    <SelectInput
                      id="intl-paper"
                      value={data.settings.paperSize}
                      onChange={(e) =>
                        commitChange((p) => ({
                          ...p,
                          settings: { ...p.settings, paperSize: e.target.value as PaperSize },
                        }))
                      }
                    >
                      <option value="A4">A4 (210 × 297 mm)</option>
                      <option value="US Letter">US Letter (8.5 × 11 in)</option>
                    </SelectInput>
                  </FormField>

                  <FormField label="Date Format Convention" htmlFor="intl-datefmt">
                    <SelectInput
                      id="intl-datefmt"
                      value={data.settings.dateFormat}
                      onChange={(e) =>
                        commitChange((p) => ({
                          ...p,
                          settings: { ...p.settings, dateFormat: e.target.value as DateFormatPattern },
                        }))
                      }
                    >
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="DD.MM.YYYY">DD.MM.YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                      <option value="YYYY/MM/DD">YYYY/MM/DD</option>
                      <option value="MMM YYYY">MMM YYYY</option>
                    </SelectInput>
                  </FormField>
                </div>

                {languageOption?.nonLatinNotice && (
                  <p className="text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl p-3">
                    {languageOption.nonLatinNotice}
                  </p>
                )}
              </div>
            )}

            {/* STEP 2: Personal Information */}
            {step === 2 && (
              <div className="space-y-4">
                <p className="text-xs text-[#64748B] dark:text-violet-200/80 bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 rounded-xl p-3 leading-relaxed">
                  <strong>Privacy-first defaults:</strong> {activeCountryConfig.privacyNote}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Full Name" htmlFor="rb2-name" required>
                    <TextInput
                      id="rb2-name"
                      value={data.personal.fullName}
                      onChange={(e) =>
                        commitChange((p) => ({ ...p, personal: { ...p.personal, fullName: e.target.value } }))
                      }
                      placeholder="Your Full Name"
                    />
                  </FormField>
                  <FormField label="Professional Title" htmlFor="rb2-title">
                    <TextInput
                      id="rb2-title"
                      value={data.personal.professionalTitle}
                      onChange={(e) =>
                        commitChange((p) => ({
                          ...p,
                          personal: { ...p.personal, professionalTitle: e.target.value },
                        }))
                      }
                      placeholder="e.g. Software Engineer"
                    />
                  </FormField>
                  <FormField label="Email Address" htmlFor="rb2-email" required>
                    <TextInput
                      id="rb2-email"
                      type="email"
                      value={data.personal.email}
                      onChange={(e) =>
                        commitChange((p) => ({ ...p, personal: { ...p.personal, email: e.target.value } }))
                      }
                      placeholder="name@example.com"
                    />
                  </FormField>
                  <FormField label="Phone Number" htmlFor="rb2-phone">
                    <TextInput
                      id="rb2-phone"
                      value={data.personal.phone}
                      onChange={(e) =>
                        commitChange((p) => ({ ...p, personal: { ...p.personal, phone: e.target.value } }))
                      }
                      placeholder="+91 / +1 / +44 ..."
                    />
                  </FormField>
                  <FormField label="City" htmlFor="rb2-city">
                    <TextInput
                      id="rb2-city"
                      value={data.personal.city}
                      onChange={(e) =>
                        commitChange((p) => ({ ...p, personal: { ...p.personal, city: e.target.value } }))
                      }
                      placeholder="e.g. Bengaluru / London / Austin"
                    />
                  </FormField>
                  {activeCountryConfig.showRegionField && (
                    <FormField label={activeCountryConfig.regionFieldLabel} htmlFor="rb2-region">
                      <TextInput
                        id="rb2-region"
                        value={data.personal.region}
                        onChange={(e) =>
                          commitChange((p) => ({ ...p, personal: { ...p.personal, region: e.target.value } }))
                        }
                        placeholder={activeCountryConfig.regionFieldPlaceholder}
                      />
                    </FormField>
                  )}
                  <FormField label="Country" htmlFor="rb2-country">
                    <TextInput
                      id="rb2-country"
                      value={data.personal.countryName}
                      onChange={(e) =>
                        commitChange((p) => ({
                          ...p,
                          personal: { ...p.personal, countryName: e.target.value },
                        }))
                      }
                      placeholder={activeCountryConfig.name}
                    />
                  </FormField>
                  <FormField label="LinkedIn URL (Optional)" htmlFor="rb2-linkedin">
                    <TextInput
                      id="rb2-linkedin"
                      value={data.personal.linkedin}
                      onChange={(e) =>
                        commitChange((p) => ({ ...p, personal: { ...p.personal, linkedin: e.target.value } }))
                      }
                      placeholder="linkedin.com/in/username"
                    />
                  </FormField>
                  <FormField label="Professional Website (Optional)" htmlFor="rb2-website">
                    <TextInput
                      id="rb2-website"
                      value={data.personal.website}
                      onChange={(e) =>
                        commitChange((p) => ({ ...p, personal: { ...p.personal, website: e.target.value } }))
                      }
                      placeholder="yourname.com"
                    />
                  </FormField>
                  <FormField label="Portfolio / GitHub (Optional)" htmlFor="rb2-portfolio">
                    <TextInput
                      id="rb2-portfolio"
                      value={data.personal.portfolio}
                      onChange={(e) =>
                        commitChange((p) => ({ ...p, personal: { ...p.personal, portfolio: e.target.value } }))
                      }
                      placeholder="github.com/username"
                    />
                  </FormField>
                </div>
                {activeCountryConfig.showWorkStatusField && (
                  <FormField label={activeCountryConfig.workStatusFieldLabel} htmlFor="rb2-workstatus">
                    <TextInput
                      id="rb2-workstatus"
                      value={data.personal.workStatus}
                      onChange={(e) =>
                        commitChange((p) => ({
                          ...p,
                          personal: { ...p.personal, workStatus: e.target.value },
                        }))
                      }
                      placeholder={activeCountryConfig.workStatusFieldPlaceholder}
                    />
                  </FormField>
                )}
              </div>
            )}

            {/* STEP 3: Summary / Objective */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-violet-100/70 dark:bg-[#0F0D24]">
                  <button
                    type="button"
                    onClick={() =>
                      commitChange((p) => ({ ...p, summary: { ...p.summary, activeMode: 'summary' } }))
                    }
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${
                      data.summary.activeMode === 'summary'
                        ? 'bg-white dark:bg-[#6D28D9] text-[#1E1B4B] dark:text-white shadow-sm'
                        : 'text-[#64748B] dark:text-violet-200'
                    }`}
                  >
                    Professional Summary
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      commitChange((p) => ({ ...p, summary: { ...p.summary, activeMode: 'objective' } }))
                    }
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${
                      data.summary.activeMode === 'objective'
                        ? 'bg-white dark:bg-[#6D28D9] text-[#1E1B4B] dark:text-white shadow-sm'
                        : 'text-[#64748B] dark:text-violet-200'
                    }`}
                  >
                    Career Objective
                  </button>
                </div>

                <FormField label="Profile Headline (Optional)" htmlFor="rb3-headline">
                  <TextInput
                    id="rb3-headline"
                    value={data.summary.headline}
                    onChange={(e) =>
                      commitChange((p) => ({ ...p, summary: { ...p.summary, headline: e.target.value } }))
                    }
                    placeholder="e.g. Full-Stack TypeScript Engineer · 5+ Years Experience"
                  />
                </FormField>

                <FormField
                  label={
                    data.summary.activeMode === 'objective' ? labels.objective : labels.summary
                  }
                  htmlFor="rb3-text"
                  hint={`${activeSummaryText.length} chars · ${
                    activeSummaryText.trim() ? activeSummaryText.trim().split(/\s+/).length : 0
                  } words`}
                >
                  <TextAreaInput
                    id="rb3-text"
                    rows={5}
                    value={activeSummaryText}
                    onChange={(e) =>
                      commitChange((p) => ({
                        ...p,
                        summary:
                          p.summary.activeMode === 'objective'
                            ? { ...p.summary, careerObjective: e.target.value }
                            : { ...p.summary, professionalSummary: e.target.value },
                      }))
                    }
                    placeholder="Write 2–4 concise lines highlighting your experience, core skills, and measurable impact..."
                  />
                </FormField>

                {/* Built-in Non-AI Writing Assistant */}
                <div className="rounded-xl border border-violet-200 dark:border-violet-800 bg-[#F8F7FF] dark:bg-[#0F0D24] p-4 space-y-3">
                  <button
                    type="button"
                    onClick={() => setShowAssistant((v) => !v)}
                    className="w-full flex items-center justify-between text-left"
                  >
                    <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#6D28D9] dark:text-[#C4B5FD]">
                      <Lightbulb className="w-4 h-4 text-[#F97316]" />
                      Built-In Writing Templates (Editable Starters — No Fake AI Fabrication)
                    </span>
                    <span className="text-xs font-bold text-[#64748B]">
                      {showAssistant ? 'Hide' : 'Show'}
                    </span>
                  </button>
                  {showAssistant && (
                    <div className="space-y-2.5 pt-2 border-t border-violet-100 dark:border-violet-800/60">
                      <p className="text-[11px] text-[#64748B]">
                        Click a starter below to insert an editable draft structure, then replace every bracketed placeholder with your real qualifications.
                      </p>
                      {(SUMMARY_STARTERS[data.settings.experienceLevel] || SUMMARY_STARTERS['mid-level']).map(
                        (starter, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() =>
                              commitChange((p) => ({
                                ...p,
                                summary:
                                  p.summary.activeMode === 'objective'
                                    ? { ...p.summary, careerObjective: starter }
                                    : { ...p.summary, professionalSummary: starter },
                              }))
                            }
                            className="w-full text-left p-3 rounded-lg bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800 text-xs text-[#1E1B4B] dark:text-violet-100 hover:border-[#6D28D9] leading-relaxed"
                          >
                            {starter}
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* STEP 4: Work Experience */}
            {step === 4 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-[#64748B]">
                    Add roles in reverse-chronological order. Reorder anytime.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      commitChange((p) => ({
                        ...p,
                        experiences: [
                          ...p.experiences,
                          {
                            id: makeId('exp'),
                            jobTitle: '',
                            company: '',
                            location: '',
                            startDate: '',
                            endDate: '',
                            currentlyWorking: false,
                            responsibilities: '',
                            achievements: '',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-[#6D28D9] text-white whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Experience
                  </button>
                </div>

                {/* Action Verb Helper */}
                <details className="rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 p-3 text-xs">
                  <summary className="cursor-pointer font-bold text-[#6D28D9] dark:text-[#C4B5FD]">
                    Action Verb Reference (Leadership, Engineering, Growth, Analysis)
                  </summary>
                  <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {ACTION_VERB_GROUPS.map((g) => (
                      <div key={g.label}>
                        <p className="font-bold text-[#1E1B4B] dark:text-white">{g.label}</p>
                        <p className="text-[#64748B] mt-0.5">{g.items.join(', ')}</p>
                      </div>
                    ))}
                  </div>
                </details>

                {data.experiences.length === 0 ? (
                  <p className="text-xs text-[#64748B] py-8 text-center border border-dashed border-violet-200 dark:border-violet-800 rounded-xl">
                    No experience added yet. Freshers &amp; students can skip or add internships/training.
                  </p>
                ) : (
                  data.experiences.map((exp, idx) => (
                    <div
                      key={exp.id}
                      className="p-4 rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD] tabular-nums">
                          Experience #{idx + 1}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              commitChange((p) => ({ ...p, experiences: moveItem(p.experiences, idx, -1) }))
                            }
                            disabled={idx === 0}
                            aria-label="Move experience up"
                            className="p-1 rounded hover:bg-violet-100 dark:hover:bg-white/10 disabled:opacity-30"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              commitChange((p) => ({ ...p, experiences: moveItem(p.experiences, idx, 1) }))
                            }
                            disabled={idx === data.experiences.length - 1}
                            aria-label="Move experience down"
                            className="p-1 rounded hover:bg-violet-100 dark:hover:bg-white/10 disabled:opacity-30"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              commitChange((p) => ({
                                ...p,
                                experiences: p.experiences.filter((i) => i.id !== exp.id),
                              }))
                            }
                            aria-label="Delete experience"
                            className="p-1 rounded text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <TextInput
                          value={exp.jobTitle}
                          onChange={(e) =>
                            commitChange((p) => ({
                              ...p,
                              experiences: p.experiences.map((i) =>
                                i.id === exp.id ? { ...i, jobTitle: e.target.value } : i
                              ),
                            }))
                          }
                          placeholder="Job Title"
                        />
                        <TextInput
                          value={exp.company}
                          onChange={(e) =>
                            commitChange((p) => ({
                              ...p,
                              experiences: p.experiences.map((i) =>
                                i.id === exp.id ? { ...i, company: e.target.value } : i
                              ),
                            }))
                          }
                          placeholder="Company / Organization"
                        />
                        <TextInput
                          value={exp.location}
                          onChange={(e) =>
                            commitChange((p) => ({
                              ...p,
                              experiences: p.experiences.map((i) =>
                                i.id === exp.id ? { ...i, location: e.target.value } : i
                              ),
                            }))
                          }
                          placeholder="City, Country / Remote"
                        />
                        <TextInput
                          value={exp.startDate}
                          onChange={(e) =>
                            commitChange((p) => ({
                              ...p,
                              experiences: p.experiences.map((i) =>
                                i.id === exp.id ? { ...i, startDate: e.target.value } : i
                              ),
                            }))
                          }
                          placeholder={`Start (${data.settings.dateFormat})`}
                        />
                        <TextInput
                          value={exp.endDate}
                          disabled={exp.currentlyWorking}
                          onChange={(e) =>
                            commitChange((p) => ({
                              ...p,
                              experiences: p.experiences.map((i) =>
                                i.id === exp.id ? { ...i, endDate: e.target.value } : i
                              ),
                            }))
                          }
                          placeholder={exp.currentlyWorking ? labels.present : `End (${data.settings.dateFormat})`}
                        />
                        <label className="flex items-center gap-2 text-xs font-semibold text-[#1E1B4B] dark:text-violet-100 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={exp.currentlyWorking}
                            onChange={(e) =>
                              commitChange((p) => ({
                                ...p,
                                experiences: p.experiences.map((i) =>
                                  i.id === exp.id ? { ...i, currentlyWorking: e.target.checked } : i
                                ),
                              }))
                            }
                            className="w-4 h-4 accent-[#6D28D9]"
                          />
                          Currently working here
                        </label>
                      </div>
                      <FormField label="Responsibilities (one per line)" htmlFor={`resp-${exp.id}`}>
                        <TextAreaInput
                          id={`resp-${exp.id}`}
                          rows={2}
                          value={exp.responsibilities}
                          onChange={(e) =>
                            commitChange((p) => ({
                              ...p,
                              experiences: p.experiences.map((i) =>
                                i.id === exp.id ? { ...i, responsibilities: e.target.value } : i
                              ),
                            }))
                          }
                          placeholder="Managed weekly reporting and cross-team sprints..."
                        />
                      </FormField>
                      <FormField label="Key Achievements (one per line)" htmlFor={`ach-${exp.id}`}>
                        <TextAreaInput
                          id={`ach-${exp.id}`}
                          rows={2}
                          value={exp.achievements}
                          onChange={(e) =>
                            commitChange((p) => ({
                              ...p,
                              experiences: p.experiences.map((i) =>
                                i.id === exp.id ? { ...i, achievements: e.target.value } : i
                              ),
                            }))
                          }
                          placeholder="Reduced onboarding time by 34% across 120 clients..."
                        />
                      </FormField>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* STEP 5: Education */}
            {step === 5 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-[#64748B]">Add degrees, diplomas, or school records.</p>
                  <button
                    type="button"
                    onClick={() =>
                      commitChange((p) => ({
                        ...p,
                        education: [
                          ...p.education,
                          {
                            id: makeId('edu'),
                            institution: '',
                            degree: '',
                            fieldOfStudy: '',
                            startYear: '',
                            endYear: '',
                            grade: '',
                            description: '',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-[#6D28D9] text-white"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Education
                  </button>
                </div>

                {data.education.map((edu, idx) => (
                  <div
                    key={edu.id}
                    className="p-4 rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD] tabular-nums">
                        Education #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          commitChange((p) => ({
                            ...p,
                            education: p.education.filter((i) => i.id !== edu.id),
                          }))
                        }
                        className="text-rose-600 text-xs inline-flex items-center gap-1 font-semibold"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <TextInput
                        value={edu.institution}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            education: p.education.map((i) =>
                              i.id === edu.id ? { ...i, institution: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Institution / University"
                      />
                      <TextInput
                        value={edu.degree}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            education: p.education.map((i) =>
                              i.id === edu.id ? { ...i, degree: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Degree (e.g. B.Tech, M.Sc., MBA)"
                      />
                      <TextInput
                        value={edu.fieldOfStudy}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            education: p.education.map((i) =>
                              i.id === edu.id ? { ...i, fieldOfStudy: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Field of Study"
                      />
                      <TextInput
                        value={edu.grade}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            education: p.education.map((i) =>
                              i.id === edu.id ? { ...i, grade: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Grade / GPA / CGPA (Optional)"
                      />
                      <TextInput
                        value={edu.startYear}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            education: p.education.map((i) =>
                              i.id === edu.id ? { ...i, startYear: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Start Year"
                      />
                      <TextInput
                        value={edu.endYear}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            education: p.education.map((i) =>
                              i.id === edu.id ? { ...i, endYear: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="End Year / Expected"
                      />
                    </div>
                    <TextAreaInput
                      rows={2}
                      value={edu.description}
                      onChange={(e) =>
                        commitChange((p) => ({
                          ...p,
                          education: p.education.map((i) =>
                            i.id === edu.id ? { ...i, description: e.target.value } : i
                          ),
                        }))
                      }
                      placeholder="Relevant coursework, honors, thesis, or academic activities..."
                    />
                  </div>
                ))}
              </div>
            )}

            {/* STEP 6: Skills & Languages */}
            {step === 6 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 space-y-3">
                  <p className="text-xs font-extrabold text-[#1E1B4B] dark:text-white">Add Skill or Language</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <TextInput
                      value={newSkillName}
                      onChange={(e) => setNewSkillName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddSkill();
                        }
                      }}
                      placeholder="e.g. React, Excel, German"
                    />
                    <SelectInput
                      value={newSkillCategory}
                      onChange={(e) => setNewSkillCategory(e.target.value as SkillCategory)}
                    >
                      <option value="technical">Technical Skill</option>
                      <option value="industry">Industry Skill</option>
                      <option value="soft">Soft Skill</option>
                      <option value="language">Language</option>
                    </SelectInput>
                    <SelectInput
                      value={newSkillProf}
                      onChange={(e) =>
                        setNewSkillProf(e.target.value as typeof newSkillProf)
                      }
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="Expert">Expert</option>
                      <option value="Conversational">Conversational</option>
                      <option value="Fluent">Fluent</option>
                      <option value="Native">Native</option>
                    </SelectInput>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#6D28D9] text-white"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Skill
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {data.skills.map((sk) => (
                    <span
                      key={sk.id}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-[#EDE9FE] dark:bg-[#6D28D9]/25 text-[#4C1D95] dark:text-[#DDD6FE]"
                    >
                      <span>
                        {sk.name} <span className="opacity-65 font-medium">({sk.category === 'language' ? sk.proficiency : sk.category})</span>
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          commitChange((p) => ({ ...p, skills: p.skills.filter((s) => s.id !== sk.id) }))
                        }
                        aria-label={`Remove ${sk.name}`}
                        className="hover:text-rose-600"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>

                <details className="rounded-xl border border-violet-100 dark:border-violet-800/60 p-3.5 text-xs">
                  <summary className="cursor-pointer font-bold text-[#6D28D9] dark:text-[#C4B5FD]">
                    Role Keyword Ideas (Click to Add Real Skills You Have)
                  </summary>
                  <div className="mt-3 space-y-3">
                    {ROLE_KEYWORD_SETS.map((group) => (
                      <div key={group.role}>
                        <p className="font-bold text-[#1E1B4B] dark:text-white mb-1">{group.role}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {group.keywords.map((kw) => (
                            <button
                              key={kw}
                              type="button"
                              onClick={() => {
                                if (data.skills.some((s) => s.name.toLowerCase() === kw.toLowerCase())) return;
                                commitChange((p) => ({
                                  ...p,
                                  skills: [
                                    ...p.skills,
                                    { id: makeId('sk'), name: kw, category: 'technical', proficiency: 'Intermediate' },
                                  ],
                                }));
                              }}
                              className="px-2.5 py-1 rounded-lg border border-violet-200 dark:border-violet-700 hover:bg-[#EDE9FE] dark:hover:bg-[#6D28D9]/25 text-[#1E1B4B] dark:text-violet-100"
                            >
                              + {kw}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </details>
              </div>
            )}

            {/* STEP 7: Projects */}
            {step === 7 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-[#64748B]">Showcase portfolio, capstone, or side projects.</p>
                  <button
                    type="button"
                    onClick={() =>
                      commitChange((p) => ({
                        ...p,
                        projects: [
                          ...p.projects,
                          {
                            id: makeId('proj'),
                            name: '',
                            role: '',
                            technologies: '',
                            url: '',
                            description: '',
                            achievements: '',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-[#6D28D9] text-white"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Project
                  </button>
                </div>
                {data.projects.map((proj, idx) => (
                  <div
                    key={proj.id}
                    className="p-4 rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 space-y-3"
                  >
                    <div className="flex justify-between">
                      <span className="text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD]">
                        Project #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          commitChange((p) => ({
                            ...p,
                            projects: p.projects.filter((i) => i.id !== proj.id),
                          }))
                        }
                        className="text-xs font-semibold text-rose-600"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <TextInput
                        value={proj.name}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            projects: p.projects.map((i) =>
                              i.id === proj.id ? { ...i, name: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Project Name"
                      />
                      <TextInput
                        value={proj.role}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            projects: p.projects.map((i) =>
                              i.id === proj.id ? { ...i, role: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Your Role"
                      />
                      <TextInput
                        value={proj.technologies}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            projects: p.projects.map((i) =>
                              i.id === proj.id ? { ...i, technologies: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Technologies / Tools"
                      />
                      <TextInput
                        value={proj.url}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            projects: p.projects.map((i) =>
                              i.id === proj.id ? { ...i, url: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Project URL (Optional)"
                      />
                    </div>
                    <TextAreaInput
                      rows={2}
                      value={proj.description}
                      onChange={(e) =>
                        commitChange((p) => ({
                          ...p,
                          projects: p.projects.map((i) =>
                            i.id === proj.id ? { ...i, description: e.target.value } : i
                          ),
                        }))
                      }
                      placeholder="Short project overview..."
                    />
                    <TextAreaInput
                      rows={2}
                      value={proj.achievements}
                      onChange={(e) =>
                        commitChange((p) => ({
                          ...p,
                          projects: p.projects.map((i) =>
                            i.id === proj.id ? { ...i, achievements: e.target.value } : i
                          ),
                        }))
                      }
                      placeholder="Key outcomes or metrics (one per line)..."
                    />
                  </div>
                ))}
              </div>
            )}

            {/* STEP 8: Certifications */}
            {step === 8 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-[#64748B]">List relevant certifications, licenses, or verified credentials.</p>
                  <button
                    type="button"
                    onClick={() =>
                      commitChange((p) => ({
                        ...p,
                        certifications: [
                          ...p.certifications,
                          {
                            id: makeId('cert'),
                            name: '',
                            issuer: '',
                            issueDate: '',
                            expiryDate: '',
                            credentialUrl: '',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-[#6D28D9] text-white"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Certification
                  </button>
                </div>
                {data.certifications.map((cert, idx) => (
                  <div
                    key={cert.id}
                    className="p-4 rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 space-y-3"
                  >
                    <div className="flex justify-between">
                      <span className="text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD]">
                        Certification #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          commitChange((p) => ({
                            ...p,
                            certifications: p.certifications.filter((i) => i.id !== cert.id),
                          }))
                        }
                        className="text-xs font-semibold text-rose-600"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <TextInput
                        value={cert.name}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            certifications: p.certifications.map((i) =>
                              i.id === cert.id ? { ...i, name: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Certification Name"
                      />
                      <TextInput
                        value={cert.issuer}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            certifications: p.certifications.map((i) =>
                              i.id === cert.id ? { ...i, issuer: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Issuing Organization"
                      />
                      <TextInput
                        value={cert.issueDate}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            certifications: p.certifications.map((i) =>
                              i.id === cert.id ? { ...i, issueDate: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Issue Date"
                      />
                      <TextInput
                        value={cert.expiryDate}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            certifications: p.certifications.map((i) =>
                              i.id === cert.id ? { ...i, expiryDate: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Expiry Date (Optional)"
                      />
                    </div>
                    <TextInput
                      value={cert.credentialUrl}
                      onChange={(e) =>
                        commitChange((p) => ({
                          ...p,
                          certifications: p.certifications.map((i) =>
                            i.id === cert.id ? { ...i, credentialUrl: e.target.value } : i
                          ),
                        }))
                      }
                      placeholder="Credential URL (Optional)"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* STEP 9: Additional Sections */}
            {step === 9 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-[#64748B]">
                    Add awards, publications, volunteer work, internships, memberships, training, or licenses.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      commitChange((p) => ({
                        ...p,
                        additional: [
                          ...p.additional,
                          {
                            id: makeId('add'),
                            category: 'Awards',
                            title: '',
                            organization: '',
                            date: '',
                            details: '',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-[#6D28D9] text-white whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Item
                  </button>
                </div>

                {data.additional.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-[#F8F7FF] dark:bg-[#0F0D24] border border-violet-100 dark:border-violet-800/60 space-y-3"
                  >
                    <div className="flex justify-between">
                      <span className="text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD]">
                        Additional Item #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          commitChange((p) => ({
                            ...p,
                            additional: p.additional.filter((i) => i.id !== item.id),
                          }))
                        }
                        className="text-xs font-semibold text-rose-600"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <SelectInput
                        value={item.category}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            additional: p.additional.map((i) =>
                              i.id === item.id
                                ? { ...i, category: e.target.value as AdditionalSectionCategory }
                                : i
                            ),
                          }))
                        }
                      >
                        {ADDITIONAL_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </SelectInput>
                      <TextInput
                        value={item.title}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            additional: p.additional.map((i) =>
                              i.id === item.id ? { ...i, title: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Title / Honor / Paper Name"
                      />
                      <TextInput
                        value={item.organization}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            additional: p.additional.map((i) =>
                              i.id === item.id ? { ...i, organization: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Organization / Journal / Issuer"
                      />
                      <TextInput
                        value={item.date}
                        onChange={(e) =>
                          commitChange((p) => ({
                            ...p,
                            additional: p.additional.map((i) =>
                              i.id === item.id ? { ...i, date: e.target.value } : i
                            ),
                          }))
                        }
                        placeholder="Date / Year"
                      />
                    </div>
                    <TextAreaInput
                      rows={2}
                      value={item.details}
                      onChange={(e) =>
                        commitChange((p) => ({
                          ...p,
                          additional: p.additional.map((i) =>
                            i.id === item.id ? { ...i, details: e.target.value } : i
                          ),
                        }))
                      }
                      placeholder="Short description or key details..."
                    />
                  </div>
                ))}
              </div>
            )}

            {/* STEP 10: Template Selection (8 Live Templates) */}
            {step === 10 && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#64748B]">Accent:</span>
                    {ACCENT_COLORS.map((col) => (
                      <button
                        key={col.hex}
                        type="button"
                        onClick={() =>
                          commitChange((p) => ({ ...p, settings: { ...p.settings, accentColor: col.hex } }))
                        }
                        aria-label={`Set accent to ${col.label}`}
                        title={col.label}
                        className={`w-6 h-6 rounded-full border-2 transition-transform ${
                          data.settings.accentColor === col.hex
                            ? 'scale-115 border-[#F97316]'
                            : 'border-white dark:border-slate-700'
                        }`}
                        style={{ backgroundColor: col.hex }}
                      />
                    ))}
                  </div>
                  <SelectInput
                    aria-label="Text density"
                    value={data.settings.fontSize}
                    onChange={(e) =>
                      commitChange((p) => ({
                        ...p,
                        settings: {
                          ...p.settings,
                          fontSize: e.target.value as 'compact' | 'standard' | 'relaxed',
                        },
                      }))
                    }
                    className="!w-auto py-1.5 text-xs"
                  >
                    <option value="compact">Compact Size</option>
                    <option value="standard">Standard Size</option>
                    <option value="relaxed">Relaxed Size</option>
                  </SelectInput>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {RESUME_TEMPLATES.map((tpl) => {
                    const selected = data.settings.template === tpl.id;
                    const recommended = activeCountryConfig.recommendedTemplates.includes(tpl.id);
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() =>
                          commitChange((p) => ({ ...p, settings: { ...p.settings, template: tpl.id } }))
                        }
                        className={`text-left p-3.5 rounded-2xl border transition-all flex gap-3 items-start ${
                          selected
                            ? 'border-[#6D28D9] bg-[#EDE9FE]/45 dark:bg-[#6D28D9]/20 ring-2 ring-[#6D28D9]/25'
                            : 'border-violet-100 dark:border-violet-800/60 bg-[#F8F7FF] dark:bg-[#0F0D24] hover:border-[#A78BFA]'
                        }`}
                      >
                        <div className="w-[74px] h-[98px] rounded-md overflow-hidden border border-violet-200/80 bg-white shrink-0 relative">
                          <ResumePreview
                            data={{
                              ...data,
                              settings: { ...data.settings, template: tpl.id },
                            }}
                            labels={labels}
                            compactThumb
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-extrabold text-[#1E1B4B] dark:text-white">
                              {tpl.name}
                            </span>
                            {selected && (
                              <span className="w-5 h-5 rounded-full bg-[#6D28D9] text-white flex items-center justify-center shrink-0">
                                <Check className="w-3 h-3" />
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] font-bold text-[#F97316] mt-0.5">
                            {tpl.shortTag} · ATS: {tpl.atsScoreLabel}
                            {recommended ? ' · Recommended' : ''}
                          </p>
                          <p className="text-[11px] text-[#64748B] dark:text-violet-200/80 mt-1 line-clamp-2 leading-relaxed">
                            {tpl.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 11: Section Reorder, Visibility & Quality Checklist */}
            {step === 11 && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <h3 className="text-sm font-extrabold text-[#1E1B4B] dark:text-white">
                    Reorder &amp; Toggle Sections (Drag or Use Arrows)
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    Changes update the live preview and PDF layout immediately.
                  </p>
                  <div className="space-y-2 pt-1">
                    {data.sectionOrder.map((key, idx) => {
                      const visible = data.sectionVisibility[key];
                      return (
                        <div
                          key={key}
                          draggable
                          onDragStart={() => setDragSection(key)}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={() => handleSectionDrop(key)}
                          className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border bg-[#F8F7FF] dark:bg-[#0F0D24] ${
                            dragSection === key
                              ? 'border-[#6D28D9] opacity-60'
                              : 'border-violet-100 dark:border-violet-800/60'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <GripVertical className="w-4 h-4 text-[#64748B] cursor-grab" />
                            <span className="text-xs font-bold text-[#1E1B4B] dark:text-white">
                              {SECTION_FRIENDLY_NAMES[key]}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                commitChange((p) => ({
                                  ...p,
                                  sectionVisibility: { ...p.sectionVisibility, [key]: !visible },
                                }))
                              }
                              aria-label={visible ? `Hide ${key}` : `Show ${key}`}
                              className={`p-1.5 rounded-lg text-xs ${
                                visible
                                  ? 'text-[#6D28D9] dark:text-[#C4B5FD]'
                                  : 'text-slate-400'
                              }`}
                            >
                              {visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                commitChange((p) => ({
                                  ...p,
                                  sectionOrder: moveItem(p.sectionOrder, idx, -1),
                                }))
                              }
                              disabled={idx === 0}
                              aria-label="Move section up"
                              className="p-1.5 rounded-lg hover:bg-violet-100 dark:hover:bg-white/10 disabled:opacity-30"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                commitChange((p) => ({
                                  ...p,
                                  sectionOrder: moveItem(p.sectionOrder, idx, 1),
                                }))
                              }
                              disabled={idx === data.sectionOrder.length - 1}
                              aria-label="Move section down"
                              className="p-1.5 rounded-lg hover:bg-violet-100 dark:hover:bg-white/10 disabled:opacity-30"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-xl border border-violet-100 dark:border-violet-800/60 p-4 space-y-2.5 bg-[#F8F7FF] dark:bg-[#0F0D24]">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-[#1E1B4B] dark:text-white">
                      Resume Quality &amp; ATS Checklist
                    </h3>
                    <span className="text-xs font-extrabold text-[#6D28D9] dark:text-[#C4B5FD] tabular-nums">
                      {passedChecks} / {qualityChecks.length}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#64748B]">
                    Practical completeness checks (no tool can guarantee ATS approval or interviews).
                  </p>
                  <ul className="space-y-1.5">
                    {qualityChecks.map((check) => (
                      <li key={check.id} className="flex items-start gap-2 text-xs">
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            check.passed
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                              : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                          }`}
                        >
                          {check.passed ? <Check className="w-2.5 h-2.5" /> : '!'}
                        </span>
                        <div>
                          <p className="font-bold text-[#1E1B4B] dark:text-white">{check.label}</p>
                          {!check.passed && <p className="text-[#64748B] text-[11px]">{check.tip}</p>}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* STEP 12: Download & Export */}
            {step === 12 && (
              <div className="space-y-4">
                <div className="rounded-xl bg-[#EDE9FE]/55 dark:bg-[#6D28D9]/15 border border-violet-200 dark:border-violet-800/60 p-4 space-y-2">
                  <p className="text-sm font-extrabold text-[#1E1B4B] dark:text-white">
                    Ready to Export ({data.settings.paperSize} · {activeCountryConfig.name})
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-violet-200/85 leading-relaxed">
                    Downloads a real selectable-text PDF generated right inside your browser—no watermarks, no sign-up, and no server uploads.
                  </p>
                  {hasUnicodeScript && (
                    <p className="text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-lg p-2.5">
                      Hindi, Arabic, or Japanese characters detected: use <strong>Print / Save as PDF</strong> so your browser embeds full native Unicode fonts cleanly.
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-extrabold text-white bg-gradient-to-r from-[#FB923C] to-[#EA580C] shadow-orange-cta hover:brightness-105"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download {data.settings.paperSize} PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-bold border border-violet-200 dark:border-violet-700 bg-white dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9]"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print / Save as PDF</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyPlainText}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold border border-violet-200 dark:border-violet-700 bg-[#F8F7FF] dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9]"
                  >
                    {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedText ? 'Copied' : 'Copy Text'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold border border-violet-200 dark:border-violet-700 bg-[#F8F7FF] dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9]"
                  >
                    <FileJson className="w-3.5 h-3.5" />
                    <span>JSON Backup</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => jsonInputRef.current?.click()}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold border border-violet-200 dark:border-violet-700 bg-[#F8F7FF] dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-white hover:border-[#6D28D9] col-span-2 sm:col-span-1"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Restore JSON</span>
                  </button>
                  <input
                    ref={jsonInputRef}
                    type="file"
                    accept=".json,application/json"
                    onChange={handleImportJson}
                    className="hidden"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Step Footer Navigation */}
          <div className="px-5 py-3.5 border-t border-violet-100 dark:border-violet-800/60 bg-[#F8F7FF] dark:bg-[#13102C] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border border-violet-200 dark:border-violet-700 bg-white dark:bg-[#191638] text-[#1E1B4B] dark:text-white disabled:opacity-40 hover:border-[#6D28D9]"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            {step < 12 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(12, s + 1))}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] shadow-purple-cta hover:brightness-105"
              >
                Next: {STEPS[step].shortLabel} <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#FB923C] to-[#EA580C] shadow-orange-cta"
              >
                <Download className="w-4 h-4" /> Download PDF
              </button>
            )}
          </div>
        </div>

        {/* Right Live Preview Panel */}
        <div
          className={`lg:col-span-6 space-y-3 ${
            mobilePane === 'edit' ? 'hidden lg:block' : 'block'
          }`}
        >
          {/* Preview Controls Bar */}
          <div className="rounded-xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 no-print">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPreviewMode('desktop')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold ${
                  previewMode === 'desktop'
                    ? 'bg-[#EDE9FE] text-[#6D28D9] dark:bg-[#6D28D9]/30 dark:text-[#DDD6FE]'
                    : 'text-[#64748B]'
                }`}
              >
                <Laptop className="w-3.5 h-3.5" /> Desktop
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('mobile')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold ${
                  previewMode === 'mobile'
                    ? 'bg-[#EDE9FE] text-[#6D28D9] dark:bg-[#6D28D9]/30 dark:text-[#DDD6FE]'
                    : 'text-[#64748B]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" /> Mobile
              </button>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-xs font-bold text-[#1E1B4B] dark:text-violet-100 tabular-nums">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.1).toFixed(2))))}
                  aria-label="Zoom out"
                  className="w-6 h-6 rounded-md border border-violet-200 dark:border-violet-700 flex items-center justify-center"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-10 text-center">{Math.round(zoom * 100)}%</span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.15, Number((z + 0.1).toFixed(2))))}
                  aria-label="Zoom in"
                  className="w-6 h-6 rounded-md border border-violet-200 dark:border-violet-700 flex items-center justify-center"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              <div className="hidden sm:flex items-center gap-1 text-xs text-[#64748B] tabular-nums">
                <span>Page</span>
                {Array.from({ length: estimatedPages }, (_, i) => i + 1).map((pNum) => (
                  <button
                    key={pNum}
                    type="button"
                    onClick={() => scrollPreviewToPage(pNum)}
                    className={`w-6 h-6 rounded-full text-[11px] font-bold ${
                      previewPage === pNum
                        ? 'bg-[#6D28D9] text-white'
                        : 'bg-[#F8F7FF] dark:bg-[#0F0D24] text-[#64748B] border border-violet-200 dark:border-violet-700'
                    }`}
                  >
                    {pNum}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Scrollable Preview Frame */}
          <div
            ref={previewScrollRef}
            className="rounded-2xl bg-[#EDE9FE]/55 dark:bg-[#13102C] border border-violet-200/80 dark:border-violet-800/60 p-4 sm:p-5 overflow-auto max-h-[820px]"
          >
            <div style={{ minHeight: `${Math.round(880 * zoom)}px` }}>
              <ResumePreview
                data={data}
                labels={labels}
                zoom={zoom}
                previewMode={previewMode}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

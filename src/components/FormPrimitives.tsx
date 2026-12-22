import { useState, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { Check, Copy, Download, Printer, RotateCcw } from 'lucide-react';
import { copyToClipboard } from '../utils/exportUtils';

export const inputBaseClasses =
  'w-full rounded-xl border border-violet-200 dark:border-violet-800/80 bg-white dark:bg-[#0F0D24] px-3.5 py-2.5 text-sm text-[#1E1B4B] dark:text-[#F5F3FF] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#6D28D9] dark:focus:border-[#A78BFA] focus:outline-none transition-colors';

interface FieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}

export function FormField({ label, htmlFor, required, hint, error, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={htmlFor}
          className="block text-xs font-semibold text-[#172033] dark:text-slate-200"
        >
          {label}
          {required && <span className="text-rose-600 dark:text-rose-400 ml-0.5">*</span>}
        </label>
        {hint && <span className="text-[11px] text-[#64748B] dark:text-slate-400">{hint}</span>}
      </div>
      {children}
      {error && (
        <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  const { className = '', ...rest } = props;
  return <input {...rest} className={`${inputBaseClasses} ${className}`} />;
}

export function TextAreaInput(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const { className = '', ...rest } = props;
  return <textarea {...rest} className={`${inputBaseClasses} resize-y ${className}`} />;
}

export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) {
  const { className = '', children, ...rest } = props;
  return (
    <select {...rest} className={`${inputBaseClasses} ${className}`}>
      {children}
    </select>
  );
}

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export function CopyActionButton({ text, label = 'Copy', className = '' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={!text}
      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-[#172033] dark:text-[#F8FAFC] hover:border-[#6D4AFF] dark:hover:border-[#A78BFA] disabled:opacity-40 transition-colors whitespace-nowrap ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

interface ActionBarProps {
  onCopyText?: string;
  onDownloadPdf?: () => void;
  onDownloadTxt?: () => void;
  onDownloadCsv?: () => void;
  onPrint?: () => void;
  onReset?: () => void;
}

export function DocumentActionBar({
  onCopyText,
  onDownloadPdf,
  onDownloadTxt,
  onDownloadCsv,
  onPrint,
  onReset,
}: ActionBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 no-print">
      {onCopyText !== undefined && <CopyActionButton text={onCopyText} label="Copy Text" />}
      {onDownloadPdf && (
        <button
          type="button"
          onClick={onDownloadPdf}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white shadow-purple-cta hover:brightness-105 transition whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download PDF</span>
        </button>
      )}
      {onDownloadTxt && (
        <button
          type="button"
          onClick={onDownloadTxt}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-[#172033] dark:text-[#F8FAFC] hover:border-[#6D4AFF] dark:hover:border-[#A78BFA] transition-colors whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" />
          <span>TXT</span>
        </button>
      )}
      {onDownloadCsv && (
        <button
          type="button"
          onClick={onDownloadCsv}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-[#172033] dark:text-[#F8FAFC] hover:border-[#6D4AFF] dark:hover:border-[#A78BFA] transition-colors whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" />
          <span>CSV</span>
        </button>
      )}
      {onPrint && (
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-[#172033] dark:text-[#F8FAFC] hover:border-[#6D4AFF] dark:hover:border-[#A78BFA] transition-colors whitespace-nowrap"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print</span>
        </button>
      )}
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#64748B] hover:text-rose-600 dark:hover:text-rose-400 transition-colors whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      )}
    </div>
  );
}

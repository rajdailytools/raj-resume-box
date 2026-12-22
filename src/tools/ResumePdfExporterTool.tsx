import { useMemo, useState } from 'react';
import { DocumentActionBar, FormField, SelectInput, TextAreaInput, TextInput } from '../components/FormPrimitives';
import { downloadStructuredPdf, type PdfBlock } from '../utils/exportUtils';

const SAMPLE_TEXT = `SUMMARY
Detail-oriented Software Engineer with 4+ years building reliable web applications using React, TypeScript, and Node.js.

EXPERIENCE
Software Engineer — Horizon Cloud Systems (2022 – Present)
- Built reusable UI component libraries across 3 customer-facing web apps, cutting QA regressions by 28%.
- Optimized API caching and bundle splitting, lowering page load times from 2.8s to 1.2s.

EDUCATION
B.E. in Computer Engineering — Pune University (2018 – 2022)

SKILLS
TypeScript, React, Tailwind CSS, Node.js, PostgreSQL, REST APIs, Git, Playwright`;

function parseBlocks(raw: string): PdfBlock[] {
  const lines = raw.split('\n');
  const blocks: PdfBlock[] = [];
  let current: PdfBlock = {};

  const flush = () => {
    if (current.heading || current.body || (current.bullets && current.bullets.length > 0)) {
      blocks.push(current);
      current = {};
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const isHeading =
      trimmed.length <= 36 &&
      /^[A-Z][A-Z0-9\s&/-]+$/.test(trimmed) &&
      !trimmed.startsWith('-');

    if (isHeading) {
      flush();
      current.heading = trimmed;
    } else if (/^[-•*]\s+/.test(trimmed)) {
      if (!current.bullets) current.bullets = [];
      current.bullets.push(trimmed.replace(/^[-•*]\s+/, ''));
    } else if (current.body) {
      current.body += `\n${trimmed}`;
    } else {
      current.body = trimmed;
    }
  }
  flush();
  return blocks;
}

export function ResumePdfExporterTool() {
  const [fullName, setFullName] = useState('Priya Deshmukh');
  const [subtitle, setSubtitle] = useState('Software Engineer');
  const [contact, setContact] = useState('priya@example.com · +91 98XXX XXXXX · Pune, India');
  const [accentHex, setAccentHex] = useState('#6D28D9');
  const [filename, setFilename] = useState('priya-deshmukh-resume.pdf');
  const [content, setContent] = useState(SAMPLE_TEXT);

  const blocks = useMemo(() => parseBlocks(content), [content]);

  const handleExport = () => {
    downloadStructuredPdf({
      title: fullName || 'Resume',
      subtitle,
      contactLine: contact,
      accentHex,
      blocks,
      filename: filename || 'resume.pdf',
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 space-y-4 shadow-soft-purple no-print">
        <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
          Document Header &amp; Source Text
        </h2>

        <FormField label="Full Name" htmlFor="pdf-name">
          <TextInput id="pdf-name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
        </FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Role / Title" htmlFor="pdf-title">
            <TextInput id="pdf-title" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
          </FormField>
          <FormField label="Accent Color" htmlFor="pdf-accent">
            <SelectInput id="pdf-accent" value={accentHex} onChange={(e) => setAccentHex(e.target.value)}>
              <option value="#6D28D9">Royal Purple</option>
              <option value="#1E1B4B">Deep Indigo</option>
              <option value="#EA580C">Premium Orange</option>
              <option value="#0F766E">Slate Teal</option>
              <option value="#111827">Classic Black</option>
            </SelectInput>
          </FormField>
        </div>
        <FormField label="Contact Line" htmlFor="pdf-contact">
          <TextInput id="pdf-contact" value={contact} onChange={(e) => setContact(e.target.value)} />
        </FormField>
        <FormField label="Output PDF File Name" htmlFor="pdf-file">
          <TextInput id="pdf-file" value={filename} onChange={(e) => setFilename(e.target.value)} />
        </FormField>
        <FormField
          label="Resume Body"
          htmlFor="pdf-body"
          hint="ALL-CAPS = Heading · - = Bullet"
        >
          <TextAreaInput id="pdf-body" rows={13} value={content} onChange={(e) => setContent(e.target.value)} />
        </FormField>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3 no-print">
          <span className="text-xs font-bold text-[#64748B] dark:text-violet-300/80">
            Selectable Vector PDF Preview ({blocks.length} sections)
          </span>
          <DocumentActionBar
            onCopyText={`${fullName}\n${subtitle}\n${contact}\n\n${content}`}
            onDownloadPdf={handleExport}
            onPrint={() => window.print()}
            onReset={() => setContent(SAMPLE_TEXT)}
          />
        </div>

        <article className="print-only-container rounded-2xl bg-white text-[#1E1B4B] border border-violet-200/80 shadow-xl p-7 sm:p-10 space-y-5">
          <div className="pb-4 border-b-2" style={{ borderColor: accentHex }}>
            <h3 className="text-2xl font-extrabold" style={{ color: accentHex }}>
              {fullName || 'Your Name'}
            </h3>
            {subtitle && <p className="text-sm font-semibold text-slate-700 mt-0.5">{subtitle}</p>}
            {contact && <p className="text-xs text-slate-500 mt-1.5">{contact}</p>}
          </div>

          {blocks.map((block, idx) => (
            <section key={idx} className="space-y-1.5">
              {block.heading && (
                <h4
                  style={{ color: accentHex }}
                  className="text-xs font-extrabold uppercase tracking-wider border-b border-slate-200 pb-1"
                >
                  {block.heading}
                </h4>
              )}
              {block.body && (
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {block.body}
                </p>
              )}
              {block.bullets && block.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {block.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}

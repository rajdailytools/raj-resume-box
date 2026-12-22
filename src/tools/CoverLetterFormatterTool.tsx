import { useState } from 'react';
import { DocumentActionBar, FormField, SelectInput, TextAreaInput, TextInput } from '../components/FormPrimitives';
import { downloadPlainLetterPdf, downloadTextFile } from '../utils/exportUtils';

type HeaderStyle = 'royal-band' | 'classic-rule' | 'minimal';

const DEFAULT_BODY = `Dear Hiring Manager,

I am writing to express my interest in the Product Marketing Manager opening at your organization. Over the past four years, I have planned B2B product launches, customer messaging frameworks, and sales enablement campaigns that helped grow qualified pipeline across SaaS markets.

In my current role, I partnered closely with Product and Engineering teams to reposition our onboarding tier—lifting self-serve activation while keeping acquisition costs disciplined. I bring a practical balance of analytical rigor, crisp writing, and cross-functional execution.

Thank you for reviewing my application. I have attached my resume for your consideration and would welcome the opportunity to discuss how my background can contribute to your team.

Sincerely,`;

export function CoverLetterFormatterTool() {
  const [senderName, setSenderName] = useState('Ananya Kapoor');
  const [senderTitle, setSenderTitle] = useState('Product Marketing Manager');
  const [senderContact, setSenderContact] = useState('ananya.kapoor@example.com · +91 98XXX XXXXX · Mumbai, India');
  const [dateStr, setDateStr] = useState('December 2026');
  const [recipientBlock, setRecipientBlock] = useState('Hiring Team\nAcme Software Pvt. Ltd.');
  const [body, setBody] = useState(DEFAULT_BODY);
  const [style, setStyle] = useState<HeaderStyle>('royal-band');
  const [accent, setAccent] = useState('#6D28D9');

  const wordCount = body.trim() ? body.trim().split(/\s+/).length : 0;
  const fullPlainText = [
    senderName,
    senderTitle,
    senderContact,
    '',
    dateStr,
    recipientBlock,
    '',
    body,
    '',
    senderName,
  ].join('\n');

  const handleDownloadPdf = () => {
    downloadPlainLetterPdf(
      `${senderName} — ${senderTitle}`,
      `${senderContact}\n\n${dateStr}\n${recipientBlock}\n\n${body}\n\n${senderName}`,
      `${(senderName || 'cover-letter').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-formatted.pdf`
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 space-y-4 shadow-soft-purple no-print">
        <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
          Letterhead &amp; Draft Settings
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Header Style" htmlFor="clf-style">
            <SelectInput id="clf-style" value={style} onChange={(e) => setStyle(e.target.value as HeaderStyle)}>
              <option value="royal-band">Bold Color Band</option>
              <option value="classic-rule">Classic Ruled</option>
              <option value="minimal">Clean Minimal</option>
            </SelectInput>
          </FormField>
          <FormField label="Accent Color" htmlFor="clf-accent">
            <SelectInput id="clf-accent" value={accent} onChange={(e) => setAccent(e.target.value)}>
              <option value="#6D28D9">Royal Purple</option>
              <option value="#1E1B4B">Deep Indigo</option>
              <option value="#EA580C">Premium Orange</option>
              <option value="#0F766E">Slate Teal</option>
            </SelectInput>
          </FormField>
        </div>

        <FormField label="Full Name" htmlFor="clf-name">
          <TextInput id="clf-name" value={senderName} onChange={(e) => setSenderName(e.target.value)} />
        </FormField>
        <FormField label="Role / Headline" htmlFor="clf-title">
          <TextInput id="clf-title" value={senderTitle} onChange={(e) => setSenderTitle(e.target.value)} />
        </FormField>
        <FormField label="Contact Line" htmlFor="clf-contact">
          <TextInput id="clf-contact" value={senderContact} onChange={(e) => setSenderContact(e.target.value)} />
        </FormField>
        <FormField label="Date" htmlFor="clf-date">
          <TextInput id="clf-date" value={dateStr} onChange={(e) => setDateStr(e.target.value)} />
        </FormField>
        <FormField label="Recipient Block" htmlFor="clf-rec">
          <TextAreaInput id="clf-rec" rows={2} value={recipientBlock} onChange={(e) => setRecipientBlock(e.target.value)} />
        </FormField>
        <FormField label="Cover Letter Body" htmlFor="clf-body" hint={`${wordCount} words`}>
          <TextAreaInput id="clf-body" rows={9} value={body} onChange={(e) => setBody(e.target.value)} />
        </FormField>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3 no-print">
          <span className="text-xs font-bold text-[#64748B] dark:text-violet-300/80 tabular-nums">
            {wordCount} words &middot; Ideal range: 250–380 words
          </span>
          <DocumentActionBar
            onCopyText={fullPlainText}
            onDownloadPdf={handleDownloadPdf}
            onDownloadTxt={() => downloadTextFile('formatted-cover-letter.txt', fullPlainText)}
            onPrint={() => window.print()}
            onReset={() => setBody(DEFAULT_BODY)}
          />
        </div>

        <article className="print-only-container rounded-2xl bg-white text-[#1E1B4B] border border-violet-200/80 shadow-xl overflow-hidden">
          {style === 'royal-band' && (
            <div style={{ backgroundColor: accent }} className="px-8 py-6 text-white">
              <h3 className="text-2xl font-extrabold">{senderName || 'Your Name'}</h3>
              <p className="text-sm font-semibold text-white/90 mt-0.5">{senderTitle}</p>
              <p className="text-xs text-white/80 mt-2">{senderContact}</p>
            </div>
          )}

          <div className="p-8 sm:p-10 space-y-5">
            {style === 'classic-rule' && (
              <div className="pb-4 border-b-2" style={{ borderColor: accent }}>
                <h3 className="text-2xl font-extrabold" style={{ color: accent }}>
                  {senderName || 'Your Name'}
                </h3>
                <p className="text-sm font-semibold text-slate-700 mt-0.5">{senderTitle}</p>
                <p className="text-xs text-slate-500 mt-1.5">{senderContact}</p>
              </div>
            )}

            {style === 'minimal' && (
              <div className="pb-3 border-b border-slate-200">
                <h3 className="text-xl font-bold text-[#1E1B4B]">{senderName || 'Your Name'}</h3>
                <p className="text-xs text-slate-600 mt-1">
                  {senderTitle} &middot; {senderContact}
                </p>
              </div>
            )}

            <div className="text-xs sm:text-sm text-slate-600 space-y-1">
              <p className="font-semibold text-[#1E1B4B]">{dateStr}</p>
              <p className="whitespace-pre-line">{recipientBlock}</p>
            </div>

            <div className="text-sm leading-7 text-slate-800 whitespace-pre-line">
              {body}
            </div>

            <p className="pt-2 text-sm font-bold text-[#1E1B4B]">{senderName || 'Your Name'}</p>
          </div>
        </article>
      </div>
    </div>
  );
}

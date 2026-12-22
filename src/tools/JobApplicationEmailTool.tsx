import { useState } from 'react';
import { Mail } from 'lucide-react';
import { CopyActionButton, DocumentActionBar, FormField, SelectInput, TextInput } from '../components/FormPrimitives';
import { downloadTextFile } from '../utils/exportUtils';

type Scenario = 'application' | 'referral' | 'cold' | 'followup';

export function JobApplicationEmailTool() {
  const [name, setName] = useState('Rahul Nair');
  const [role, setRole] = useState('Frontend Engineer');
  const [company, setCompany] = useState('Nimbus Labs');
  const [recipient, setRecipient] = useState('');
  const [scenario, setScenario] = useState<Scenario>('application');
  const [referrer, setReferrer] = useState('Priya Sharma');
  const [strengths, setStrengths] = useState('React, TypeScript, and accessible UI architecture');
  const [highlight, setHighlight] = useState('reduced bundle load time by 32% on our core SaaS dashboard');
  const [portfolioUrl, setPortfolioUrl] = useState('https://linkedin.com/in/yourprofile');
  const [email, setEmail] = useState('rahul.nair@example.com');
  const [phone, setPhone] = useState('+91 98XXX XXXXX');

  const greeting = recipient.trim() ? `Dear ${recipient.trim()},` : 'Dear Hiring Team,';

  const subject =
    scenario === 'referral'
      ? `Referred by ${referrer || 'a colleague'} — ${role} Application (${name})`
      : scenario === 'followup'
        ? `Following up: ${role} Application — ${name}`
        : scenario === 'cold'
          ? `${role} Inquiry — ${name} (${strengths.split(',')[0]?.trim() || 'Specialist'})`
          : `Application: ${role} — ${name}`;

  const body =
    scenario === 'referral'
      ? `${greeting}

${referrer || 'A mutual colleague'} suggested I reach out regarding the ${role} opening at ${company}. I have focused on ${strengths}, and recently ${highlight}.

I have attached my resume PDF for your review${portfolioUrl ? ` and included my profile link below` : ''}. I would appreciate the opportunity to speak briefly about how I can contribute to your team.

Best regards,
${name}
${email}${phone ? ` | ${phone}` : ''}${portfolioUrl ? `\n${portfolioUrl}` : ''}`
      : scenario === 'followup'
        ? `${greeting}

I hope your week is going well. I am following up on my application for the ${role} role at ${company}. I remain very interested in the team and believe my background in ${strengths}—including where I ${highlight}—aligns closely with your goals.

Please let me know if I can share any additional work samples or schedule a brief conversation. Thank you for your time and consideration.

Best regards,
${name}
${email}${phone ? ` | ${phone}` : ''}`
        : scenario === 'cold'
          ? `${greeting}

I have been following ${company}'s work closely and wanted to introduce myself in case you are exploring talent for upcoming ${role} needs. I specialize in ${strengths} and recently ${highlight}.

I have attached my resume for reference${portfolioUrl ? ` along with my portfolio link` : ''}. If it makes sense to connect, I would welcome a quick 15-minute conversation.

Warm regards,
${name}
${email}${phone ? ` | ${phone}` : ''}${portfolioUrl ? `\n${portfolioUrl}` : ''}`
          : `${greeting}

I am excited to submit my application for the ${role} position at ${company}. My experience centers on ${strengths}, and in my recent work I ${highlight}.

I have attached my resume PDF for your consideration${portfolioUrl ? ` and shared my profile link below` : ''}. Thank you for reviewing my application—I look forward to the opportunity to discuss how I can support ${company}'s roadmap.

Sincerely,
${name}
${email}${phone ? ` | ${phone}` : ''}${portfolioUrl ? `\n${portfolioUrl}` : ''}`;

  const fullText = `Subject: ${subject}\n\n${body}`;
  const mailtoHref = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-5 sm:p-6 space-y-4 shadow-soft-purple">
        <h2 className="text-base font-extrabold text-[#1E1B4B] dark:text-white">
          Email Details
        </h2>

        <FormField label="Email Scenario" htmlFor="jae-scenario">
          <SelectInput id="jae-scenario" value={scenario} onChange={(e) => setScenario(e.target.value as Scenario)}>
            <option value="application">Standard Job Application</option>
            <option value="referral">Referral Introduction</option>
            <option value="cold">Cold Recruiter / Team Outreach</option>
            <option value="followup">Application Status Follow-Up</option>
          </SelectInput>
        </FormField>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Your Name" htmlFor="jae-name">
            <TextInput id="jae-name" value={name} onChange={(e) => setName(e.target.value)} />
          </FormField>
          <FormField label="Target Role" htmlFor="jae-role">
            <TextInput id="jae-role" value={role} onChange={(e) => setRole(e.target.value)} />
          </FormField>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Company" htmlFor="jae-company">
            <TextInput id="jae-company" value={company} onChange={(e) => setCompany(e.target.value)} />
          </FormField>
          <FormField label="Recipient (optional)" htmlFor="jae-rec">
            <TextInput id="jae-rec" value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Hiring Team" />
          </FormField>
        </div>

        {scenario === 'referral' && (
          <FormField label="Referrer Name" htmlFor="jae-ref">
            <TextInput id="jae-ref" value={referrer} onChange={(e) => setReferrer(e.target.value)} />
          </FormField>
        )}

        <FormField label="Core Strengths" htmlFor="jae-str">
          <TextInput id="jae-str" value={strengths} onChange={(e) => setStrengths(e.target.value)} />
        </FormField>
        <FormField label="One Standout Highlight" htmlFor="jae-hl">
          <TextInput id="jae-hl" value={highlight} onChange={(e) => setHighlight(e.target.value)} />
        </FormField>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Your Email" htmlFor="jae-email">
            <TextInput id="jae-email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </FormField>
          <FormField label="Phone" htmlFor="jae-phone">
            <TextInput id="jae-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </FormField>
        </div>
        <FormField label="Portfolio or LinkedIn URL" htmlFor="jae-url">
          <TextInput id="jae-url" value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} />
        </FormField>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <CopyActionButton text={subject} label="Copy Subject" />
            <DocumentActionBar
              onCopyText={fullText}
              onDownloadTxt={() => downloadTextFile('job-application-email.txt', fullText)}
            />
          </div>
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#FB923C] to-[#EA580C] shadow-orange-cta hover:brightness-105 transition whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Open in Email App</span>
          </a>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-6 sm:p-8 shadow-soft-purple space-y-4">
          <div className="pb-3 border-b border-violet-100 dark:border-violet-800/60">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
              Subject Line
            </span>
            <p className="mt-1 text-sm sm:text-base font-bold text-[#1E1B4B] dark:text-white">
              {subject}
            </p>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-[#1E1B4B] dark:text-violet-100">
            {body}
          </pre>
        </div>
      </div>
    </div>
  );
}

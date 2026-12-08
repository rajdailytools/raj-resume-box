import { useMemo, useState } from 'react';
import { Check, Download, Layers, Plus, RotateCcw } from 'lucide-react';
import { CopyActionButton, FormField, SelectInput, TextInput } from '../components/FormPrimitives';
import { downloadTextFile } from '../utils/exportUtils';

interface ProfessionSkillSet {
  label: string;
  technical: string[];
  tools: string[];
  soft: string[];
}

const PROFESSION_CATALOG: Record<string, ProfessionSkillSet> = {
  'software-engineer': {
    label: 'Software Engineer',
    technical: [
      'TypeScript', 'JavaScript', 'React', 'Node.js', 'Python', 'REST APIs',
      'SQL & Database Design', 'System Architecture', 'Automated Testing', 'CI/CD Pipelines',
    ],
    tools: ['Git & GitHub', 'Docker', 'PostgreSQL', 'AWS', 'VS Code', 'Jira', 'Linux'],
    soft: ['Code Review', 'Technical Documentation', 'Agile Collaboration', 'Debugging & Problem Solving'],
  },
  'data-analyst': {
    label: 'Data Analyst',
    technical: [
      'SQL Querying', 'Data Cleaning', 'Statistical Analysis', 'A/B Testing',
      'Cohort & Funnel Analysis', 'Forecasting', 'KPI Reporting', 'Data Modeling',
    ],
    tools: ['Python (Pandas)', 'Microsoft Excel', 'Power BI', 'Tableau', 'PostgreSQL', 'BigQuery'],
    soft: ['Executive Storytelling', 'Stakeholder Alignment', 'Business Acumen', 'Attention to Detail'],
  },
  'product-manager': {
    label: 'Product Manager',
    technical: [
      'Product Strategy', 'Roadmap Prioritization', 'User Discovery', 'PRD Writing',
      'Pricing & Packaging', 'Go-To-Market Planning', 'Experimentation', 'Backlog Management',
    ],
    tools: ['Jira', 'Figma', 'Amplitude / Mixpanel', 'SQL', 'Notion', 'Confluence', 'Linear'],
    soft: ['Cross-Functional Leadership', 'Stakeholder Negotiation', 'Customer Empathy', 'Decision Making'],
  },
  'digital-marketer': {
    label: 'Digital Marketing Specialist',
    technical: [
      'Technical & On-Page SEO', 'Paid Search (SEM)', 'Content Strategy', 'Conversion Rate Optimization',
      'Lifecycle Email Marketing', 'Campaign Attribution', 'Keyword Research', 'Lead Generation',
    ],
    tools: ['Google Analytics 4', 'Google Search Console', 'Google Ads', 'HubSpot', 'Ahrefs / SEMrush', 'Meta Ads'],
    soft: ['Editorial Judgment', 'Analytical Thinking', 'Budget Ownership', 'Cross-Team Communication'],
  },
  'ui-ux-designer': {
    label: 'UI/UX Designer',
    technical: [
      'Interaction Design', 'Wireframing & Prototyping', 'Design Systems', 'Usability Testing',
      'Information Architecture', 'WCAG Accessibility', 'Responsive Web Design', 'User Flows',
    ],
    tools: ['Figma', 'FigJam', 'Maze', 'Adobe Creative Suite', 'HTML/CSS Basics', 'Storybook'],
    soft: ['Design Critique', 'User Advocacy', 'Visual Hierarchy', 'Developer Handoff'],
  },
  'financial-analyst': {
    label: 'Financial Analyst',
    technical: [
      'Financial Modeling', 'FP&A Budgeting', 'Variance Analysis', 'Valuation (DCF)',
      'Cash Flow Forecasting', 'GAAP / IFRS Reporting', 'Cost Accounting', 'Risk Assessment',
    ],
    tools: ['Microsoft Excel (VBA/Pivot)', 'Power BI', 'SAP / NetSuite', 'SQL', 'Bloomberg Terminal', 'QuickBooks'],
    soft: ['Executive Presentations', 'Analytical Rigor', 'Regulatory Integrity', 'Cross-Department Partnering'],
  },
  'human-resources': {
    label: 'Human Resources Specialist',
    technical: [
      'Full-Cycle Recruiting', 'Onboarding Operations', 'Performance Management', 'Compensation Benchmarking',
      'HR Compliance & Policy', 'Employee Relations', 'Workforce Planning', 'Learning & Development',
    ],
    tools: ['Workday', 'Greenhouse / Lever', 'LinkedIn Recruiter', 'BambooHR', 'Excel People Analytics'],
    soft: ['Conflict Resolution', 'Confidentiality', 'Active Listening', 'Organizational Empathy'],
  },
  'business-analyst': {
    label: 'Business Analyst',
    technical: [
      'Requirements Gathering', 'Process Mapping (BPMN)', 'Gap Analysis', 'User Acceptance Testing (UAT)',
      'Functional Specifications', 'KPI Definition', 'Change Management', 'Data Reconciliation',
    ],
    tools: ['SQL', 'Microsoft Excel', 'Jira', 'Confluence', 'Power BI', 'Lucidchart / Visio'],
    soft: ['Stakeholder Facilitation', 'Structured Problem Solving', 'Clear Writing', 'Workshop Leadership'],
  },
  'cybersecurity-analyst': {
    label: 'Cybersecurity Analyst',
    technical: [
      'Vulnerability Assessment', 'Incident Response', 'Threat Hunting', 'Identity & Access Management',
      'Network Security', 'Cloud Security Posture', 'ISO 27001 / SOC 2 Compliance', 'Log Analysis',
    ],
    tools: ['Splunk / SIEM', 'Wireshark', 'Nmap', 'Burp Suite', 'AWS Security Hub', 'Linux CLI'],
    soft: ['Calm Under Pressure', 'Risk Communication', 'Documentation Discipline', 'Continuous Learning'],
  },
  'project-manager': {
    label: 'Project Manager',
    technical: [
      'Project Scheduling', 'Risk & Issue Management', 'Budget & Resource Allocation', 'Agile & Scrum Delivery',
      'Milestone Governance', 'Vendor Coordination', 'Scope Control', 'Status Reporting',
    ],
    tools: ['Jira', 'Asana', 'MS Project', 'Smartsheet', 'Confluence', 'Slack', 'Excel'],
    soft: ['Executive Communication', 'Accountability', 'Conflict De-escalation', 'Team Alignment'],
  },
  'sales-executive': {
    label: 'Sales & Account Executive',
    technical: [
      'B2B Pipeline Generation', 'Discovery & Solution Selling', 'Contract Negotiation', 'Account Expansion',
      'Sales Forecasting', 'Territory Planning', 'RFP Responses', 'Renewal Management',
    ],
    tools: ['Salesforce CRM', 'HubSpot CRM', 'LinkedIn Sales Navigator', 'Gong', 'Excel / Sheets'],
    soft: ['Consultative Listening', 'Relationship Building', 'Objection Handling', 'Resilience'],
  },
  'mechanical-engineer': {
    label: 'Mechanical Engineer',
    technical: [
      '3D CAD Modeling', 'GD&T Standards', 'Finite Element Analysis (FEA)', 'Design for Manufacturability',
      'Thermal & Fluid Analysis', 'Prototype Testing', 'Root Cause Analysis', 'BOM Management',
    ],
    tools: ['SolidWorks', 'AutoCAD', 'ANSYS', 'MATLAB', 'CATIA', 'PLM Software'],
    soft: ['Cross-Plant Collaboration', 'Safety Mindset', 'Precision Documentation', 'Supplier Communication'],
  },
  'content-writer': {
    label: 'Content & Technical Writer',
    technical: [
      'Long-Form Editorial Writing', 'SEO Content Optimization', 'Technical Documentation', 'Copyediting',
      'Content Audits', 'Style Guide Governance', 'Case Study Writing', 'UX Microcopy',
    ],
    tools: ['Google Docs', 'WordPress / CMS', 'Markdown', 'Ahrefs', 'Notion', 'Grammarly'],
    soft: ['Research Discipline', 'Audience Empathy', 'Deadline Reliability', 'Subject-Matter Interviewing'],
  },
  healthcare: {
    label: 'Healthcare & Nursing Professional',
    technical: [
      'Patient Care Planning', 'Clinical Documentation', 'Triage & Vital Assessment', 'Infection Control',
      'Medication Administration', 'HIPAA / Patient Privacy', 'Quality Audits', 'Care Coordination',
    ],
    tools: ['Epic / Cerner EHR', 'Clinical Scheduling Systems', 'Telehealth Platforms', 'Compliance Logs'],
    soft: ['Compassionate Communication', 'Teamwork Under Pressure', 'Attention to Safety', 'Patient Advocacy'],
  },
};

type FormatStyle = 'categorized' | 'inline' | 'bullets';

export function ResumeSkillsTool() {
  const [professionKey, setProfessionKey] = useState<string>('software-engineer');
  const [customSkill, setCustomSkill] = useState('');
  const [formatStyle, setFormatStyle] = useState<FormatStyle>('categorized');
  const [selected, setSelected] = useState<string[]>(() => [
    ...PROFESSION_CATALOG['software-engineer'].technical.slice(0, 5),
    ...PROFESSION_CATALOG['software-engineer'].tools.slice(0, 4),
    ...PROFESSION_CATALOG['software-engineer'].soft.slice(0, 2),
  ]);

  const currentSet = PROFESSION_CATALOG[professionKey];

  const handleProfessionChange = (key: string) => {
    setProfessionKey(key);
    const next = PROFESSION_CATALOG[key];
    setSelected([
      ...next.technical.slice(0, 5),
      ...next.tools.slice(0, 3),
      ...next.soft.slice(0, 2),
    ]);
  };

  const toggleSkill = (skill: string) => {
    setSelected((prev) =>
      prev.includes(skill) ? prev.filter((item) => item !== skill) : [...prev, skill]
    );
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customSkill.trim();
    if (!cleaned) return;
    if (!selected.includes(cleaned)) {
      setSelected((prev) => [...prev, cleaned]);
    }
    setCustomSkill('');
  };

  const formattedOutput = useMemo(() => {
    if (selected.length === 0) return '';
    if (formatStyle === 'inline') {
      return selected.join(', ');
    }
    if (formatStyle === 'bullets') {
      return selected.map((s) => `• ${s}`).join('\n');
    }

    const tech = selected.filter((s) => currentSet.technical.includes(s));
    const tools = selected.filter((s) => currentSet.tools.includes(s));
    const soft = selected.filter((s) => currentSet.soft.includes(s));
    const custom = selected.filter(
      (s) =>
        !currentSet.technical.includes(s) &&
        !currentSet.tools.includes(s) &&
        !currentSet.soft.includes(s)
    );

    const blocks: string[] = [];
    if (tech.length > 0) blocks.push(`Core Technical Skills: ${tech.join(', ')}`);
    if (tools.length > 0) blocks.push(`Tools & Platforms: ${tools.join(', ')}`);
    if (soft.length > 0) blocks.push(`Workplace Competencies: ${soft.join(', ')}`);
    if (custom.length > 0) blocks.push(`Additional Skills: ${custom.join(', ')}`);
    return blocks.join('\n');
  }, [selected, formatStyle, currentSet]);

  const handleExportCsv = () => {
    if (selected.length === 0) return;
    const rows = [
      'Skill,Category',
      ...selected.map((skill) => {
        const cat = currentSet.technical.includes(skill)
          ? 'Technical'
          : currentSet.tools.includes(skill)
            ? 'Tools & Software'
            : currentSet.soft.includes(skill)
              ? 'Workplace'
              : 'Custom';
        return `"${skill.replace(/"/g, '""')}","${cat}"`;
      }),
    ];
    downloadTextFile(`${professionKey}-skills.csv`, rows.join('\n'), 'text/csv;charset=utf-8');
  };

  const renderGroup = (title: string, items: string[]) => (
    <div className="space-y-2.5">
      <h3 className="text-xs font-bold text-[#64748B] dark:text-slate-400">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((skill) => {
          const active = selected.includes(skill);
          return (
            <button
              key={skill}
              type="button"
              onClick={() => toggleSkill(skill)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                active
                  ? 'bg-[#172554] dark:bg-[#6D4AFF] text-white border-[#172554] dark:border-[#6D4AFF]'
                  : 'bg-white dark:bg-[#0B1220] text-[#172033] dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-[#6D4AFF]'
              }`}
            >
              {active && <Check className="w-3.5 h-3.5" />}
              <span>{skill}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Select Profession" htmlFor="sk-prof">
            <SelectInput
              id="sk-prof"
              value={professionKey}
              onChange={(e) => handleProfessionChange(e.target.value)}
            >
              {Object.entries(PROFESSION_CATALOG).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              ))}
            </SelectInput>
          </FormField>

          <form onSubmit={handleAddCustom} className="space-y-1.5">
            <label
              htmlFor="sk-custom"
              className="block text-xs font-semibold text-[#172033] dark:text-slate-200"
            >
              Add Custom Skill
            </label>
            <div className="flex gap-2">
              <TextInput
                id="sk-custom"
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                placeholder="e.g. GraphQL, Six Sigma"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-3.5 rounded-lg text-xs font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95 shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </form>
        </div>

        <div className="space-y-5 pt-2 border-t border-slate-100 dark:border-slate-800">
          {renderGroup('Core Technical / Hard Skills', currentSet.technical)}
          {renderGroup('Software, Tools & Platforms', currentSet.tools)}
          {renderGroup('Workplace & Leadership Skills', currentSet.soft)}
        </div>
      </div>

      <div className="lg:col-span-5 rounded-xl bg-white dark:bg-[#151F33] border border-slate-200/90 dark:border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#6D4AFF] dark:text-[#A78BFA]" />
            <h2 className="text-base font-bold text-[#172033] dark:text-[#F8FAFC]">
              Selected Skills{' '}
              <span className="font-mono tabular-nums text-xs text-[#64748B]">
                ({selected.length})
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setSelected([])}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] hover:text-rose-600"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0B1220]">
          {(
            [
              { id: 'categorized', label: 'Categorized' },
              { id: 'inline', label: 'Comma List' },
              { id: 'bullets', label: 'Bullets' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFormatStyle(opt.id)}
              className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                formatStyle === opt.id
                  ? 'bg-white dark:bg-[#151F33] text-[#172554] dark:text-[#A78BFA] shadow-xs'
                  : 'text-[#64748B]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 p-4 min-h-[180px]">
          {formattedOutput ? (
            <pre className="text-sm font-sans whitespace-pre-wrap leading-relaxed text-[#172033] dark:text-slate-100">
              {formattedOutput}
            </pre>
          ) : (
            <p className="text-xs text-[#64748B] text-center py-10">
              Select skills on the left or add custom skills to build your resume skills section.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <CopyActionButton text={formattedOutput} label="Copy Skills" />
          <button
            type="button"
            disabled={!formattedOutput}
            onClick={() => downloadTextFile(`${professionKey}-skills.txt`, formattedOutput)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-[#172033] dark:text-slate-200 hover:border-[#6D4AFF] disabled:opacity-40"
          >
            <Download className="w-3.5 h-3.5" />
            <span>TXT</span>
          </button>
          <button
            type="button"
            disabled={!formattedOutput}
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#172554] dark:bg-[#6D4AFF] text-white hover:opacity-95 disabled:opacity-40"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>
    </div>
  );
}

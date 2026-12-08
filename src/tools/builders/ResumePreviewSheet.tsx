import type {
  BuilderModeConfig,
  BuilderSectionVisibility,
  ResumeDocumentData,
  ResumeTemplateId,
} from './resumeTypes';
import type { PdfBlock } from '../../utils/exportUtils';

interface ResumePreviewSheetProps {
  data: ResumeDocumentData;
  config: BuilderModeConfig;
  template: ResumeTemplateId;
  accentColor: string;
  visibility: BuilderSectionVisibility;
  fontSize: 'compact' | 'standard' | 'relaxed';
}

function splitBullets(raw: string): string[] {
  return raw
    .split('\n')
    .map((line) => line.replace(/^[-•*]\s*/, '').trim())
    .filter(Boolean);
}

export function buildPdfBlocks(
  data: ResumeDocumentData,
  config: BuilderModeConfig,
  visibility: BuilderSectionVisibility
): PdfBlock[] {
  const blocks: PdfBlock[] = [];

  for (const section of config.sectionOrder) {
    if (!visibility[section]) continue;

    if (section === 'summary' && data.summary.trim()) {
      blocks.push({ heading: config.summaryLabel, body: data.summary.trim() });
    }

    if (section === 'experience' && data.experiences.length > 0) {
      data.experiences.forEach((exp, idx) => {
        if (!exp.role && !exp.organization) return;
        blocks.push({
          heading: idx === 0 ? config.experienceLabel : undefined,
          subheading: [exp.role, exp.organization].filter(Boolean).join(' — '),
          meta: [exp.location, exp.period].filter(Boolean).join(' | '),
          bullets: splitBullets(exp.highlights),
        });
      });
    }

    if (section === 'education' && data.education.length > 0) {
      data.education.forEach((edu, idx) => {
        if (!edu.degree && !edu.institution) return;
        const metaParts = [edu.location, edu.period].filter(Boolean).join(' | ');
        const detailLines = [edu.score, edu.details].filter(Boolean).join('\n');
        blocks.push({
          heading: idx === 0 ? 'Education' : undefined,
          subheading: [edu.degree, edu.institution].filter(Boolean).join(' — '),
          meta: metaParts,
          body: detailLines || undefined,
        });
      });
    }

    if (section === 'publications' && data.publications.length > 0) {
      data.publications.forEach((pub, idx) => {
        if (!pub.citation) return;
        blocks.push({
          heading: idx === 0 ? 'Publications & Presentations' : undefined,
          subheading: pub.venue ? `${pub.venue}${pub.status ? ` (${pub.status})` : ''}` : pub.status,
          meta: pub.year,
          body: pub.citation,
        });
      });
    }

    if (section === 'projects' && data.projects.length > 0) {
      data.projects.forEach((proj, idx) => {
        if (!proj.name) return;
        blocks.push({
          heading: idx === 0 ? 'Projects' : undefined,
          subheading: [proj.name, proj.techOrRole].filter(Boolean).join(' · '),
          meta: proj.period,
          body: [proj.description, proj.link ? `Link: ${proj.link}` : ''].filter(Boolean).join('\n'),
        });
      });
    }

    if (section === 'skills' && data.skills.trim()) {
      blocks.push({ heading: 'Core Skills', body: data.skills.trim() });
    }

    if (section === 'certifications' && data.certifications.length > 0) {
      const bullets = data.certifications
        .filter((c) => c.name.trim())
        .map((c) => [c.name, c.issuer, c.date].filter(Boolean).join(' — '));
      if (bullets.length > 0) {
        blocks.push({ heading: 'Certifications & Credentials', bullets });
      }
    }

    if (section === 'activities' && data.activities.trim()) {
      blocks.push({
        heading: config.activitiesLabel,
        bullets: splitBullets(data.activities),
      });
    }

    if (section === 'languages' && data.languages.length > 0) {
      const line = data.languages
        .filter((l) => l.language.trim())
        .map((l) => (l.proficiency ? `${l.language} (${l.proficiency})` : l.language))
        .join(' · ');
      if (line) {
        blocks.push({ heading: 'Languages', body: line });
      }
    }

    if (section === 'references' && data.references.length > 0) {
      const bullets = data.references
        .filter((r) => r.name.trim())
        .map((r) =>
          [r.name, r.title, r.organization, r.contact].filter(Boolean).join(' — ')
        );
      if (bullets.length > 0) {
        blocks.push({ heading: 'References', bullets });
      }
    }
  }

  return blocks;
}

export function buildPlainTextDocument(
  data: ResumeDocumentData,
  config: BuilderModeConfig,
  visibility: BuilderSectionVisibility
): string {
  const lines: string[] = [];
  if (data.personal.fullName) lines.push(data.personal.fullName.toUpperCase());
  if (data.personal.headline) lines.push(data.personal.headline);
  const contacts = [
    data.personal.email,
    data.personal.phone,
    data.personal.location,
    data.personal.linkedin,
    data.personal.website,
    data.personal.extraField,
  ].filter(Boolean);
  if (contacts.length > 0) lines.push(contacts.join(' | '));
  lines.push('');

  const blocks = buildPdfBlocks(data, config, visibility);
  for (const block of blocks) {
    if (block.heading) {
      lines.push(block.heading.toUpperCase());
      lines.push('-'.repeat(Math.min(48, block.heading.length + 6)));
    }
    if (block.subheading) {
      lines.push(block.meta ? `${block.subheading} (${block.meta})` : block.subheading);
    } else if (block.meta) {
      lines.push(block.meta);
    }
    if (block.body) lines.push(block.body);
    if (block.bullets) {
      block.bullets.forEach((b) => lines.push(`• ${b}`));
    }
    lines.push('');
  }

  return lines.join('\n').trim();
}

export function ResumePreviewSheet({
  data,
  config,
  template,
  accentColor,
  visibility,
  fontSize,
}: ResumePreviewSheetProps) {
  const contactItems = [
    data.personal.email,
    data.personal.phone,
    data.personal.location,
    data.personal.linkedin,
    data.personal.website,
    data.personal.extraField,
  ].filter(Boolean);

  const skillItems = data.skills
    .split(/,|\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  const textSizeClass =
    fontSize === 'compact'
      ? 'text-[11.5px] leading-[1.48]'
      : fontSize === 'relaxed'
        ? 'text-[13.5px] leading-[1.62]'
        : 'text-[12.5px] leading-[1.55]';

  const renderSectionHeading = (title: string) => {
    if (template === 'classic') {
      return (
        <h3
          className="text-[11.5px] font-bold tracking-[0.08em] uppercase pb-1 mb-2.5 border-b"
          style={{ color: accentColor, borderColor: accentColor }}
        >
          {title}
        </h3>
      );
    }
    if (template === 'ats') {
      return (
        <h3 className="text-[12px] font-bold uppercase tracking-wide text-slate-900 pb-1 mb-2 border-b border-slate-300">
          {title}
        </h3>
      );
    }
    return (
      <h3
        className="text-[11.5px] font-extrabold uppercase tracking-[0.06em] pb-1 mb-2.5 border-b border-slate-200"
        style={{ color: accentColor }}
      >
        {title}
      </h3>
    );
  };

  const renderSection = (key: keyof BuilderSectionVisibility) => {
    if (!visibility[key]) return null;

    switch (key) {
      case 'summary':
        if (!data.summary.trim()) return null;
        return (
          <section key="summary" className="mb-5">
            {renderSectionHeading(config.summaryLabel)}
            <p className="text-slate-700 whitespace-pre-line">{data.summary}</p>
          </section>
        );

      case 'experience':
        if (data.experiences.length === 0) return null;
        return (
          <section key="experience" className="mb-5">
            {renderSectionHeading(config.experienceLabel)}
            <div className="space-y-3.5">
              {data.experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h4 className="font-bold text-slate-900">
                      {exp.role || 'Role Title'}
                      {exp.organization ? (
                        <span className="font-semibold text-slate-700"> — {exp.organization}</span>
                      ) : null}
                    </h4>
                    <span className="text-[11px] font-medium text-slate-500 tabular-nums">
                      {[exp.location, exp.period].filter(Boolean).join(' · ')}
                    </span>
                  </div>
                  {splitBullets(exp.highlights).length > 0 && (
                    <ul className="mt-1.5 list-disc pl-4 space-y-1 text-slate-700">
                      {splitBullets(exp.highlights).map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'education':
        if (data.education.length === 0) return null;
        return (
          <section key="education" className="mb-5">
            {renderSectionHeading('Education')}
            <div className="space-y-3">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h4 className="font-bold text-slate-900">{edu.degree || 'Degree'}</h4>
                    <span className="text-[11px] font-medium text-slate-500 tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-slate-700">
                    <span>{[edu.institution, edu.location].filter(Boolean).join(', ')}</span>
                    {edu.score && <span className="font-semibold text-slate-800">{edu.score}</span>}
                  </div>
                  {edu.details && <p className="mt-1 text-slate-600">{edu.details}</p>}
                </div>
              ))}
            </div>
          </section>
        );

      case 'publications':
        if (data.publications.length === 0) return null;
        return (
          <section key="publications" className="mb-5">
            {renderSectionHeading('Publications & Presentations')}
            <ul className="space-y-2.5 text-slate-700">
              {data.publications.map((pub) => (
                <li key={pub.id}>
                  <p className="text-slate-800">{pub.citation}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {[pub.venue, pub.year, pub.status].filter(Boolean).join(' · ')}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        );

      case 'projects':
        if (data.projects.length === 0) return null;
        return (
          <section key="projects" className="mb-5">
            {renderSectionHeading('Projects')}
            <div className="space-y-3">
              {data.projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h4 className="font-bold text-slate-900">
                      {proj.name || 'Project Name'}
                      {proj.techOrRole ? (
                        <span className="font-normal text-slate-600"> · {proj.techOrRole}</span>
                      ) : null}
                    </h4>
                    <span className="text-[11px] text-slate-500 tabular-nums">{proj.period}</span>
                  </div>
                  {proj.description && (
                    <p className="mt-1 text-slate-700 whitespace-pre-line">{proj.description}</p>
                  )}
                  {proj.link && (
                    <p className="mt-0.5 text-[11px] font-medium" style={{ color: accentColor }}>
                      {proj.link}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'skills':
        if (skillItems.length === 0) return null;
        return (
          <section key="skills" className="mb-5">
            {renderSectionHeading('Core Skills')}
            <p className="text-slate-700">{skillItems.join(' · ')}</p>
          </section>
        );

      case 'certifications':
        if (data.certifications.length === 0) return null;
        return (
          <section key="certifications" className="mb-5">
            {renderSectionHeading('Certifications & Credentials')}
            <ul className="space-y-1.5 text-slate-700">
              {data.certifications.map((cert) => (
                <li key={cert.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>
                    <strong className="text-slate-900">{cert.name}</strong>
                    {cert.issuer ? ` — ${cert.issuer}` : ''}
                  </span>
                  {cert.date && (
                    <span className="text-[11px] text-slate-500 tabular-nums">{cert.date}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        );

      case 'activities':
        if (!data.activities.trim()) return null;
        return (
          <section key="activities" className="mb-5">
            {renderSectionHeading(config.activitiesLabel)}
            <ul className="list-disc pl-4 space-y-1 text-slate-700">
              {splitBullets(data.activities).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        );

      case 'languages':
        if (data.languages.length === 0) return null;
        return (
          <section key="languages" className="mb-5">
            {renderSectionHeading('Languages')}
            <p className="text-slate-700">
              {data.languages
                .filter((l) => l.language.trim())
                .map((l) => (l.proficiency ? `${l.language} (${l.proficiency})` : l.language))
                .join(' · ')}
            </p>
          </section>
        );

      case 'references':
        if (data.references.length === 0) return null;
        return (
          <section key="references" className="mb-2">
            {renderSectionHeading('References')}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.references.map((ref) => (
                <div key={ref.id}>
                  <p className="font-bold text-slate-900">{ref.name}</p>
                  <p className="text-slate-700">
                    {[ref.title, ref.organization].filter(Boolean).join(', ')}
                  </p>
                  {ref.contact && <p className="text-[11px] text-slate-500">{ref.contact}</p>}
                </div>
              ))}
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  if (template === 'modern') {
    const sidebarKeys: Array<keyof BuilderSectionVisibility> = [
      'skills',
      'certifications',
      'languages',
      'references',
    ];
    const mainKeys = config.sectionOrder.filter((k) => !sidebarKeys.includes(k));
    const orderedSidebar = config.sectionOrder.filter((k) => sidebarKeys.includes(k));

    return (
      <div
        className={`print-only-container bg-white text-slate-900 rounded-xl border border-slate-200 shadow-sm overflow-hidden ${textSizeClass}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[760px]">
          <aside
            className="md:col-span-4 p-6 text-white"
            style={{ backgroundColor: accentColor }}
          >
            <h2 className="text-xl font-extrabold tracking-tight leading-snug">
              {data.personal.fullName || 'Your Full Name'}
            </h2>
            {data.personal.headline && (
              <p className="mt-1.5 text-xs text-white/85 font-medium">{data.personal.headline}</p>
            )}

            {contactItems.length > 0 && (
              <div className="mt-5 pt-4 border-t border-white/20 space-y-1.5 text-[11px] text-white/90 break-words">
                {contactItems.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            )}

            <div className="mt-6 space-y-5">
              {orderedSidebar.map((key) => {
                if (!visibility[key]) return null;
                if (key === 'skills' && skillItems.length > 0) {
                  return (
                    <div key="side-skills">
                      <h3 className="text-[10.5px] font-bold uppercase tracking-wider text-white/75 mb-2">
                        Core Skills
                      </h3>
                      <ul className="space-y-1 text-[11.5px] text-white/95">
                        {skillItems.map((skill) => (
                          <li key={skill}>{skill}</li>
                        ))}
                      </ul>
                    </div>
                  );
                }
                if (key === 'languages' && data.languages.length > 0) {
                  return (
                    <div key="side-lang">
                      <h3 className="text-[10.5px] font-bold uppercase tracking-wider text-white/75 mb-2">
                        Languages
                      </h3>
                      <ul className="space-y-1 text-[11.5px] text-white/95">
                        {data.languages.map((l) => (
                          <li key={l.id}>
                            {l.language}
                            {l.proficiency ? ` — ${l.proficiency}` : ''}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                }
                if (key === 'certifications' && data.certifications.length > 0) {
                  return (
                    <div key="side-cert">
                      <h3 className="text-[10.5px] font-bold uppercase tracking-wider text-white/75 mb-2">
                        Certifications
                      </h3>
                      <ul className="space-y-1.5 text-[11.5px] text-white/95">
                        {data.certifications.map((c) => (
                          <li key={c.id}>
                            <div className="font-semibold">{c.name}</div>
                            <div className="text-[10.5px] text-white/75">
                              {[c.issuer, c.date].filter(Boolean).join(' · ')}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                }
                if (key === 'references' && data.references.length > 0) {
                  return (
                    <div key="side-ref">
                      <h3 className="text-[10.5px] font-bold uppercase tracking-wider text-white/75 mb-2">
                        References
                      </h3>
                      <div className="space-y-2 text-[11px] text-white/90">
                        {data.references.map((r) => (
                          <div key={r.id}>
                            <p className="font-semibold">{r.name}</p>
                            <p className="text-white/75">{r.title}</p>
                            <p className="text-white/75">{r.contact}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </aside>

          <div className="md:col-span-8 p-6 sm:p-7">
            {mainKeys.map((key) => renderSection(key))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`print-only-container bg-white text-slate-900 rounded-xl border border-slate-200 shadow-sm overflow-hidden min-h-[760px] ${textSizeClass}`}
    >
      {template === 'executive' ? (
        <header className="px-7 py-6 text-white" style={{ backgroundColor: accentColor }}>
          <h2 className="text-2xl font-extrabold tracking-tight">
            {data.personal.fullName || 'Your Full Name'}
          </h2>
          {data.personal.headline && (
            <p className="mt-1 text-sm font-medium text-white/85">{data.personal.headline}</p>
          )}
          {contactItems.length > 0 && (
            <p className="mt-3 text-[11.5px] text-white/85 flex flex-wrap gap-x-2.5 gap-y-1">
              {contactItems.map((item, idx) => (
                <span key={item}>
                  {item}
                  {idx < contactItems.length - 1 ? ' ·' : ''}
                </span>
              ))}
            </p>
          )}
        </header>
      ) : template === 'classic' ? (
        <header className="px-7 pt-7 pb-5 text-center border-b-2 border-slate-200">
          <h2
            className="text-2xl font-extrabold tracking-tight"
            style={{ color: accentColor }}
          >
            {data.personal.fullName || 'Your Full Name'}
          </h2>
          {data.personal.headline && (
            <p className="mt-1 text-sm font-medium text-slate-600">{data.personal.headline}</p>
          )}
          {contactItems.length > 0 && (
            <p className="mt-2.5 text-[11.5px] text-slate-600">
              {contactItems.join('  ·  ')}
            </p>
          )}
        </header>
      ) : (
        <header className="px-7 pt-7 pb-4 border-b border-slate-300">
          <h2 className="text-2xl font-bold text-slate-950">
            {data.personal.fullName || 'Your Full Name'}
          </h2>
          {data.personal.headline && (
            <p className="mt-0.5 text-sm font-medium text-slate-700">{data.personal.headline}</p>
          )}
          {contactItems.length > 0 && (
            <p className="mt-2 text-[11.5px] text-slate-600">{contactItems.join(' | ')}</p>
          )}
        </header>
      )}

      <div className="p-7">{config.sectionOrder.map((key) => renderSection(key))}</div>
    </div>
  );
}

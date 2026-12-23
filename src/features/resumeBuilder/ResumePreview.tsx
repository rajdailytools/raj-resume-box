import type { LocalizedSectionLabels, ResumeData, SectionKey } from './types';

interface ResumePreviewProps {
  data: ResumeData;
  labels: LocalizedSectionLabels;
  zoom?: number;
  previewMode?: 'desktop' | 'mobile';
  compactThumb?: boolean;
}

function splitLines(raw: string): string[] {
  return raw
    .split('\n')
    .map((line) => line.replace(/^[-•*]\s*/, '').trim())
    .filter(Boolean);
}

function formatRange(start: string, end: string, current: boolean, presentLabel: string): string {
  const s = start.trim();
  const e = current ? presentLabel : end.trim();
  if (s && e) return `${s} – ${e}`;
  return s || e || '';
}

export function ResumePreview({
  data,
  labels,
  zoom = 1,
  previewMode = 'desktop',
  compactThumb = false,
}: ResumePreviewProps) {
  const { template, accentColor, fontSize, paperSize } = data.settings;
  const isAts = template === 'ats';
  const isClassic = template === 'classic';
  const isAcademic = template === 'academic';
  const isMinimal = template === 'minimal';
  const isModern = template === 'modern';
  const isCreative = template === 'creative';
  const isExecutive = template === 'executive';
  const isProfessional = template === 'professional';

  const effectiveAccent = isAts ? '#111827' : accentColor;
  const locationLine = [data.personal.city, data.personal.region, data.personal.countryName]
    .filter(Boolean)
    .join(', ');
  const contactItems = [
    data.personal.email,
    data.personal.phone,
    locationLine,
    data.personal.linkedin,
    data.personal.website,
    data.personal.portfolio,
    data.personal.workStatus,
  ].filter(Boolean);

  const fontClass = isClassic || isAcademic ? 'font-serif' : 'font-sans';
  const sizeClass =
    fontSize === 'compact'
      ? 'text-[10.8px] leading-[1.46]'
      : fontSize === 'relaxed'
        ? 'text-[12.8px] leading-[1.62]'
        : 'text-[11.8px] leading-[1.54]';

  const maxWidthClass =
    previewMode === 'mobile'
      ? 'w-[360px]'
      : paperSize === 'US Letter'
        ? 'w-[680px]'
        : 'w-[660px]';

  const minHeightClass =
    paperSize === 'US Letter' ? 'min-h-[880px]' : 'min-h-[930px]';

  const renderHeading = (title: string, onDark = false) => {
    if (onDark) {
      return (
        <h3 className="text-[10px] font-extrabold uppercase tracking-[0.09em] text-white/80 pb-1 mb-2 border-b border-white/25">
          {title}
        </h3>
      );
    }
    if (isAts) {
      return (
        <h3 className="text-[11px] font-bold uppercase tracking-wide text-slate-950 pb-1 mb-2 border-b border-slate-400">
          {title}
        </h3>
      );
    }
    if (isClassic || isAcademic) {
      return (
        <h3
          className="text-[11px] font-bold uppercase tracking-[0.09em] pb-1 mb-2.5 border-b"
          style={{ color: effectiveAccent, borderColor: effectiveAccent }}
        >
          {title}
        </h3>
      );
    }
    if (isMinimal) {
      return (
        <h3 className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-500 pb-1 mb-2.5 border-b border-slate-200">
          {title}
        </h3>
      );
    }
    return (
      <h3
        className="text-[11px] font-extrabold uppercase tracking-[0.07em] pb-1 mb-2.5 border-b border-slate-200"
        style={{ color: effectiveAccent }}
      >
        {title}
      </h3>
    );
  };

  const techSkills = data.skills.filter((s) => s.category === 'technical');
  const industrySkills = data.skills.filter((s) => s.category === 'industry');
  const softSkills = data.skills.filter((s) => s.category === 'soft');
  const langSkills = data.skills.filter((s) => s.category === 'language');

  const renderSectionContent = (key: SectionKey, onDark = false) => {
    if (!data.sectionVisibility[key]) return null;

    if (key === 'summary') {
      const text =
        data.summary.activeMode === 'objective'
          ? data.summary.careerObjective.trim()
          : data.summary.professionalSummary.trim();
      if (!text && !data.summary.headline.trim()) return null;
      return (
        <section key="summary" className="mb-4 break-inside-avoid">
          {renderHeading(
            data.summary.activeMode === 'objective' ? labels.objective : labels.summary,
            onDark
          )}
          {data.summary.headline.trim() && (
            <p className={`font-bold mb-1 ${onDark ? 'text-white' : 'text-slate-900'}`}>
              {data.summary.headline.trim()}
            </p>
          )}
          {text && (
            <p className={`whitespace-pre-line ${onDark ? 'text-white/90' : 'text-slate-700'}`}>
              {text}
            </p>
          )}
        </section>
      );
    }

    if (key === 'experience') {
      const valid = data.experiences.filter((e) => e.jobTitle.trim() || e.company.trim());
      if (valid.length === 0) return null;
      return (
        <section key="experience" className="mb-4">
          {renderHeading(labels.experience, onDark)}
          <div className="space-y-3">
            {valid.map((exp) => {
              const range = formatRange(exp.startDate, exp.endDate, exp.currentlyWorking, labels.present);
              const resp = splitLines(exp.responsibilities);
              const ach = splitLines(exp.achievements);
              return (
                <div key={exp.id} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <h4 className={`font-bold ${onDark ? 'text-white' : 'text-slate-900'}`}>
                      {exp.jobTitle || 'Role Title'}
                      {exp.company && (
                        <span className={`font-semibold ${onDark ? 'text-white/80' : 'text-slate-700'}`}>
                          {' '}— {exp.company}
                        </span>
                      )}
                    </h4>
                    {range && (
                      <span
                        className={`text-[10px] font-medium tabular-nums ${
                          onDark ? 'text-white/75' : 'text-slate-500'
                        }`}
                      >
                        {range}
                      </span>
                    )}
                  </div>
                  {exp.location.trim() && (
                    <p className={`text-[10px] italic ${onDark ? 'text-white/70' : 'text-slate-500'}`}>
                      {exp.location}
                    </p>
                  )}
                  {(resp.length > 0 || ach.length > 0) && (
                    <ul
                      className={`mt-1 list-disc pl-4 space-y-0.5 ${
                        onDark ? 'text-white/90' : 'text-slate-700'
                      }`}
                    >
                      {resp.map((line, i) => (
                        <li key={`r-${i}`}>{line}</li>
                      ))}
                      {ach.map((line, i) => (
                        <li key={`a-${i}`} className="font-medium">
                          {line}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      );
    }

    if (key === 'education') {
      const valid = data.education.filter((e) => e.degree.trim() || e.institution.trim());
      if (valid.length === 0) return null;
      return (
        <section key="education" className="mb-4 break-inside-avoid">
          {renderHeading(labels.education, onDark)}
          <div className="space-y-2.5">
            {valid.map((edu) => {
              const years = [edu.startYear, edu.endYear].filter(Boolean).join(' – ');
              return (
                <div key={edu.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <h4 className={`font-bold ${onDark ? 'text-white' : 'text-slate-900'}`}>
                      {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(' — ') || edu.institution}
                    </h4>
                    {years && (
                      <span className={`text-[10px] tabular-nums ${onDark ? 'text-white/75' : 'text-slate-500'}`}>
                        {years}
                      </span>
                    )}
                  </div>
                  <div className={`flex flex-wrap items-baseline justify-between gap-x-2 ${onDark ? 'text-white/85' : 'text-slate-700'}`}>
                    <span>{edu.institution}</span>
                    {edu.grade && <span className="font-semibold">{edu.grade}</span>}
                  </div>
                  {edu.description && (
                    <p className={`mt-0.5 text-[10.5px] ${onDark ? 'text-white/75' : 'text-slate-600'}`}>
                      {edu.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      );
    }

    if (key === 'skills') {
      if (data.skills.length === 0) return null;
      const groups = [
        { label: labels.technicalSkills, items: techSkills },
        { label: labels.industrySkills, items: industrySkills },
        { label: labels.softSkills, items: softSkills },
        { label: labels.languages, items: langSkills },
      ].filter((g) => g.items.length > 0);

      return (
        <section key="skills" className="mb-4 break-inside-avoid">
          {renderHeading(labels.skills, onDark)}
          <div className="space-y-1.5">
            {groups.map((g) => (
              <div key={g.label}>
                <p className={`text-[10px] font-bold uppercase tracking-wide ${onDark ? 'text-white/75' : 'text-slate-500'}`}>
                  {g.label}
                </p>
                {isCreative && !onDark ? (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {g.items.map((item) => (
                      <span
                        key={item.id}
                        className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-violet-50 text-[#4C1D95] border border-violet-100"
                      >
                        {item.name}
                        {item.category === 'language' ? ` (${item.proficiency})` : ''}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className={onDark ? 'text-white/95' : 'text-slate-700'}>
                    {g.items
                      .map((item) =>
                        item.category === 'language'
                          ? `${item.name} (${item.proficiency})`
                          : item.name
                      )
                      .join(' · ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'projects') {
      const valid = data.projects.filter((p) => p.name.trim());
      if (valid.length === 0) return null;
      return (
        <section key="projects" className="mb-4 break-inside-avoid">
          {renderHeading(labels.projects, onDark)}
          <div className="space-y-2.5">
            {valid.map((proj) => (
              <div key={proj.id}>
                <h4 className={`font-bold ${onDark ? 'text-white' : 'text-slate-900'}`}>
                  {proj.name}
                  {proj.role && (
                    <span className={`font-normal ${onDark ? 'text-white/75' : 'text-slate-600'}`}>
                      {' '}· {proj.role}
                    </span>
                  )}
                </h4>
                {proj.technologies && (
                  <p className={`text-[10px] italic ${onDark ? 'text-white/70' : 'text-slate-500'}`}>
                    {proj.technologies}
                  </p>
                )}
                {proj.description && (
                  <p className={`mt-0.5 ${onDark ? 'text-white/90' : 'text-slate-700'}`}>
                    {proj.description}
                  </p>
                )}
                {splitLines(proj.achievements).length > 0 && (
                  <ul className={`mt-0.5 list-disc pl-4 space-y-0.5 ${onDark ? 'text-white/90' : 'text-slate-700'}`}>
                    {splitLines(proj.achievements).map((a, idx) => (
                      <li key={idx}>{a}</li>
                    ))}
                  </ul>
                )}
                {proj.url && (
                  <p
                    className="mt-0.5 text-[10px] font-medium break-all"
                    style={{ color: onDark ? '#E9D5FF' : effectiveAccent }}
                  >
                    {proj.url}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'certifications') {
      const valid = data.certifications.filter((c) => c.name.trim());
      if (valid.length === 0) return null;
      return (
        <section key="certifications" className="mb-4 break-inside-avoid">
          {renderHeading(labels.certifications, onDark)}
          <ul className={`space-y-1 ${onDark ? 'text-white/90' : 'text-slate-700'}`}>
            {valid.map((cert) => (
              <li key={cert.id} className="flex flex-wrap items-baseline justify-between gap-2">
                <span>
                  <strong className={onDark ? 'text-white' : 'text-slate-900'}>{cert.name}</strong>
                  {cert.issuer ? ` — ${cert.issuer}` : ''}
                </span>
                {(cert.issueDate || cert.expiryDate) && (
                  <span className={`text-[10px] tabular-nums ${onDark ? 'text-white/75' : 'text-slate-500'}`}>
                    {[cert.issueDate, cert.expiryDate ? `Exp ${cert.expiryDate}` : ''].filter(Boolean).join(' · ')}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      );
    }

    if (key === 'additional') {
      const valid = data.additional.filter((a) => a.title.trim());
      if (valid.length === 0) return null;
      return (
        <section key="additional" className="mb-4 break-inside-avoid">
          {renderHeading(labels.additional, onDark)}
          <ul className={`space-y-1.5 ${onDark ? 'text-white/90' : 'text-slate-700'}`}>
            {valid.map((item) => (
              <li key={item.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>
                    <span className={`font-semibold text-[10px] uppercase tracking-wide mr-1.5 ${onDark ? 'text-white/75' : 'text-slate-500'}`}>
                      [{item.category}]
                    </span>
                    <strong className={onDark ? 'text-white' : 'text-slate-900'}>{item.title}</strong>
                    {item.organization ? ` — ${item.organization}` : ''}
                  </span>
                  {item.date && (
                    <span className={`text-[10px] tabular-nums ${onDark ? 'text-white/75' : 'text-slate-500'}`}>
                      {item.date}
                    </span>
                  )}
                </div>
                {item.details && (
                  <p className={`text-[10.5px] ${onDark ? 'text-white/75' : 'text-slate-600'}`}>
                    {item.details}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      );
    }

    return null;
  };

  const sheetContent = () => {
    if (isModern) {
      const sidebarKeys: SectionKey[] = ['skills', 'certifications'];
      const mainKeys = data.sectionOrder.filter((k) => !sidebarKeys.includes(k));
      const orderedSidebar = data.sectionOrder.filter((k) => sidebarKeys.includes(k));

      return (
        <div
          className={`grid ${previewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-12'} ${minHeightClass}`}
        >
          <aside
            className={`${previewMode === 'mobile' ? 'col-span-1' : 'col-span-4'} p-6 text-white`}
            style={{ backgroundColor: effectiveAccent }}
          >
            <h2 className="text-xl font-extrabold leading-snug tracking-tight">
              {data.personal.fullName || 'Your Full Name'}
            </h2>
            {data.personal.professionalTitle && (
              <p className="mt-1 text-xs font-medium text-white/85">
                {data.personal.professionalTitle}
              </p>
            )}
            {contactItems.length > 0 && (
              <div className="mt-4 pt-3 border-t border-white/25 space-y-1 text-[10.2px] text-white/90 break-words">
                <p className="text-[9.5px] font-bold uppercase tracking-wider text-white/70 mb-1">
                  {labels.contact}
                </p>
                {contactItems.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            )}
            <div className="mt-5">
              {orderedSidebar.map((k) => renderSectionContent(k, true))}
            </div>
          </aside>
          <div className={`${previewMode === 'mobile' ? 'col-span-1' : 'col-span-8'} p-6 sm:p-7`}>
            {mainKeys.map((k) => renderSectionContent(k))}
          </div>
        </div>
      );
    }

    return (
      <div className={minHeightClass}>
        {isExecutive || isProfessional ? (
          <header className="px-7 py-6 text-white" style={{ backgroundColor: effectiveAccent }}>
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-extrabold tracking-tight">
                {data.personal.fullName || 'Your Full Name'}
              </h2>
              {data.personal.professionalTitle && (
                <p className="text-xs sm:text-sm font-medium text-white/90">
                  {data.personal.professionalTitle}
                </p>
              )}
              {contactItems.length > 0 && (
                <p className="mt-2 text-[10.5px] text-white/85 flex flex-wrap gap-x-2 gap-y-0.5">
                  {contactItems.map((item, i) => (
                    <span key={item}>
                      {item}
                      {i < contactItems.length - 1 ? ' ·' : ''}
                    </span>
                  ))}
                </p>
              )}
            </div>
          </header>
        ) : isClassic || isAcademic ? (
          <header className="px-7 pt-7 pb-4 text-center border-b-2 border-slate-200">
            <h2 className="text-2xl font-bold tracking-tight" style={{ color: effectiveAccent }}>
              {data.personal.fullName || 'Your Full Name'}
            </h2>
            {data.personal.professionalTitle && (
              <p className="mt-1 text-xs sm:text-sm italic text-slate-600">
                {data.personal.professionalTitle}
              </p>
            )}
            {contactItems.length > 0 && (
              <p className="mt-2 text-[10.5px] text-slate-600">
                {contactItems.join('  ·  ')}
              </p>
            )}
          </header>
        ) : isCreative ? (
          <header className="px-7 pt-6 pb-5 relative border-b border-slate-200">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-2"
              style={{ backgroundColor: effectiveAccent }}
            />
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-2">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight" style={{ color: effectiveAccent }}>
                  {data.personal.fullName || 'Your Full Name'}
                </h2>
                {data.personal.professionalTitle && (
                  <p className="mt-0.5 text-sm font-semibold text-slate-700">
                    {data.personal.professionalTitle}
                  </p>
                )}
              </div>
              <div className="text-[10.2px] text-slate-600 sm:text-right space-y-0.5">
                {contactItems.slice(0, 4).map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
            {contactItems.length > 4 && (
              <p className="mt-2 pt-2 border-t border-slate-100 text-[10px] text-slate-500">
                {contactItems.slice(4).join('  ·  ')}
              </p>
            )}
          </header>
        ) : (
          <header className={`px-7 pt-7 pb-4 ${isAts ? 'border-b border-slate-400' : 'border-b border-slate-200'}`}>
            <h2 className={`text-2xl font-extrabold tracking-tight ${isAts ? 'text-slate-950' : 'text-slate-900'}`}>
              {data.personal.fullName || 'Your Full Name'}
            </h2>
            {data.personal.professionalTitle && (
              <p className="mt-0.5 text-sm font-medium text-slate-700">
                {data.personal.professionalTitle}
              </p>
            )}
            {contactItems.length > 0 && (
              <p className="mt-2 text-[10.5px] text-slate-600">
                {contactItems.join(isAts ? ' | ' : '  ·  ')}
              </p>
            )}
          </header>
        )}

        <div className="p-7">{data.sectionOrder.map((k) => renderSectionContent(k))}</div>
      </div>
    );
  };

  if (compactThumb) {
    return (
      <div
        className={`bg-white text-slate-900 pointer-events-none select-none overflow-hidden ${fontClass} ${sizeClass} w-[660px] origin-top-left`}
        style={{ transform: 'scale(0.24)' }}
      >
        {sheetContent()}
      </div>
    );
  }

  return (
    <div
      className="origin-top transition-transform duration-150 mx-auto"
      style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
    >
      <div
        className={`print-only-container bg-white text-slate-900 rounded-lg border border-slate-200 shadow-lg overflow-hidden mx-auto ${maxWidthClass} ${fontClass} ${sizeClass}`}
      >
        {sheetContent()}
      </div>
    </div>
  );
}

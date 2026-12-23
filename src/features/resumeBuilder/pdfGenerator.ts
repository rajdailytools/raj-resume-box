import { jsPDF } from 'jspdf';
import type { LocalizedSectionLabels, ResumeData, SectionKey } from './types';

function hexToRgb(hex: string): [number, number, number] {
  const clean = (hex || '#6D28D9').replace('#', '');
  if (clean.length !== 6) return [109, 40, 217];
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return [109, 40, 217];
  return [r, g, b];
}

function splitBullets(raw: string): string[] {
  return raw
    .split('\n')
    .map((line) => line.replace(/^[-•*]\s*/, '').trim())
    .filter(Boolean);
}

export function hasNonLatinCharacters(data: ResumeData): boolean {
  const text = JSON.stringify({
    personal: data.personal,
    summary: data.summary,
    experiences: data.experiences,
    education: data.education,
    skills: data.skills,
    projects: data.projects,
    certifications: data.certifications,
    additional: data.additional,
  });
  // Detects CJK, Devanagari, Arabic scripts outside basic Latin/European accented range
  return /[\u0600-\u06FF\u0900-\u097F\u3040-\u30FF\u4E00-\u9FFF]/.test(text);
}

function formatDateRange(
  start: string,
  end: string,
  currentlyWorking: boolean,
  presentLabel: string
): string {
  const s = start.trim();
  const e = currentlyWorking ? presentLabel : end.trim();
  if (s && e) return `${s} – ${e}`;
  return s || e || '';
}

export function buildResumePlainText(
  data: ResumeData,
  labels: LocalizedSectionLabels
): string {
  const lines: string[] = [];
  if (data.personal.fullName) lines.push(data.personal.fullName.toUpperCase());
  if (data.personal.professionalTitle) lines.push(data.personal.professionalTitle);
  const locationParts = [data.personal.city, data.personal.region, data.personal.countryName]
    .filter(Boolean)
    .join(', ');
  const contactLine = [
    data.personal.email,
    data.personal.phone,
    locationParts,
    data.personal.linkedin,
    data.personal.website,
    data.personal.portfolio,
    data.personal.workStatus,
  ]
    .filter(Boolean)
    .join(' | ');
  if (contactLine) lines.push(contactLine);
  lines.push('');

  for (const key of data.sectionOrder) {
    if (!data.sectionVisibility[key]) continue;

    if (key === 'summary') {
      const text =
        data.summary.activeMode === 'objective'
          ? data.summary.careerObjective
          : data.summary.professionalSummary;
      if (!text.trim() && !data.summary.headline.trim()) continue;
      lines.push((data.summary.activeMode === 'objective' ? labels.objective : labels.summary).toUpperCase());
      if (data.summary.headline.trim()) lines.push(data.summary.headline.trim());
      if (text.trim()) lines.push(text.trim());
      lines.push('');
    }

    if (key === 'experience' && data.experiences.length > 0) {
      lines.push(labels.experience.toUpperCase());
      for (const exp of data.experiences) {
        if (!exp.jobTitle && !exp.company) continue;
        const range = formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking, labels.present);
        lines.push(
          `${[exp.jobTitle, exp.company].filter(Boolean).join(' — ')}${range ? ` (${range})` : ''}${exp.location ? ` · ${exp.location}` : ''}`
        );
        for (const b of splitBullets(exp.responsibilities)) lines.push(`• ${b}`);
        for (const b of splitBullets(exp.achievements)) lines.push(`• ${b}`);
      }
      lines.push('');
    }

    if (key === 'education' && data.education.length > 0) {
      lines.push(labels.education.toUpperCase());
      for (const edu of data.education) {
        if (!edu.degree && !edu.institution) continue;
        const degreeLine = [edu.degree, edu.fieldOfStudy].filter(Boolean).join(' in ');
        const years = [edu.startYear, edu.endYear].filter(Boolean).join(' – ');
        lines.push(`${degreeLine} — ${edu.institution}${years ? ` (${years})` : ''}`);
        if (edu.grade) lines.push(`Grade: ${edu.grade}`);
        if (edu.description) lines.push(edu.description);
      }
      lines.push('');
    }

    if (key === 'skills' && data.skills.length > 0) {
      lines.push(labels.skills.toUpperCase());
      const groups: Array<[string, string[]]> = [
        [labels.technicalSkills, data.skills.filter((s) => s.category === 'technical').map((s) => s.name)],
        [labels.industrySkills, data.skills.filter((s) => s.category === 'industry').map((s) => s.name)],
        [labels.softSkills, data.skills.filter((s) => s.category === 'soft').map((s) => s.name)],
        [
          labels.languages,
          data.skills
            .filter((s) => s.category === 'language')
            .map((s) => `${s.name} (${s.proficiency})`),
        ],
      ];
      for (const [label, items] of groups) {
        if (items.length > 0) lines.push(`${label}: ${items.join(', ')}`);
      }
      lines.push('');
    }

    if (key === 'projects' && data.projects.length > 0) {
      lines.push(labels.projects.toUpperCase());
      for (const proj of data.projects) {
        if (!proj.name) continue;
        lines.push(`${proj.name}${proj.role ? ` · ${proj.role}` : ''}`);
        if (proj.technologies) lines.push(`Tech: ${proj.technologies}`);
        if (proj.description) lines.push(proj.description);
        if (proj.achievements) {
          for (const b of splitBullets(proj.achievements)) lines.push(`• ${b}`);
        }
        if (proj.url) lines.push(proj.url);
      }
      lines.push('');
    }

    if (key === 'certifications' && data.certifications.length > 0) {
      lines.push(labels.certifications.toUpperCase());
      for (const cert of data.certifications) {
        if (!cert.name) continue;
        const dates = [cert.issueDate, cert.expiryDate ? `Exp: ${cert.expiryDate}` : '']
          .filter(Boolean)
          .join(' · ');
        lines.push(`• ${[cert.name, cert.issuer, dates].filter(Boolean).join(' — ')}`);
      }
      lines.push('');
    }

    if (key === 'additional' && data.additional.length > 0) {
      lines.push(labels.additional.toUpperCase());
      for (const item of data.additional) {
        if (!item.title) continue;
        lines.push(`• [${item.category}] ${[item.title, item.organization, item.date].filter(Boolean).join(' — ')}`);
        if (item.details) lines.push(`  ${item.details}`);
      }
      lines.push('');
    }
  }

  return lines.join('\n').trim();
}

export function generateResumePdf(
  data: ResumeData,
  labels: LocalizedSectionLabels
): { filename: string; nonLatinWarning: boolean } {
  const isLetter = data.settings.paperSize === 'US Letter';
  const doc = new jsPDF({
    unit: 'pt',
    format: isLetter ? 'letter' : 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const template = data.settings.template;
  const isAts = template === 'ats';
  const isClassic = template === 'classic';
  const isBanner = template === 'executive' || template === 'professional';
  const isAcademic = template === 'academic';

  const [ar, ag, ab] = isAts ? [24, 24, 27] : hexToRgb(data.settings.accentColor);
  const scale =
    data.settings.fontSize === 'compact'
      ? 0.92
      : data.settings.fontSize === 'relaxed'
        ? 1.07
        : 1.0;

  const baseFont = isClassic || isAcademic ? 'times' : 'helvetica';
  const marginX = 44;
  const topMargin = 44;
  const bottomMargin = 44;
  const maxWidth = pageWidth - marginX * 2;
  let y = topMargin;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - bottomMargin) {
      doc.addPage();
      y = topMargin;
    }
  };

  const addPageNumbers = () => {
    const total = doc.getNumberOfPages();
    if (total <= 1) return;
    for (let p = 1; p <= total; p += 1) {
      doc.setPage(p);
      doc.setFont(baseFont, 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(120, 120, 130);
      doc.text(`${data.personal.fullName || 'Resume'} — Page ${p} of ${total}`, pageWidth - marginX, pageHeight - 22, {
        align: 'right',
      });
    }
  };

  const locationParts = [data.personal.city, data.personal.region, data.personal.countryName]
    .filter(Boolean)
    .join(', ');
  const contactItems = [
    data.personal.email,
    data.personal.phone,
    locationParts,
    data.personal.linkedin,
    data.personal.website,
    data.personal.portfolio,
    data.personal.workStatus,
  ].filter(Boolean);

  // Header Rendering (Vector selectable text)
  if (isBanner) {
    const headerHeight = 96;
    doc.setFillColor(ar, ag, ab);
    doc.rect(0, 0, pageWidth, headerHeight, 'F');
    doc.setFont(baseFont, 'bold');
    doc.setFontSize(22 * scale);
    doc.setTextColor(255, 255, 255);
    doc.text(data.personal.fullName || 'Your Name', marginX, 40);

    if (data.personal.professionalTitle) {
      doc.setFont(baseFont, 'normal');
      doc.setFontSize(11 * scale);
      doc.setTextColor(238, 238, 255);
      doc.text(data.personal.professionalTitle, marginX, 58);
    }

    if (contactItems.length > 0) {
      doc.setFont(baseFont, 'normal');
      doc.setFontSize(8.8 * scale);
      doc.setTextColor(235, 235, 245);
      const wrapped = doc.splitTextToSize(contactItems.join('  |  '), maxWidth);
      doc.text(wrapped.slice(0, 2), marginX, 76);
    }
    y = headerHeight + 24;
  } else if (isClassic || isAcademic) {
    doc.setFont(baseFont, 'bold');
    doc.setFontSize(21 * scale);
    doc.setTextColor(ar, ag, ab);
    doc.text(data.personal.fullName || 'Your Name', pageWidth / 2, y + 6, { align: 'center' });
    y += 24 * scale;

    if (data.personal.professionalTitle) {
      doc.setFont(baseFont, 'italic');
      doc.setFontSize(11 * scale);
      doc.setTextColor(71, 85, 105);
      doc.text(data.personal.professionalTitle, pageWidth / 2, y, { align: 'center' });
      y += 16 * scale;
    }

    if (contactItems.length > 0) {
      doc.setFont(baseFont, 'normal');
      doc.setFontSize(9 * scale);
      doc.setTextColor(80, 90, 105);
      const wrapped = doc.splitTextToSize(contactItems.join('  ·  '), maxWidth);
      doc.text(wrapped, pageWidth / 2, y, { align: 'center' });
      y += wrapped.length * 12 + 8;
    }
    doc.setDrawColor(ar, ag, ab);
    doc.setLineWidth(1.2);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 20;
  } else {
    // ATS, Minimal, Modern, Creative (single-column clean selectable vector PDF for highest compatibility)
    if (template === 'modern' || template === 'creative') {
      doc.setFillColor(ar, ag, ab);
      doc.rect(0, 0, 8, pageHeight, 'F');
    }
    doc.setFont(baseFont, 'bold');
    doc.setFontSize(21 * scale);
    doc.setTextColor(isAts ? 15 : ar, isAts ? 15 : ag, isAts ? 15 : ab);
    doc.text(data.personal.fullName || 'Your Name', marginX, y + 4);
    y += 22 * scale;

    if (data.personal.professionalTitle) {
      doc.setFont(baseFont, 'normal');
      doc.setFontSize(11 * scale);
      doc.setTextColor(65, 72, 85);
      doc.text(data.personal.professionalTitle, marginX, y);
      y += 15 * scale;
    }

    if (contactItems.length > 0) {
      doc.setFont(baseFont, 'normal');
      doc.setFontSize(9 * scale);
      doc.setTextColor(85, 92, 105);
      const wrapped = doc.splitTextToSize(contactItems.join(' | '), maxWidth);
      doc.text(wrapped, marginX, y);
      y += wrapped.length * 12 + 6;
    }
    doc.setDrawColor(isAts ? 50 : ar, isAts ? 50 : ag, isAts ? 50 : ab);
    doc.setLineWidth(isAts ? 0.8 : 1.1);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 18;
  }

  const drawSectionHeading = (title: string) => {
    ensureSpace(34);
    doc.setFont(baseFont, 'bold');
    doc.setFontSize(10.5 * scale);
    doc.setTextColor(isAts ? 15 : ar, isAts ? 15 : ag, isAts ? 15 : ab);
    doc.text(title.toUpperCase(), marginX, y);
    y += 5;
    doc.setDrawColor(isAts ? 180 : 214, isAts ? 180 : 208, isAts ? 180 : 240);
    doc.setLineWidth(0.75);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 13;
  };

  const renderBullets = (items: string[]) => {
    doc.setFont(baseFont, 'normal');
    doc.setFontSize(9.5 * scale);
    doc.setTextColor(35, 41, 55);
    for (const bullet of items) {
      const lines = doc.splitTextToSize(bullet, maxWidth - 14);
      ensureSpace(lines.length * 13 * scale + 3);
      doc.text('•', marginX + 2, y);
      doc.text(lines, marginX + 13, y);
      y += lines.length * 13 * scale + 3;
    }
  };

  const renderSection = (key: SectionKey) => {
    if (!data.sectionVisibility[key]) return;

    if (key === 'summary') {
      const text =
        data.summary.activeMode === 'objective'
          ? data.summary.careerObjective.trim()
          : data.summary.professionalSummary.trim();
      if (!text && !data.summary.headline.trim()) return;
      drawSectionHeading(
        data.summary.activeMode === 'objective' ? labels.objective : labels.summary
      );
      if (data.summary.headline.trim()) {
        doc.setFont(baseFont, 'bold');
        doc.setFontSize(9.8 * scale);
        doc.setTextColor(30, 27, 75);
        const hLines = doc.splitTextToSize(data.summary.headline.trim(), maxWidth);
        ensureSpace(hLines.length * 13 * scale + 2);
        doc.text(hLines, marginX, y);
        y += hLines.length * 13 * scale + 3;
      }
      if (text) {
        doc.setFont(baseFont, 'normal');
        doc.setFontSize(9.6 * scale);
        doc.setTextColor(40, 48, 62);
        const lines = doc.splitTextToSize(text, maxWidth);
        ensureSpace(lines.length * 13.5 * scale + 4);
        doc.text(lines, marginX, y);
        y += lines.length * 13.5 * scale + 8;
      }
    }

    if (key === 'experience' && data.experiences.length > 0) {
      const valid = data.experiences.filter((e) => e.jobTitle.trim() || e.company.trim());
      if (valid.length === 0) return;
      drawSectionHeading(labels.experience);
      for (const exp of valid) {
        ensureSpace(36);
        const range = formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking, labels.present);
        const leftTitle = [exp.jobTitle, exp.company].filter(Boolean).join(' — ');
        doc.setFont(baseFont, 'bold');
        doc.setFontSize(10 * scale);
        doc.setTextColor(22, 24, 42);
        const titleLines = doc.splitTextToSize(leftTitle, range ? maxWidth * 0.72 : maxWidth);
        doc.text(titleLines, marginX, y);
        if (range) {
          doc.setFont(baseFont, 'normal');
          doc.setFontSize(9 * scale);
          doc.setTextColor(90, 98, 114);
          doc.text(range, pageWidth - marginX, y, { align: 'right' });
        }
        y += titleLines.length * 13 * scale;
        if (exp.location.trim()) {
          doc.setFont(baseFont, 'italic');
          doc.setFontSize(8.8 * scale);
          doc.setTextColor(100, 110, 125);
          doc.text(exp.location.trim(), marginX, y);
          y += 12 * scale;
        }
        const bullets = [
          ...splitBullets(exp.responsibilities),
          ...splitBullets(exp.achievements),
        ];
        if (bullets.length > 0) renderBullets(bullets);
        y += 6;
      }
    }

    if (key === 'education' && data.education.length > 0) {
      const valid = data.education.filter((e) => e.degree.trim() || e.institution.trim());
      if (valid.length === 0) return;
      drawSectionHeading(labels.education);
      for (const edu of valid) {
        ensureSpace(32);
        const degreeLine = [edu.degree, edu.fieldOfStudy].filter(Boolean).join(' — ');
        const years = [edu.startYear, edu.endYear].filter(Boolean).join(' – ');
        doc.setFont(baseFont, 'bold');
        doc.setFontSize(10 * scale);
        doc.setTextColor(22, 24, 42);
        const dLines = doc.splitTextToSize(degreeLine || edu.institution, years ? maxWidth * 0.76 : maxWidth);
        doc.text(dLines, marginX, y);
        if (years) {
          doc.setFont(baseFont, 'normal');
          doc.setFontSize(9 * scale);
          doc.setTextColor(90, 98, 114);
          doc.text(years, pageWidth - marginX, y, { align: 'right' });
        }
        y += dLines.length * 13 * scale;
        const subMeta = [edu.institution, edu.grade].filter(Boolean).join('  ·  ');
        if (subMeta) {
          doc.setFont(baseFont, 'normal');
          doc.setFontSize(9.2 * scale);
          doc.setTextColor(65, 74, 88);
          doc.text(subMeta, marginX, y);
          y += 13 * scale;
        }
        if (edu.description.trim()) {
          doc.setFont(baseFont, 'normal');
          doc.setFontSize(9.2 * scale);
          doc.setTextColor(75, 85, 99);
          const descLines = doc.splitTextToSize(edu.description.trim(), maxWidth);
          ensureSpace(descLines.length * 12.5 * scale);
          doc.text(descLines, marginX, y);
          y += descLines.length * 12.5 * scale;
        }
        y += 6;
      }
    }

    if (key === 'skills' && data.skills.length > 0) {
      drawSectionHeading(labels.skills);
      const groups: Array<[string, string[]]> = [
        [labels.technicalSkills, data.skills.filter((s) => s.category === 'technical').map((s) => s.name)],
        [labels.industrySkills, data.skills.filter((s) => s.category === 'industry').map((s) => s.name)],
        [labels.softSkills, data.skills.filter((s) => s.category === 'soft').map((s) => s.name)],
        [
          labels.languages,
          data.skills
            .filter((s) => s.category === 'language')
            .map((s) => `${s.name} (${s.proficiency})`),
        ],
      ];
      for (const [groupLabel, items] of groups) {
        if (items.length === 0) continue;
        const line = `${groupLabel}: ${items.join(', ')}`;
        const wrapped = doc.splitTextToSize(line, maxWidth);
        ensureSpace(wrapped.length * 13 * scale + 2);
        doc.setFont(baseFont, 'normal');
        doc.setFontSize(9.5 * scale);
        doc.setTextColor(35, 41, 55);
        doc.text(wrapped, marginX, y);
        y += wrapped.length * 13 * scale + 3;
      }
      y += 6;
    }

    if (key === 'projects' && data.projects.length > 0) {
      const valid = data.projects.filter((p) => p.name.trim());
      if (valid.length === 0) return;
      drawSectionHeading(labels.projects);
      for (const proj of valid) {
        ensureSpace(32);
        doc.setFont(baseFont, 'bold');
        doc.setFontSize(9.9 * scale);
        doc.setTextColor(22, 24, 42);
        const header = [proj.name, proj.role].filter(Boolean).join(' · ');
        doc.text(header, marginX, y);
        y += 13 * scale;
        if (proj.technologies.trim()) {
          doc.setFont(baseFont, 'italic');
          doc.setFontSize(8.8 * scale);
          doc.setTextColor(90, 98, 114);
          doc.text(`Technologies: ${proj.technologies.trim()}`, marginX, y);
          y += 12 * scale;
        }
        if (proj.description.trim()) {
          doc.setFont(baseFont, 'normal');
          doc.setFontSize(9.3 * scale);
          doc.setTextColor(40, 48, 62);
          const lines = doc.splitTextToSize(proj.description.trim(), maxWidth);
          ensureSpace(lines.length * 12.8 * scale);
          doc.text(lines, marginX, y);
          y += lines.length * 12.8 * scale + 2;
        }
        const ach = splitBullets(proj.achievements);
        if (ach.length > 0) renderBullets(ach);
        if (proj.url.trim()) {
          doc.setFont(baseFont, 'normal');
          doc.setFontSize(8.8 * scale);
          doc.setTextColor(isAts ? 60 : ar, isAts ? 60 : ag, isAts ? 60 : ab);
          doc.text(proj.url.trim(), marginX, y);
          y += 12 * scale;
        }
        y += 5;
      }
    }

    if (key === 'certifications' && data.certifications.length > 0) {
      const valid = data.certifications.filter((c) => c.name.trim());
      if (valid.length === 0) return;
      drawSectionHeading(labels.certifications);
      const bullets = valid.map((c) => {
        const dateParts = [c.issueDate, c.expiryDate ? `Exp: ${c.expiryDate}` : '']
          .filter(Boolean)
          .join(' – ');
        return [c.name, c.issuer, dateParts, c.credentialUrl].filter(Boolean).join(' — ');
      });
      renderBullets(bullets);
      y += 5;
    }

    if (key === 'additional' && data.additional.length > 0) {
      const valid = data.additional.filter((a) => a.title.trim());
      if (valid.length === 0) return;
      drawSectionHeading(labels.additional);
      const bullets = valid.map((a) =>
        [`[${a.category}] ${a.title}`, a.organization, a.date, a.details]
          .filter(Boolean)
          .join(' — ')
      );
      renderBullets(bullets);
      y += 5;
    }
  };

  for (const key of data.sectionOrder) {
    renderSection(key);
  }

  addPageNumbers();

  const safeName = (data.personal.fullName || 'rajresumebox-resume')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  const filename = `${safeName}-${data.settings.country}-${data.settings.paperSize
    .toLowerCase()
    .replace(/\s+/g, '')}.pdf`;

  doc.save(filename);
  return { filename, nonLatinWarning: hasNonLatinCharacters(data) };
}

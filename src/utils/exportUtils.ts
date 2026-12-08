import { jsPDF } from 'jspdf';
import { unzipSync, strFromU8 } from 'fflate';

export async function copyToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function downloadTextFile(
  filename: string,
  content: string,
  mimeType = 'text/plain;charset=utf-8'
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export interface PdfBlock {
  heading?: string;
  subheading?: string;
  meta?: string;
  body?: string;
  bullets?: string[];
}

export interface PdfDocumentOptions {
  title: string;
  subtitle?: string;
  contactLine?: string;
  accentHex?: string;
  blocks: PdfBlock[];
  filename: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return [23, 37, 84];
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

export function downloadStructuredPdf(options: PdfDocumentOptions): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 48;
  const maxWidth = pageWidth - marginX * 2;
  const [r, g, b] = hexToRgb(options.accentHex || '#172554');
  let y = 52;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 50;
    }
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(r, g, b);
  const titleLines = doc.splitTextToSize(options.title || 'Document', maxWidth);
  doc.text(titleLines, marginX, y);
  y += titleLines.length * 24;

  if (options.subtitle) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11.5);
    doc.setTextColor(71, 85, 105);
    const subLines = doc.splitTextToSize(options.subtitle, maxWidth);
    doc.text(subLines, marginX, y);
    y += subLines.length * 16;
  }

  if (options.contactLine) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(100, 116, 139);
    const contactLines = doc.splitTextToSize(options.contactLine, maxWidth);
    doc.text(contactLines, marginX, y + 2);
    y += contactLines.length * 14 + 4;
  }

  // Divider
  doc.setDrawColor(r, g, b);
  doc.setLineWidth(1.2);
  doc.line(marginX, y + 4, pageWidth - marginX, y + 4);
  y += 22;

  for (const block of options.blocks) {
    if (block.heading) {
      ensureSpace(34);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11.5);
      doc.setTextColor(r, g, b);
      doc.text(block.heading.toUpperCase(), marginX, y);
      y += 6;
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.75);
      doc.line(marginX, y, pageWidth - marginX, y);
      y += 14;
    }

    if (block.subheading || block.meta) {
      ensureSpace(24);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(23, 32, 51);
      if (block.subheading) {
        const subLines = doc.splitTextToSize(block.subheading, block.meta ? maxWidth * 0.72 : maxWidth);
        doc.text(subLines, marginX, y);
        if (block.meta) {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9.5);
          doc.setTextColor(100, 116, 139);
          doc.text(block.meta, pageWidth - marginX, y, { align: 'right' });
        }
        y += subLines.length * 14;
      } else if (block.meta) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(100, 116, 139);
        doc.text(block.meta, marginX, y);
        y += 14;
      }
    }

    if (block.body) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(30, 41, 59);
      const paragraphs = block.body.split('\n');
      for (const para of paragraphs) {
        if (!para.trim()) {
          y += 8;
          continue;
        }
        const lines = doc.splitTextToSize(para, maxWidth);
        ensureSpace(lines.length * 14 + 4);
        doc.text(lines, marginX, y);
        y += lines.length * 14 + 4;
      }
    }

    if (block.bullets && block.bullets.length > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(30, 41, 59);
      for (const bullet of block.bullets) {
        if (!bullet.trim()) continue;
        const lines = doc.splitTextToSize(bullet.trim(), maxWidth - 14);
        ensureSpace(lines.length * 14 + 3);
        doc.text('•', marginX + 2, y);
        doc.text(lines, marginX + 14, y);
        y += lines.length * 14 + 3;
      }
    }

    y += 6;
  }

  doc.save(options.filename.endsWith('.pdf') ? options.filename : `${options.filename}.pdf`);
}

export function downloadPlainLetterPdf(title: string, bodyText: string, filename: string): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 56;
  const maxWidth = pageWidth - marginX * 2;
  let y = 60;

  if (title) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(23, 37, 84);
    doc.text(title, marginX, y);
    y += 10;
    doc.setDrawColor(23, 37, 84);
    doc.setLineWidth(0.9);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 24;
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(23, 32, 51);

  const paragraphs = bodyText.split('\n');
  for (const para of paragraphs) {
    if (!para.trim()) {
      y += 10;
      continue;
    }
    const lines = doc.splitTextToSize(para, maxWidth);
    if (y + lines.length * 15 > pageHeight - 54) {
      doc.addPage();
      y = 56;
    }
    doc.text(lines, marginX, y);
    y += lines.length * 15 + 3;
  }

  doc.save(filename.endsWith('.pdf') ? filename : `${filename}.pdf`);
}

export interface FileExtractionResult {
  text: string;
  warning?: string;
}

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
const SUPPORTED_EXTENSIONS = ['.txt', '.md', '.docx', '.html', '.htm', '.rtf', '.pdf'];

export async function extractResumeFileText(file: File): Promise<FileExtractionResult> {
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error('File exceeds the 5 MB browser upload limit. Please upload a smaller file.');
  }

  const lowerName = file.name.toLowerCase();
  const ext = SUPPORTED_EXTENSIONS.find((e) => lowerName.endsWith(e));
  if (!ext) {
    throw new Error(
      'Unsupported file type. Supported formats: .txt, .docx, .md, .html, .rtf, and text-based .pdf files.'
    );
  }

  if (ext === '.txt' || ext === '.md') {
    const text = await file.text();
    return { text: text.trim() };
  }

  if (ext === '.html' || ext === '.htm') {
    const html = await file.text();
    const parser = new DOMParser();
    const parsed = parser.parseFromString(html, 'text/html');
    return { text: (parsed.body.textContent || '').replace(/\s+\n/g, '\n').trim() };
  }

  if (ext === '.rtf') {
    const raw = await file.text();
    const cleaned = raw
      .replace(/\\par[d]?/g, '\n')
      .replace(/\{\*?\\[^{}]+}|[{}]|\\\n?[A-Za-z]+\n?(?:-?\d+)?[ ]?/g, ' ')
      .replace(/[ \t]{2,}/g, ' ')
      .trim();
    return { text: cleaned };
  }

  if (ext === '.docx') {
    const buffer = new Uint8Array(await file.arrayBuffer());
    try {
      const files = unzipSync(buffer);
      const xmlBytes = files['word/document.xml'];
      if (!xmlBytes) {
        throw new Error('Could not find document XML inside this .docx file.');
      }
      const xmlStr = strFromU8(xmlBytes);
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlStr, 'application/xml');
      const paragraphs = Array.from(xmlDoc.getElementsByTagName('w:p'));
      const lines = paragraphs
        .map((p) => {
          const texts = Array.from(p.getElementsByTagName('w:t')).map((t) => t.textContent || '');
          return texts.join('');
        })
        .filter((line) => line.trim().length > 0);
      const extracted = lines.join('\n').trim();
      if (!extracted) {
        return {
          text: '',
          warning:
            'No readable paragraph text was found in this .docx file. If your resume uses images or text boxes, please copy and paste the text directly below.',
        };
      }
      return { text: extracted };
    } catch {
      throw new Error(
        'Unable to read this .docx archive locally. Please ensure it is a valid Word (.docx) file or paste your resume text below.'
      );
    }
  }

  // Best-effort client-side extraction for uncompressed PDF text streams
  if (ext === '.pdf') {
    const buffer = await file.arrayBuffer();
    const raw = new TextDecoder('latin1').decode(buffer);
    const matches: string[] = [];
    const textParenRegex = /\(([^()\\]*(?:\\.[^()\\]*)*)\)\s*Tj/g;
    let match: RegExpExecArray | null;
    while ((match = textParenRegex.exec(raw)) !== null) {
      const decoded = match[1]
        .replace(/\\n/g, '\n')
        .replace(/\\r/g, '\n')
        .replace(/\\t/g, ' ')
        .replace(/\\\(/g, '(')
        .replace(/\\\)/g, ')')
        .replace(/\\\\/g, '\\');
      if (/[A-Za-z0-9]/.test(decoded)) {
        matches.push(decoded);
      }
    }

    const tjArrayRegex = /\[([^\]]+)\]\s*TJ/g;
    while ((match = tjArrayRegex.exec(raw)) !== null) {
      const inner = match[1];
      const parts = inner.match(/\(([^()\\]*(?:\\.[^()\\]*)*)\)/g);
      if (parts) {
        const line = parts
          .map((p) => p.slice(1, -1).replace(/\\\(/g, '(').replace(/\\\)/g, ')'))
          .join('');
        if (/[A-Za-z0-9]/.test(line)) {
          matches.push(line);
        }
      }
    }

    const extracted = matches.join(' ').replace(/\s{2,}/g, ' ').trim();
    if (extracted.length < 60) {
      return {
        text: extracted,
        warning:
          'This PDF uses compressed or image-based encoding that cannot be fully parsed purely in the browser without uploading it to a server. To keep your data private, please copy your resume text from your PDF viewer and paste it into the editor below.',
      };
    }

    return {
      text: extracted,
      warning:
        'Extracted readable text from PDF locally. Please review the pasted text below to ensure line breaks and sections look accurate before analyzing.',
    };
  }

  return { text: '' };
}

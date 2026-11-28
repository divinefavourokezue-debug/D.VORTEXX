import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import {
  FOUNDER_INFO,
  PROJECTS_DATA,
  SKILLS_CATEGORIES,
  ACHIEVEMENTS_DATA,
  EXPERIENCE_TIMELINE,
  EDUCATION_DATA,
  PROFESSIONAL_STRENGTHS,
  LANGUAGES,
} from '../data/cvData';
import {
  Download,
  CheckCircle2,
  X,
  ExternalLink,
  Award,
  Sparkles,
  Loader2,
  MapPin,
  Mail,
  Phone,
  Github,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface InteractiveCVProps {
  isOpenModal?: boolean;
  onCloseModal?: () => void;
}

interface CompressedImage {
  dataUrl: string;
  width: number;
  height: number;
}

const compressImageToJpeg = (
  src: string,
  maxWidth: number,
  maxHeight: number,
  quality = 0.72,
  portraitUpperCrop = false
): Promise<CompressedImage | null> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }

        let sx = 0;
        let sy = 0;
        let sw = img.naturalWidth || img.width;
        let sh = img.naturalHeight || img.height;

        // Frame full-body portrait around head & upper torso for a crisp CV headshot
        if (portraitUpperCrop && sh > sw * 1.3) {
          const targetAspect = maxWidth / maxHeight;
          const cropH = Math.min(sh, sw / targetAspect);
          sx = 0;
          sy = Math.max(0, Math.round(sh * 0.14));
          if (sy + cropH > sh) {
            sy = Math.max(0, sh - cropH);
          }
          sh = cropH;
        }

        const scale = Math.min(maxWidth / sw, maxHeight / sh, 1);
        const outW = Math.max(1, Math.round(sw * scale));
        const outH = Math.max(1, Math.round(sh * scale));

        canvas.width = outW;
        canvas.height = outH;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, outW, outH);
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);

        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve({ dataUrl, width: outW, height: outH });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
};

export const InteractiveCV: React.FC<InteractiveCVProps> = ({ isOpenModal, onCloseModal }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const buildCvPdf = async (imageQuality: number): Promise<Blob> => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pageW = doc.internal.pageSize.getWidth(); // 210mm
    const pageH = doc.internal.pageSize.getHeight(); // 297mm
    const marginX = 14;
    const contentW = pageW - marginX * 2;
    let y = 14;

    const ensureSpace = (neededMm: number) => {
      if (y + neededMm > pageH - 16) {
        doc.addPage();
        y = 16;
      }
    };

    const drawSectionHeader = (title: string) => {
      ensureSpace(12);
      doc.setFont('times', 'bolditalic');
      doc.setFontSize(10.5);
      doc.setTextColor(225, 29, 72); // Crimson #E11D48
      doc.text(title.toUpperCase(), marginX, y);
      y += 1.8;
      doc.setDrawColor(225, 29, 72);
      doc.setLineWidth(0.45);
      doc.line(marginX, y, pageW - marginX, y);
      y += 5;
    };

    // Compress portrait, logo, and project thumbnails in parallel so PDF stays tiny (< 3MB)
    const [portraitImg, logoImg, ...projectImgs] = await Promise.all([
      compressImageToJpeg(FOUNDER_INFO.cvPortraitUrl, 270, 340, imageQuality, true),
      compressImageToJpeg(FOUNDER_INFO.logoUrl, 120, 120, imageQuality, false),
      ...PROJECTS_DATA.map((p) => compressImageToJpeg(p.image, 320, 180, Math.max(0.55, imageQuality - 0.08), false)),
    ]);

    // --- HEADER BANNER ---
    const headerH = 44;
    doc.setFillColor(15, 23, 42); // Slate-900
    doc.roundedRect(marginX, y, contentW, headerH, 3, 3, 'F');

    // Crimson accent bar on left
    doc.setFillColor(225, 29, 72);
    doc.roundedRect(marginX, y, 2.8, headerH, 1.4, 1.4, 'F');

    // Founder Portrait inside header (left)
    const photoX = marginX + 6;
    const photoY = y + 4;
    const photoW = 28;
    const photoH = 36;
    if (portraitImg) {
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(photoX - 0.6, photoY - 0.6, photoW + 1.2, photoH + 1.2, 2, 2, 'F');
      doc.addImage(portraitImg.dataUrl, 'JPEG', photoX, photoY, photoW, photoH, undefined, 'FAST');
    }

    // D.VORTEXX emblem top-right
    if (logoImg) {
      doc.addImage(logoImg.dataUrl, 'JPEG', pageW - marginX - 16, y + 4.5, 11, 11, undefined, 'FAST');
    }

    const textX = portraitImg ? photoX + photoW + 5.5 : marginX + 7;
    const maxHeaderTextW = pageW - marginX - textX - 18;

    doc.setFont('times', 'bolditalic');
    doc.setFontSize(8);
    doc.setTextColor(251, 113, 133); // Rose-400
    doc.text(`${FOUNDER_INFO.companyName} · OFFICIAL CURRICULUM VITAE`, textX, y + 8);

    doc.setFont('times', 'bolditalic');
    doc.setFontSize(16);
    doc.setTextColor(255, 255, 255);
    doc.text(FOUNDER_INFO.fullName, textX, y + 15.5, { maxWidth: maxHeaderTextW });

    doc.setFont('times', 'bolditalic');
    doc.setFontSize(8.8);
    doc.setTextColor(226, 232, 240);
    doc.text(FOUNDER_INFO.titles.slice(0, 3).join('  |  '), textX, y + 22, { maxWidth: maxHeaderTextW });

    doc.setFont('times', 'bolditalic');
    doc.setFontSize(8);
    doc.setTextColor(203, 213, 225);
    doc.text(
      `Location: ${FOUNDER_INFO.location}   |   Phone / WhatsApp: ${FOUNDER_INFO.phone}`,
      textX,
      y + 29.5
    );
    doc.text(
      `Email: ${FOUNDER_INFO.email}   |   GitHub: github.com/divinefavourokezue-debug`,
      textX,
      y + 34.5
    );
    doc.setTextColor(251, 113, 133);
    doc.text(`Preferred Name: ${FOUNDER_INFO.preferredName}   |   Brand: ${FOUNDER_INFO.companyName}`, textX, y + 39.5);

    y += headerH + 8;

    // --- EXECUTIVE SUMMARY ---
    drawSectionHeader('Executive Summary');
    doc.setFont('times', 'bolditalic');
    doc.setFontSize(9.2);
    doc.setTextColor(30, 41, 59);
    const summaryLines = doc.splitTextToSize(FOUNDER_INFO.summary, contentW);
    doc.text(summaryLines, marginX, y);
    y += summaryLines.length * 4.3 + 5;

    // --- KEY ACHIEVEMENTS & IMPACT ---
    drawSectionHeader('Key Achievements & Impact');
    doc.setFontSize(8.8);
    ACHIEVEMENTS_DATA.forEach((ach) => {
      const lines = doc.splitTextToSize(ach, contentW - 6);
      ensureSpace(lines.length * 4.1 + 2);
      doc.setFillColor(225, 29, 72);
      doc.circle(marginX + 1.5, y - 1.1, 0.8, 'F');
      doc.setFont('times', 'bolditalic');
      doc.setTextColor(30, 41, 59);
      doc.text(lines, marginX + 5, y);
      y += lines.length * 4.1 + 1.8;
    });
    y += 4;

    // --- TECHNICAL SKILLS MATRIX ---
    drawSectionHeader('Technical Skills & Capabilities');
    SKILLS_CATEGORIES.forEach((cat) => {
      const skillText = cat.skills.map((s) => s.name).join(' · ');
      const lines = doc.splitTextToSize(`${cat.title}: ${skillText}`, contentW);
      ensureSpace(lines.length * 4.2 + 2.5);
      doc.setFont('times', 'bolditalic');
      doc.setFontSize(9);
      doc.setTextColor(15, 23, 42);
      doc.text(`${cat.title}:`, marginX, y);
      y += 4;
      doc.setFont('times', 'bolditalic');
      doc.setFontSize(8.6);
      doc.setTextColor(51, 65, 85);
      const valLines = doc.splitTextToSize(skillText, contentW);
      doc.text(valLines, marginX, y);
      y += valLines.length * 4 + 2.5;
    });
    y += 3;

    // --- WORK & PROJECT EXPERIENCE ---
    drawSectionHeader('Experience & Leadership');
    EXPERIENCE_TIMELINE.forEach((exp) => {
      ensureSpace(18);
      doc.setFont('times', 'bolditalic');
      doc.setFontSize(9.6);
      doc.setTextColor(15, 23, 42);
      doc.text(`${exp.role} — ${exp.company}`, marginX, y);

      doc.setFont('times', 'bolditalic');
      doc.setFontSize(8.3);
      doc.setTextColor(225, 29, 72);
      doc.text(exp.period, pageW - marginX, y, { align: 'right' });
      y += 4;

      doc.setFont('times', 'bolditalic');
      doc.setFontSize(8.2);
      doc.setTextColor(100, 116, 139);
      const subLine = exp.projectLink ? `${exp.tag}  ·  ${exp.projectLink}` : exp.tag;
      doc.text(subLine, marginX, y);
      y += 4.3;

      doc.setFont('times', 'bolditalic');
      doc.setFontSize(8.6);
      doc.setTextColor(51, 65, 85);
      exp.responsibilities.forEach((resp) => {
        const rLines = doc.splitTextToSize(resp, contentW - 6);
        ensureSpace(rLines.length * 4 + 1.5);
        doc.text('•', marginX + 1.5, y);
        doc.text(rLines, marginX + 5, y);
        y += rLines.length * 4 + 1.2;
      });
      y += 3;
    });

    // --- FEATURED LIVE PORTFOLIO PROJECTS (WITH COMPRESSED PREVIEW PICS) ---
    drawSectionHeader('Shipped Live Platforms & Portfolio Showcase');
    const cardW = (contentW - 6) / 2;
    const cardH = 44;
    for (let i = 0; i < PROJECTS_DATA.length; i += 2) {
      ensureSpace(cardH + 5);
      const rowProjects = PROJECTS_DATA.slice(i, i + 2);
      rowProjects.forEach((proj, colIdx) => {
        const cx = marginX + colIdx * (cardW + 6);
        const cy = y;
        const thumb = projectImgs[i + colIdx];

        doc.setDrawColor(226, 232, 240);
        doc.setFillColor(248, 250, 252);
        doc.roundedRect(cx, cy, cardW, cardH, 2, 2, 'FD');

        if (thumb) {
          doc.addImage(thumb.dataUrl, 'JPEG', cx + 2.5, cy + 2.5, 34, 19.2, undefined, 'FAST');
        }

        const infoX = thumb ? cx + 38.5 : cx + 3;
        const infoW = cardW - (thumb ? 41 : 6);

        doc.setFont('times', 'bolditalic');
        doc.setFontSize(9);
        doc.setTextColor(15, 23, 42);
        doc.text(proj.title, infoX, cy + 6.5, { maxWidth: infoW });

        doc.setFont('times', 'bolditalic');
        doc.setFontSize(7.4);
        doc.setTextColor(225, 29, 72);
        const subText = proj.year ? `${proj.year} · ${proj.subtitle}` : proj.subtitle;
        const subLines = doc.splitTextToSize(subText, infoW);
        doc.text(subLines.slice(0, 2), infoX, cy + 10.5);

        if (proj.link) {
          doc.setFont('times', 'bolditalic');
          doc.setFontSize(7);
          doc.setTextColor(37, 99, 235);
          doc.textWithLink(proj.link.replace('https://', ''), infoX, cy + 20, { url: proj.link });
        }

        doc.setFont('times', 'bolditalic');
        doc.setFontSize(7.4);
        doc.setTextColor(51, 65, 85);
        const descLines = doc.splitTextToSize(proj.overview, cardW - 5);
        doc.text(descLines.slice(0, 3), cx + 2.5, cy + 26.5);

        doc.setFont('times', 'bolditalic');
        doc.setFontSize(6.9);
        doc.setTextColor(100, 116, 139);
        doc.text(`Stack: ${proj.techStack.slice(0, 4).join(' · ')}`, cx + 2.5, cy + cardH - 3, {
          maxWidth: cardW - 5,
        });
      });
      y += cardH + 4.5;
    }
    y += 2;

    // --- EDUCATION, LANGUAGES & STRENGTHS ---
    ensureSpace(44);
    drawSectionHeader('Education, Languages & Core Strengths');
    doc.setFont('times', 'bolditalic');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(EDUCATION_DATA.title, marginX, y);
    doc.setFont('times', 'bolditalic');
    doc.setFontSize(8.3);
    doc.setTextColor(225, 29, 72);
    doc.text(EDUCATION_DATA.period, pageW - marginX, y, { align: 'right' });
    y += 4.3;

    doc.setFont('times', 'bolditalic');
    doc.setFontSize(8.6);
    doc.setTextColor(51, 65, 85);
    const eduLines = doc.splitTextToSize(EDUCATION_DATA.approach, contentW);
    doc.text(eduLines, marginX, y);
    y += eduLines.length * 4 + 3;

    doc.setFont('times', 'bolditalic');
    doc.setFontSize(8.6);
    doc.setTextColor(15, 23, 42);
    const langLabel = 'Languages: ';
    doc.text(langLabel, marginX, y);
    const langLabelW = doc.getTextWidth(langLabel);
    doc.setFont('times', 'bolditalic');
    doc.setTextColor(51, 65, 85);
    doc.text(LANGUAGES.map((l) => `${l.name} (${l.proficiency})`).join('  ·  '), marginX + langLabelW, y, {
      maxWidth: contentW - langLabelW,
    });
    y += 5;

    doc.setFont('times', 'bolditalic');
    doc.setTextColor(15, 23, 42);
    const strLabel = 'Core Strengths: ';
    doc.text(strLabel, marginX, y);
    const strLabelW = doc.getTextWidth(strLabel);
    doc.setFont('times', 'bolditalic');
    doc.setTextColor(51, 65, 85);
    const strLines = doc.splitTextToSize(PROFESSIONAL_STRENGTHS.join(' · '), contentW - strLabelW - 1);
    doc.text(strLines, marginX + strLabelW, y);

    // Page numbers footer
    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      doc.setFont('times', 'bolditalic');
      doc.setFontSize(7.5);
      doc.setTextColor(148, 163, 184);
      doc.text(
        `${FOUNDER_INFO.fullName} — ${FOUNDER_INFO.companyName} | ${FOUNDER_INFO.email}`,
        marginX,
        pageH - 7
      );
      doc.text(`Page ${p} of ${totalPages}`, pageW - marginX, pageH - 7, { align: 'right' });
    }

    return doc.output('blob');
  };

  const handleDownloadPdf = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      const maxBytes = 2.8 * 1024 * 1024; // Strictly stay well under 3MB
      let blob = await buildCvPdf(0.72);
      if (blob.size > maxBytes) {
        blob = await buildCvPdf(0.5);
      }
      if (blob.size > maxBytes) {
        blob = await buildCvPdf(0.35);
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Divine_Favour_Ugochukwu_Okezue_CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    } finally {
      setIsDownloading(false);
    }
  };

  const Content = (
    <div className="space-y-8 text-slate-900">
      {/* Header Info with Portrait Pic & D.VORTEXX Logo */}
      <div className="bg-gradient-to-r from-slate-950 via-red-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 border border-red-500/30">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 relative z-10">
          {/* Compressed Portrait Picture */}
          <div className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-2xl overflow-hidden border-2 border-red-400/80 shadow-xl shrink-0 bg-slate-900">
            <img
              src={FOUNDER_INFO.cvPortraitUrl}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = FOUNDER_INFO.portraitUrl;
              }}
              alt={FOUNDER_INFO.fullName}
              className="w-full h-full object-cover object-[50%_18%]"
            />
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono bg-red-600 text-white px-2.5 py-0.5 rounded font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                <img
                  src={FOUNDER_INFO.logoUrl}
                  alt={FOUNDER_INFO.companyName}
                  className="w-3.5 h-3.5 rounded-sm object-cover"
                />
                {FOUNDER_INFO.companyName} · Official CV
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black font-heading tracking-tight">
              {FOUNDER_INFO.fullName}
            </h2>
            <p className="text-xs sm:text-sm text-rose-200 font-mono">
              {FOUNDER_INFO.titles.join(' · ')}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300 pt-1 font-medium">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-red-400" />
                {FOUNDER_INFO.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-red-400" />
                {FOUNDER_INFO.email}
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-red-400" />
                {FOUNDER_INFO.phone}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={handleDownloadPdf}
          disabled={isDownloading}
          className="relative z-10 px-5 py-3 text-xs font-bold text-white bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-700 hover:to-rose-800 disabled:opacity-70 rounded-xl transition-all shadow-lg shadow-red-600/30 flex items-center gap-2 font-mono shrink-0 cursor-pointer"
        >
          {isDownloading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Preparing Compressed PDF...</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Download PDF CV</span>
            </>
          )}
        </button>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Column */}
        <div className="md:col-span-4 space-y-6">
          {/* Identity & Brand */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-red-300 shadow-xs space-y-3 transition-colors">
            <h3 className="text-xs font-mono text-red-600 font-bold uppercase tracking-wider">Identity & Brand</h3>
            <div className="space-y-2 text-xs text-slate-700 font-medium">
              <div><strong className="text-slate-900">Full Name:</strong> {FOUNDER_INFO.fullName}</div>
              <div><strong className="text-slate-900">Preferred Name:</strong> {FOUNDER_INFO.preferredName}</div>
              <div><strong className="text-slate-900">Company:</strong> {FOUNDER_INFO.companyName}</div>
              <div><strong className="text-slate-900">Primary Role:</strong> Full-Stack Software Engineer</div>
              <a
                href={FOUNDER_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-red-600 hover:text-red-700 font-bold pt-1"
              >
                <Github className="w-3.5 h-3.5" />
                <span>github.com/divinefavourokezue-debug</span>
              </a>
            </div>
          </div>

          {/* Core Technical Skills */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-red-300 shadow-xs space-y-4 transition-colors">
            <h3 className="text-xs font-mono text-red-600 font-bold uppercase tracking-wider">Technical Stack</h3>
            <div className="space-y-3">
              {SKILLS_CATEGORIES.map((cat) => (
                <div key={cat.title} className="space-y-1.5">
                  <div className="text-[11px] font-bold text-slate-900">{cat.title}</div>
                  <div className="flex flex-wrap gap-1">
                    {cat.skills.map((s) => (
                      <span
                        key={s.name}
                        className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-mono text-slate-700 font-semibold"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-red-300 shadow-xs space-y-3 transition-colors">
            <h3 className="text-xs font-mono text-red-600 font-bold uppercase tracking-wider">Languages</h3>
            <div className="space-y-2">
              {LANGUAGES.map((lang) => (
                <div key={lang.name} className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-800">{lang.name}</span>
                  <span className="text-slate-500 font-mono">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-red-300 shadow-xs space-y-3 transition-colors">
            <h3 className="text-xs font-mono text-red-600 font-bold uppercase tracking-wider">Engineering Strengths</h3>
            <ul className="space-y-2">
              {PROFESSIONAL_STRENGTHS.map((str, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column */}
        <div className="md:col-span-8 space-y-6">
          {/* Summary */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-red-300 shadow-xs space-y-2 transition-colors">
            <h3 className="text-xs font-mono text-red-600 font-bold uppercase tracking-wider">Executive Summary</h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">{FOUNDER_INFO.summary}</p>
          </div>

          {/* Key Achievements & Impact */}
          <div className="bg-gradient-to-br from-red-50/80 to-white rounded-xl p-6 border border-red-200 shadow-xs space-y-3">
            <h3 className="text-xs font-mono text-red-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-4 h-4 text-red-600" />
              <span>Key Achievements & Milestones</span>
            </h3>
            <ul className="space-y-2">
              {ACHIEVEMENTS_DATA.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-800 font-medium leading-relaxed">
                  <Sparkles className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Shipped Live Platforms with Preview Pics */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-red-300 shadow-xs space-y-4 transition-colors">
            <h3 className="text-xs font-mono text-red-600 font-bold uppercase tracking-wider">
              Shipped Platforms & Portfolio Visuals ({PROJECTS_DATA.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROJECTS_DATA.map((project) => (
                <div
                  key={project.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden flex flex-col hover:border-red-300 transition-colors"
                >
                  <div className="aspect-video bg-slate-900 overflow-hidden border-b border-slate-200">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xs font-black font-heading text-slate-900">{project.title}</h4>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] font-mono font-bold text-red-600 hover:text-red-800 inline-flex items-center gap-1"
                          >
                            <span>Live</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <div className="text-[10px] font-mono text-red-600 font-semibold">
                        {project.year ? `${project.year} · ${project.subtitle}` : project.subtitle}
                      </div>
                      <p className="text-[11px] text-slate-600 line-clamp-2 mt-1 leading-relaxed">{project.overview}</p>
                    </div>
                    <div className="flex flex-wrap gap-1 pt-1.5">
                      {project.techStack.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[9px] font-mono font-bold text-slate-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-red-300 shadow-xs space-y-6 transition-colors">
            <h3 className="text-xs font-mono text-red-600 font-bold uppercase tracking-wider">Work & Project Experience</h3>
            <div className="space-y-6">
              {EXPERIENCE_TIMELINE.map((exp) => (
                <div key={exp.role + exp.company} className="border-b border-slate-200 pb-5 last:border-b-0 last:pb-0 space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {exp.role} — <span className="text-red-600 font-mono">{exp.company}</span>
                      </h4>
                      <span className="text-[11px] font-mono text-slate-500 font-semibold">{exp.tag}</span>
                    </div>
                    <span className="text-[11px] font-mono text-red-700 font-bold bg-red-50 px-2 py-0.5 rounded border border-red-200 shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-1.5 pt-1">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="text-xs text-slate-700 flex items-start gap-2 font-medium">
                        <span className="text-red-600 font-bold">·</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-red-300 shadow-xs space-y-3 transition-colors">
            <h3 className="text-xs font-mono text-red-600 font-bold uppercase tracking-wider">Education & Continuous Learning</h3>
            <div className="flex justify-between items-start gap-3">
              <div>
                <h4 className="text-sm font-bold text-slate-900">{EDUCATION_DATA.title}</h4>
                <p className="text-xs text-slate-600 mt-1 font-medium">{EDUCATION_DATA.approach}</p>
              </div>
              <span className="text-[11px] font-mono text-red-700 font-bold bg-red-50 px-2 py-0.5 rounded border border-red-200 shrink-0">
                {EDUCATION_DATA.period}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {EDUCATION_DATA.studyTopics.map((topic) => (
                <span
                  key={topic}
                  className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-mono text-slate-700 font-medium"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      {isOpenModal ? (
        <div key="cv-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseModal}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="relative w-full max-w-5xl bg-white rounded-2xl border border-red-200 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto my-8 z-10"
          >
            <div className="flex justify-between items-center pb-4 mb-6 border-b border-slate-200">
              <span className="text-xs font-mono text-red-600 font-bold">
                {FOUNDER_INFO.companyName} OFFICIAL CV · {FOUNDER_INFO.preferredName.toUpperCase()}
              </span>
              <button
                onClick={onCloseModal}
                className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {Content}
          </motion.div>
        </div>
      ) : (
        <section id="cv" className="py-24 bg-slate-50/60 relative border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{Content}</div>
        </section>
      )}
    </AnimatePresence>
  );
};

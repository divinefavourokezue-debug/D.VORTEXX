import React from 'react';
import { FOUNDER_INFO, PROJECTS_DATA, SKILLS_CATEGORIES, EXPERIENCE_TIMELINE, EDUCATION_DATA, PROFESSIONAL_STRENGTHS, LANGUAGES } from '../data/cvData';
import { Download, FileText, CheckCircle2, Globe, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface InteractiveCVProps {
  isOpenModal?: boolean;
  onCloseModal?: () => void;
}

export const InteractiveCV: React.FC<InteractiveCVProps> = ({ isOpenModal, onCloseModal }) => {
  const handleDownloadPdf = () => {
    const cvWindow = window.open('', '_blank');
    if (!cvWindow) return;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${FOUNDER_INFO.fullName} - CV</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; color: #0f172a; line-height: 1.5; }
          h1 { margin-bottom: 2px; font-size: 24px; color: #1e293b; }
          .title { font-weight: bold; color: #e11d48; margin-bottom: 10px; font-size: 14px; }
          .contact { font-size: 12px; color: #475569; margin-bottom: 20px; border-bottom: 2px solid #e11d48; padding-bottom: 12px; }
          h2 { font-size: 15px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; color: #e11d48; text-transform: uppercase; margin-top: 20px; }
          p, li { font-size: 12px; color: #334155; }
          ul { padding-left: 18px; }
          .section { margin-bottom: 18px; }
          .item-title { font-weight: bold; font-size: 13px; color: #0f172a; }
          .item-date { float: right; font-size: 11px; color: #e11d48; font-weight: bold; }
          .tag { font-style: italic; color: #475569; font-size: 11px; }
        </style>
      </head>
      <body>
        <h1>${FOUNDER_INFO.fullName}</h1>
        <div class="title">${FOUNDER_INFO.titles.join(' | ')}</div>
        <div class="contact">
          Location: ${FOUNDER_INFO.location} | Email: ${FOUNDER_INFO.email} | Phone: ${FOUNDER_INFO.phone}<br/>
          GitHub: ${FOUNDER_INFO.github} | Preferred Name: ${FOUNDER_INFO.preferredName}
        </div>

        <div class="section">
          <h2>Professional Summary</h2>
          <p>${FOUNDER_INFO.summary}</p>
        </div>

        <div class="section">
          <h2>Technical Skills</h2>
          ${SKILLS_CATEGORIES.map(cat => `
            <div style="margin-bottom: 8px;">
              <strong>${cat.title}:</strong> ${cat.skills.map(s => s.name).join(', ')}
            </div>
          `).join('')}
        </div>

        <div class="section">
          <h2>Experience & Roles</h2>
          ${EXPERIENCE_TIMELINE.map(exp => `
            <div style="margin-bottom: 12px;">
              <span class="item-date">${exp.period}</span>
              <div class="item-title">${exp.role} - ${exp.company}</div>
              <div class="tag">${exp.tag}</div>
              <ul>
                ${exp.responsibilities.map(r => `<li>${r}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>

        <div class="section">
          <h2>Education</h2>
          <div class="item-title">${EDUCATION_DATA.title}</div>
          <p>${EDUCATION_DATA.approach} (${EDUCATION_DATA.period})</p>
        </div>
      </body>
      </html>
    `;

    cvWindow.document.write(htmlContent);
    cvWindow.document.close();
    setTimeout(() => {
      cvWindow.print();
    }, 500);
  };

  const Content = (
    <div className="space-y-8 text-slate-900">
      {/* Header Info */}
      <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 relative z-10">
          <span className="text-xs font-mono bg-white/20 text-white px-2.5 py-1 rounded font-bold uppercase tracking-wider inline-block">
            Official Curriculum Vitae
          </span>
          <h2 className="text-2xl sm:text-3xl font-black font-heading">{FOUNDER_INFO.fullName}</h2>
          <p className="text-xs sm:text-sm text-red-100 font-mono">{FOUNDER_INFO.titles.join(' · ')}</p>
          <div className="flex flex-wrap items-center gap-3 text-xs text-red-100 pt-1 font-medium">
            <span>{FOUNDER_INFO.location}</span>
            <span>·</span>
            <span>{FOUNDER_INFO.email}</span>
            <span>·</span>
            <span>{FOUNDER_INFO.phone}</span>
          </div>
        </div>

        <button
          onClick={handleDownloadPdf}
          className="relative z-10 px-5 py-3 text-xs font-bold text-red-700 bg-white hover:bg-red-50 rounded-xl transition-all shadow-md flex items-center gap-2 font-mono shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Print / Export PDF</span>
        </button>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Column */}
        <div className="md:col-span-4 space-y-6">
          {/* Key Details */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-red-300 shadow-xs space-y-3 transition-colors">
            <h3 className="text-xs font-mono text-red-600 font-bold uppercase tracking-wider">Identity & Preferences</h3>
            <div className="space-y-2 text-xs text-slate-700 font-medium">
              <div><strong className="text-slate-900">Preferred Name:</strong> {FOUNDER_INFO.preferredName}</div>
              <div><strong className="text-slate-900">Primary Discipline:</strong> Full-Stack Software Engineering</div>
              <div><strong className="text-slate-900">GitHub:</strong> {FOUNDER_INFO.github}</div>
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

          {/* Experience */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-red-300 shadow-xs space-y-6 transition-colors">
            <h3 className="text-xs font-mono text-red-600 font-bold uppercase tracking-wider">Work & Project Experience</h3>
            <div className="space-y-6">
              {EXPERIENCE_TIMELINE.map((exp) => (
                <div key={exp.role + exp.company} className="border-b border-slate-200 pb-5 last:border-b-0 last:pb-0 space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{exp.role} — <span className="text-red-600 font-mono">{exp.company}</span></h4>
                      <span className="text-[11px] font-mono text-slate-500 font-semibold">{exp.tag}</span>
                    </div>
                    <span className="text-[11px] font-mono text-red-700 font-bold bg-red-50 px-2 py-0.5 rounded border border-red-200">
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
            <h3 className="text-xs font-mono text-red-600 font-bold uppercase tracking-wider">Education & Professional Development</h3>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-sm font-bold text-slate-900">{EDUCATION_DATA.title}</h4>
                <p className="text-xs text-slate-600 mt-1 font-medium">{EDUCATION_DATA.approach}</p>
              </div>
              <span className="text-[11px] font-mono text-red-700 font-bold bg-red-50 px-2 py-0.5 rounded border border-red-200">
                {EDUCATION_DATA.period}
              </span>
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
              <span className="text-xs font-mono text-red-600 font-bold">D.VORTEXX OFFICIAL CV VIEW</span>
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

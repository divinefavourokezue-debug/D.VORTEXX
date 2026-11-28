import React from 'react';
import { Project } from '../types';
import { X, ExternalLink, CheckCircle2, ShieldAlert, Github } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop Blur Fade */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="relative w-full max-w-4xl bg-white rounded-2xl border border-red-200 shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col text-slate-900 z-10"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-red-200 bg-red-50/50">
              <div>
                <span className="text-xs font-mono text-red-600 font-bold uppercase tracking-wider block">
                  ★ {project.subtitle}
                </span>
                <h2 className="text-2xl font-black font-heading text-slate-900">{project.title}</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-white text-slate-700 hover:text-red-600 hover:bg-red-50 transition-colors border border-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
              {/* Main Hero Image */}
              <div className="relative rounded-xl overflow-hidden border border-red-200 aspect-video bg-slate-900 shadow-md">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Grid Layout for Details */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Left 8 Cols */}
                <div className="md:col-span-8 space-y-6">
                  <div>
                    <h3 className="text-sm font-mono text-red-600 font-bold uppercase tracking-wider mb-2">Project Overview</h3>
                    <p className="text-sm text-slate-700 leading-relaxed font-medium">{project.overview}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-red-50/80 border border-red-200 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-red-700">
                      <ShieldAlert className="w-4 h-4 text-red-600" />
                      <span>Problem & Challenge</span>
                    </div>
                    <p className="text-xs text-slate-800 leading-relaxed font-medium">{project.problem}</p>

                    <div className="pt-2 border-t border-red-200/80 flex items-center gap-2 text-xs font-bold text-emerald-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Engineered Solution</span>
                    </div>
                    <p className="text-xs text-slate-800 leading-relaxed font-medium">{project.solution}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-mono text-red-600 font-bold uppercase tracking-wider mb-3">Key Features & Functional Workflow</h3>
                    <ul className="space-y-2">
                      {project.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-mono text-red-600 font-bold uppercase tracking-wider mb-3">
                      Divine Favour Contributions
                    </h3>
                    <ul className="space-y-2">
                      {project.contributions.map((contrib, idx) => (
                        <li key={idx} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium">
                          {contrib}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right 4 Cols */}
                <div className="md:col-span-4 space-y-6">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <span className="text-[11px] font-mono text-slate-500 uppercase font-bold block">Status</span>
                        <span className="text-xs font-bold text-red-600 font-mono">{project.status}</span>
                      </div>
                      {project.year && (
                        <div>
                          <span className="text-[11px] font-mono text-slate-500 uppercase font-bold block">Year</span>
                          <span className="text-xs font-bold text-slate-900 font-mono">{project.year}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <span className="text-[11px] font-mono text-slate-500 uppercase font-bold block mb-1.5">Confirmed Tech Stack</span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 rounded bg-white border border-red-200 text-[11px] font-mono text-red-900 font-bold"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono text-slate-500 uppercase font-bold block mb-1">Supported Platforms</span>
                      <div className="text-xs text-slate-700 font-mono font-bold">
                        {project.platforms.join(' · ')}
                      </div>
                    </div>

                    {project.link && project.link.startsWith('http') && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-shimmer-red w-full py-2.5 px-4 text-xs font-bold text-white bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-700 hover:to-rose-800 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md shadow-red-500/20"
                      >
                        Launch Live Project
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}

                    {project.repoLink && (
                      <a
                        href={project.repoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-4 text-xs font-bold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors flex items-center justify-center gap-2"
                      >
                        View Source Repository
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
              <button
                onClick={onClose}
                className="px-5 py-2 text-xs font-bold text-slate-700 bg-slate-200 hover:bg-slate-300 rounded-lg transition-colors cursor-pointer"
              >
                Close Inspection
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

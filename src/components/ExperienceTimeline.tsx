import React from 'react';
import { EXPERIENCE_TIMELINE } from '../data/cvData';
import { Briefcase, Calendar, ExternalLink, CheckCircle2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-slate-950 relative border-t border-slate-800/80 overflow-hidden text-white">
      {/* 1. Animated Background Wallpaper with Gentle Drift & Breathe */}
      <motion.div
        animate={{
          scale: [1.05, 1.12, 1.05],
          y: [0, -12, 0],
          filter: [
            'brightness(1.1) contrast(1.1)',
            'brightness(1.22) contrast(1.15)',
            'brightness(1.1) contrast(1.1)',
          ],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <img
          src="/assets/aistudio/image_2d382b8f.png"
          alt="Professional Experience Section Dark Red Glow Wallpaper"
          className="w-full h-full object-cover object-center"
        />
        {/* Soft Vignette Overlay for Crisp Readability & High Wallpaper Visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-950/20 to-slate-950/55" />
      </motion.div>

      {/* 2. Floating Ambient Light Energy Orbs */}
      <motion.div
        animate={{
          x: [-20, 20, -20],
          y: [-20, 20, -20],
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -right-24 w-96 h-96 bg-red-600/15 rounded-full filter blur-3xl pointer-events-none z-1"
      />
      <motion.div
        animate={{
          x: [20, -20, 20],
          y: [20, -20, 20],
          opacity: [0.25, 0.5, 0.25],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/4 -left-24 w-96 h-96 bg-rose-600/15 rounded-full filter blur-3xl pointer-events-none z-1"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Reveal Animation */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/70 border border-red-500/40 text-[11px] font-mono font-bold text-red-300 shadow-lg shadow-red-500/10">
            <Sparkles className="w-3 h-3 text-red-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>CAREER TRACK RECORD & MILESTONES</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight">
            PROFESSIONAL EXPERIENCE
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-medium">
            Documented roles, founder history, and key software project contributions from Divine Favour's career.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Animated Vertical Connecting Beam with Shooting Laser Beam Pulse */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 w-0.5 bg-gradient-to-b from-red-600/30 via-rose-500/50 to-transparent -translate-x-1/2 hidden sm:block overflow-hidden">
            {/* Traveling Light Laser Packet */}
            <motion.div
              animate={{
                top: ['-15%', '115%'],
              }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute left-0 w-full h-32 bg-gradient-to-b from-transparent via-rose-400 to-transparent shadow-[0_0_12px_rgba(244,63,94,1)]"
            />
          </div>

          <div className="space-y-12">
            {EXPERIENCE_TIMELINE.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={exp.role + exp.company}
                  initial={{ opacity: 0, x: isEven ? -40 : 40, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Node Badge with Pulsing Halo */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-20 hidden sm:flex items-center justify-center">
                    <motion.div
                      animate={{
                        scale: [1, 1.45, 1],
                        opacity: [0.7, 0, 0.7],
                      }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        delay: idx * 0.4,
                        ease: 'easeInOut',
                      }}
                      className="absolute w-12 h-12 rounded-full bg-red-500/35 pointer-events-none"
                    />
                    <motion.div
                      whileHover={{ scale: 1.25, rotate: 12 }}
                      className="relative w-9 h-9 rounded-full bg-slate-950 border-2 border-red-500 flex items-center justify-center text-red-400 shadow-lg shadow-red-500/40 cursor-pointer transition-transform"
                    >
                      <Briefcase className="w-4 h-4" />
                    </motion.div>
                  </div>

                  {/* Content Card with Liquid Glass Hover Elevation */}
                  <motion.div
                    whileHover={{ y: -6, scale: 1.015 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    className={`w-full sm:w-[calc(50%-2.5rem)] bg-slate-900/80 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-slate-800 hover:border-red-500/70 transition-all shadow-xl hover:shadow-2xl hover:shadow-red-500/15 group relative overflow-hidden ${
                      isEven ? 'sm:text-left' : 'sm:text-left'
                    }`}
                  >
                    {/* Top Edge Specular Shimmer */}
                    <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <motion.span
                        whileHover={{ scale: 1.05 }}
                        className="px-2.5 py-1 rounded-lg bg-red-950/80 border border-red-500/40 text-xs font-mono font-bold text-red-300 shadow-sm"
                      >
                        {exp.tag}
                      </motion.span>
                      <span className="text-xs font-mono text-slate-300 flex items-center gap-1 font-bold">
                        <Calendar className="w-3.5 h-3.5 text-red-400" />
                        <span>{exp.period}</span>
                      </span>
                    </div>

                    <h3 className="text-xl font-bold font-heading text-white group-hover:text-red-300 transition-colors">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-bold text-red-400 mb-4 flex items-center gap-2 font-mono">
                      <span>{exp.company}</span>
                      {exp.projectLink && (
                        <motion.a
                          whileHover={{ scale: 1.2, rotate: 15 }}
                          href={exp.projectLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-red-400 hover:text-red-300 transition-colors p-1 rounded hover:bg-red-950/60"
                          title="View Live Project"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </motion.a>
                      )}
                    </div>

                    <ul className="space-y-2.5">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <motion.li
                          key={rIdx}
                          whileHover={{ x: 3 }}
                          transition={{ type: 'spring', stiffness: 400 }}
                          className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed font-normal"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

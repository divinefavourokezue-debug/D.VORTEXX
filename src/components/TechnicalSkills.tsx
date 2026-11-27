import React, { useState } from 'react';
import { SKILLS_CATEGORIES } from '../data/cvData';
import { Cpu, Smartphone, Layers, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const TechnicalSkills: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);

  // Helper to convert skill level string e.g. "95%" or "High" to numeric percent
  const parseLevelPercent = (levelStr?: string): number => {
    if (!levelStr) return 85;
    const num = parseInt(levelStr.replace(/\D/g, ''), 10);
    if (!isNaN(num) && num > 0) return num;
    if (levelStr.toLowerCase().includes('high') || levelStr.toLowerCase().includes('expert')) return 92;
    if (levelStr.toLowerCase().includes('adv')) return 88;
    return 80;
  };

  return (
    <section id="skills" className="py-24 bg-slate-950 relative border-t border-slate-800/80 overflow-hidden text-white">
      {/* Background Wallpaper Image */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/assets/aistudio/image_6c31f729.png"
          alt="Technical Skills Section Blue & White Liquid Glass Waves Wallpaper"
          className="w-full h-full object-cover object-center transform scale-105 filter brightness-110 contrast-110 opacity-95"
        />
        {/* Soft Vignette Overlay for Crisp Readability & High Wallpaper Visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-950/20 to-slate-950/55" />
      </div>
      {/* Background Soft Refractive Light Orbs */}
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-red-500/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-80 h-80 bg-blue-500/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight">
            TECHNICAL SKILLS & CAPABILITIES
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-medium">
            Factual engineering technologies, frameworks, and focus areas from Divine Favour's practical experience.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {SKILLS_CATEGORIES.map((cat, idx) => {
            const isActive = activeCategoryIndex === idx;
            return (
              <button
                key={cat.title}
                onClick={() => setActiveCategoryIndex(idx)}
                className={`relative px-5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer select-none ${
                  isActive
                    ? 'text-white'
                    : 'bg-slate-900/80 backdrop-blur-md text-slate-300 hover:text-white border border-slate-800 hover:border-red-500/50'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeSkillTab"
                    className="absolute inset-0 bg-gradient-to-r from-red-600 via-rose-600 to-red-700 rounded-xl shadow-md shadow-red-500/25 z-0"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Skill Badges Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategoryIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {SKILLS_CATEGORIES[activeCategoryIndex].skills.map((skill, idx) => {
              const percent = parseLevelPercent(skill.level);
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-5 border border-slate-800 hover:border-red-500/60 group transition-all space-y-3 shadow-lg"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <h3 className="text-sm font-bold text-white group-hover:text-red-400 transition-colors">
                        {skill.name}
                      </h3>
                      {skill.level && (
                        <span className="text-xs font-mono text-red-400 font-bold block">
                          Proficiency: {skill.level}
                        </span>
                      )}
                    </div>

                    <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 text-red-400 group-hover:bg-red-600 group-hover:text-white transition-colors shadow-sm">
                      <Check className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Animated Skill Proficiency Bar */}
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden p-0.5 border border-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percent}%` }}
                      transition={{ duration: 0.9, delay: 0.1 + idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-red-600 to-rose-500 shadow-xs"
                    />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Focus Areas Callout Card */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="mt-16 bg-slate-900/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-red-500/40 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-2xl relative overflow-hidden"
        >
          <div className="md:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-950/80 border border-red-500/40 text-xs font-mono font-bold text-red-300">
              <Cpu className="w-3.5 h-3.5 text-red-400" />
              <span>PRIMARY PROFESSIONAL FOCUS AREAS</span>
            </div>
            <h3 className="text-xl font-bold font-heading text-white">SaaS & Android Application Engineering</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              D.VORTEXX specializes in designing and deploying full-stack SaaS platforms and mobile application experiences optimized for scalability, accessibility, and high operational performance.
            </p>
          </div>

          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-red-500/50 space-y-1.5 shadow-sm transition-colors"
            >
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-red-400" />
                <div className="text-xs font-bold text-white">SaaS Development</div>
              </div>
              <div className="text-[11px] text-slate-300 font-normal leading-normal">
                Full-stack web architecture, API services, and user portals.
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-red-500/50 space-y-1.5 shadow-sm transition-colors"
            >
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-red-400" />
                <div className="text-xs font-bold text-white">Android Development</div>
              </div>
              <div className="text-[11px] text-slate-300 font-normal leading-normal">
                Mobile applications, touch UX, and offline workflows.
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

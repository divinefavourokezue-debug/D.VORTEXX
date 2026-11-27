import React from 'react';
import { FOUNDER_INFO } from '../data/cvData';
import { MapPin, Mail, Phone, Github, Award, Compass, Target, CheckCircle2 } from 'lucide-react';

export const AboutFounder: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-950 relative border-t border-slate-800/80 text-white overflow-hidden">
      {/* Background Wallpaper Image */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/assets/aistudio/image_adad81ac.png"
          alt="Meet the Founder Section Red & Cyan Energy Wallpaper"
          className="w-full h-full object-cover object-center transform scale-105 filter brightness-110 contrast-110 opacity-90"
        />
        {/* Lighter Vignette Overlay for Crisp Wallpaper Visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-950/20 to-slate-950/55" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight">
            MEET THE FOUNDER
          </h2>
          <p className="text-base sm:text-lg font-bold text-red-400 font-heading tracking-wide">
            {FOUNDER_INFO.fullName}
          </p>
          <p className="text-sm sm:text-base text-slate-300 font-medium">
            Founder of {FOUNDER_INFO.companyName} — Fusing software engineering rigor with a passion for modern digital innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left 5 Cols: Founder Portrait & Quick Contact */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-2xl overflow-hidden border border-red-500/40 p-2 shadow-2xl bg-slate-900/90 backdrop-blur-md group">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-slate-950">
                <img
                  src={FOUNDER_INFO.portraitUrl}
                  alt={FOUNDER_INFO.fullName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Quick Contact Badge Card */}
            <div className="bg-slate-900/80 backdrop-blur-md rounded-xl p-5 border border-slate-800 hover:border-red-500/50 shadow-lg space-y-3 transition-colors">
              <div className="text-xs font-mono text-red-400 font-bold uppercase tracking-wider">Direct Professional Channels</div>
              <div className="space-y-2 text-xs text-slate-200">
                <a
                  href={`mailto:${FOUNDER_INFO.email}`}
                  className="flex items-center gap-2.5 p-2.5 rounded bg-slate-950/80 hover:bg-red-950/60 hover:text-white transition-colors border border-slate-800 font-medium"
                >
                  <Mail className="w-4 h-4 text-red-400 shrink-0" />
                  <span className="font-medium truncate">{FOUNDER_INFO.email}</span>
                </a>
                <a
                  href={`tel:${FOUNDER_INFO.phone}`}
                  className="flex items-center gap-2.5 p-2.5 rounded bg-slate-950/80 hover:bg-red-950/60 hover:text-white transition-colors border border-slate-800 font-medium"
                >
                  <Phone className="w-4 h-4 text-red-400 shrink-0" />
                  <span className="font-medium">{FOUNDER_INFO.phone}</span>
                </a>
                <a
                  href={FOUNDER_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-2.5 rounded bg-slate-950/80 hover:bg-red-950/60 hover:text-white transition-colors border border-slate-800 font-medium"
                >
                  <Github className="w-4 h-4 text-red-400 shrink-0" />
                  <span className="font-medium truncate">github.com/divinefavourokezue-debug</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Detailed Bio, Philosophy, and Goals */}
          <div className="lg:col-span-7 space-y-8">
            {/* Professional Summary */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-red-950/80 border border-red-500/40 text-xs font-mono font-bold text-red-300">
                <Award className="w-3.5 h-3.5 text-red-400" />
                <span>{FOUNDER_INFO.preferredName} · {FOUNDER_INFO.companyName}</span>
              </div>
              <h3 className="text-2xl font-bold font-heading text-white">
                {FOUNDER_INFO.fullName}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                {FOUNDER_INFO.summary}
              </p>
            </div>

            {/* Development Philosophy - Sweet Velvet Crimson Card */}
            <div className="p-6 sm:p-8 rounded-xl bg-gradient-to-r from-red-800 via-rose-800 to-red-900 text-white space-y-3 shadow-xl shadow-red-500/20 relative overflow-hidden border border-red-500/50">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-rose-200 font-bold">
                <Compass className="w-4 h-4 text-amber-300" />
                <span>Development Philosophy</span>
              </div>
              <blockquote className="text-base sm:text-lg italic text-white leading-relaxed font-serif">
                "{FOUNDER_INFO.philosophy}"
              </blockquote>
            </div>

            {/* Career Ambitions & Future Goals */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-red-400 font-bold uppercase tracking-wider">
                <Target className="w-4 h-4 text-red-400" />
                <span>Future Strategic Vision & Roadmap</span>
              </div>
              <ul className="space-y-3">
                {FOUNDER_INFO.futureGoals.map((goal, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-900/80 backdrop-blur-md border border-slate-800 hover:border-red-500/50 text-xs sm:text-sm text-slate-200 shadow-md transition-colors font-normal">
                    <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

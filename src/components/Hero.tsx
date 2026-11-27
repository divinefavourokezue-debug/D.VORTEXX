import React from 'react';
import { ArrowRight, FileText, User, Code, Cpu, Smartphone, Layers, ShieldCheck, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThreeVortexCanvas } from './ThreeVortexCanvas';
import { FOUNDER_INFO } from '../data/cvData';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  onOpenCvModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, onOpenCvModal }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch(() => {
        // Ignore autoplay restrictions if browser blocks programmatic play
      });
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex items-center bg-black overflow-hidden text-white selection:bg-red-600 selection:text-white"
    >
      {/* LOOPING VIDEO HERO WALLPAPER */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-black">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/assets/aistudio/hero_crimson_bubbles_poster.jpg"
          className="w-full h-full object-cover object-center"
        >
          <source src="/assets/aistudio/hero_crimson_bubbles.mp4" type="video/mp4" />
          <source src="/assets/aistudio/Animate_image_with_smooth_motion_328cd3a4_5249931d.mp4" type="video/mp4" />
        </video>

        {/* Subtle Dark Scrim & Edge Vignettes for Text Contrast & Seamless Transitions */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/50 to-slate-950/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/65 via-transparent to-slate-950/90" />
      </div>

      {/* 4. MAIN FOREGROUND CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline, Bio, and Action CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-white leading-[1.1] text-wrap-balance drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]"
            >
              <span className="text-gradient-red tracking-tight font-black">D.VORTEXX</span>
              <span className="block font-luxury-script text-5xl sm:text-7xl lg:text-8xl italic font-normal tracking-wide mt-2 bg-gradient-to-r from-amber-300 via-rose-300 to-red-400 bg-clip-text text-transparent drop-shadow-[0_6px_20px_rgba(225,29,72,0.65)] leading-tight">
                Crafted for the Future
              </span>
            </motion.h1>

            {/* Supporting Intro */}
            <motion.p variants={itemVariants} className="text-lg sm:text-xl font-medium text-slate-200 leading-relaxed">
              I'm <strong className="text-white font-bold border border-red-500/50 px-1.5 py-0.5 rounded bg-red-950/40">{FOUNDER_INFO.preferredName}</strong> ({FOUNDER_INFO.fullName}), founder of <strong className="text-red-400 font-bold">{FOUNDER_INFO.companyName}</strong> and a full-stack software engineer building modern web applications, SaaS products, and high-impact digital solutions.
            </motion.p>

            {/* Body Paragraph */}
            <motion.p variants={itemVariants} className="text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
              From full-stack web development to application engineering, I combine practical software development experience, creative problem-solving, and continuous learning to turn ideas into functional digital products.
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div variants={itemVariants} className="pt-2 flex flex-wrap gap-3 sm:gap-4">
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('projects')}
                className="btn-shimmer-red px-5 py-3 text-sm font-bold text-white bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-700 hover:to-rose-800 rounded-xl shadow-xl shadow-red-500/30 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('about')}
                className="px-5 py-3 text-sm font-bold text-white btn-liquid-glass rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <User className="w-4 h-4 text-red-400" />
                <span>Meet the Founder</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenCvModal}
                className="px-5 py-3 text-sm font-bold text-white btn-liquid-glass rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-red-400" />
                <span>View My CV</span>
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={`https://wa.me/${FOUNDER_INFO.phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hello Divine Favour, I visited your website and would like to connect!')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 text-sm font-bold text-emerald-300 hover:text-white bg-emerald-950/60 hover:bg-emerald-900/80 backdrop-blur-md border border-emerald-500/50 rounded-xl transition-all flex items-center gap-2 font-mono cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </motion.a>
            </motion.div>

            {/* Compact Expertise Overview Bar */}
            <motion.div variants={itemVariants} className="pt-6 border-t border-slate-800/80">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-mono font-semibold block mb-3">
                Core Expertise & Focus Areas
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { icon: Code, text: 'Full-Stack Engineering' },
                  { icon: Layers, text: 'Web Development' },
                  { icon: Cpu, text: 'SaaS Applications' },
                  { icon: Smartphone, text: 'Android Development' },
                  { icon: ShieldCheck, text: 'Digital Product Innovation & IT Solutions', colSpan: 'col-span-2 sm:col-span-2' },
                ].map((item) => {
                  const IconComp = item.icon;
                  return (
                    <motion.div
                      key={item.text}
                      whileHover={{ scale: 1.02, x: 2 }}
                      className={`flex items-center gap-2 p-2 rounded-lg bg-slate-900/70 backdrop-blur-md border border-slate-800 hover:border-red-500/50 text-xs text-slate-200 font-medium transition-colors ${item.colSpan || ''}`}
                    >
                      <IconComp className="w-4 h-4 text-red-400 shrink-0" />
                      <span>{item.text}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive 3D D.VORTEXX Emblem */}
          <div className="lg:col-span-5 relative flex items-center justify-center -mt-6 sm:-mt-10 lg:-mt-14 pb-4">
            <div className="w-full aspect-square max-w-[500px] relative flex items-center justify-center">
              {/* Soft luxury ambient glow matching crimson fractal wallpaper */}
              <div className="absolute inset-4 bg-radial from-red-600/25 via-rose-600/10 to-transparent rounded-full filter blur-3xl pointer-events-none" />

              <div className="relative z-10 w-full h-full">
                <ThreeVortexCanvas />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

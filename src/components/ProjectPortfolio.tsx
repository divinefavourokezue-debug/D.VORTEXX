import React, { useState, useRef, useEffect } from 'react';
import { PROJECTS_DATA, FOUNDER_INFO } from '../data/cvData';
import { Project } from '../types';
import { ExternalLink, ArrowUpRight, LayoutGrid, Eye, Sparkles, CheckCircle2, ShieldAlert, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from './ScrollReveal';

interface ProjectPortfolioProps {
  onSelectProject: (projectId: string) => void;
}

export const ProjectPortfolio: React.FC<ProjectPortfolioProps> = ({ onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'panorama' | 'grid'>('panorama');
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartX = useRef<number>(0);
  const dragCurrentX = useRef<number>(0);
  const lastWheelTime = useRef<number>(0);

  const filterTabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Applications' },
    { id: 'saas', label: 'SaaS & Apps' },
    { id: 'client', label: 'Client Projects' },
    { id: 'ai', label: 'AI & Experiments' },
  ];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'web') return project.category === 'web';
    if (activeFilter === 'saas') return project.category === 'saas';
    if (activeFilter === 'client') return project.category === 'client';
    if (activeFilter === 'ai') return project.category === 'ai';
    return true;
  });

  const activeIndex = Math.min(currentSlideIndex, Math.max(0, filteredProjects.length - 1));
  const currentProject = filteredProjects[activeIndex] || filteredProjects[0];

  const nextSlide = () => {
    if (filteredProjects.length === 0) return;
    setCurrentSlideIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const prevSlide = () => {
    if (filteredProjects.length === 0) return;
    setCurrentSlideIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== 'panorama') return;
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, filteredProjects.length]);

  // Mouse & Touch Drag Handlers for Free Sliding
  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    dragStartX.current = clientX;
    dragCurrentX.current = clientX;
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    dragCurrentX.current = clientX;
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const deltaX = dragCurrentX.current - dragStartX.current;
    if (deltaX < -30) {
      nextSlide();
    } else if (deltaX > 30) {
      prevSlide();
    }
  };

  // Trackpad & Mouse Wheel Horizontal / Vertical Swipe Handler
  const handleWheel = (e: React.WheelEvent) => {
    if (viewMode !== 'panorama') return;
    const now = Date.now();
    if (now - lastWheelTime.current < 300) return;

    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) > 20) {
      if (delta > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      lastWheelTime.current = now;
    }
  };

  const getStatusStyle = (status: Project['status']) => {
    switch (status) {
      case 'Released':
      case 'Live':
        return 'text-emerald-700 bg-emerald-50/90 border-emerald-200';
      case 'Client Project':
        return 'text-blue-700 bg-blue-50/90 border-blue-200';
      case 'Mock-up':
        return 'text-amber-800 bg-amber-50/90 border-amber-200';
      case 'In Development':
        return 'text-purple-700 bg-purple-50/90 border-purple-200';
      default:
        return 'text-slate-700 bg-slate-100 border-slate-200';
    }
  };

  return (
    <section id="projects" className="py-16 sm:py-20 bg-slate-950 relative overflow-hidden text-white">
      {/* Section Background Wallpaper Image */}
      <motion.div
        animate={{
          scale: [1.05, 1.1, 1.05],
          y: [0, -8, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <img
          src="/assets/aistudio/image_b67e05c7.png"
          alt="Project Section Red & White Waves Wallpaper"
          className="w-full h-full object-cover object-center filter brightness-110 contrast-110 opacity-95"
        />
        {/* Soft Lighter Overlay for High Readability & Vibrant Wallpaper */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/20 to-slate-950/50" />
      </motion.div>

      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-red-500/15 rounded-full filter blur-3xl pointer-events-none z-1" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-rose-500/15 rounded-full filter blur-3xl pointer-events-none z-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Left-In and Right-In Transitions */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="block text-xs sm:text-sm font-heading font-black tracking-[0.28em] text-red-400 uppercase mb-1">
              D.VORTEXX
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-heading text-white tracking-tight">
              PROJECT PORTFOLIO
            </h2>
          </motion.div>

          {/* View Toggle - Slides in from Right */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-800 self-start sm:self-auto shadow-lg"
          >
            <button
              onClick={() => setViewMode('panorama')}
              className={`py-1.5 px-3 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'panorama'
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>3D Panorama</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`py-1.5 px-3 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'grid'
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid View</span>
            </button>
          </motion.div>
        </div>

        {/* Category Filter Tabs - Slides in from Left */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-800 overflow-x-auto max-w-full mb-6"
        >
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveFilter(tab.id);
                setCurrentSlideIndex(0);
              }}
              className={`px-3.5 py-1.5 text-xs font-mono font-bold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                activeFilter === tab.id
                  ? 'bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white shadow-xs'
                  : 'text-slate-300 hover:text-red-400 hover:bg-slate-800/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* 1. 3D CURVED PANORAMA CAROUSEL (Free Drag / Swipe Enabled, Arrows Removed) */}
        {viewMode === 'panorama' && filteredProjects.length > 0 && (
          <div className="space-y-6">
            {/* The 3D Panorama Stage with Smooth Scale & Reveal Transition */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full rounded-3xl bg-slate-950/90 pt-6 pb-8 px-2 sm:px-4 overflow-hidden shadow-2xl border border-slate-800 select-none cursor-grab active:cursor-grabbing"
              onMouseDown={(e) => handleDragStart(e.clientX)}
              onMouseMove={(e) => handleDragMove(e.clientX)}
              onMouseUp={handleDragEnd}
              onMouseLeave={handleDragEnd}
              onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
              onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
              onTouchEnd={handleDragEnd}
              onWheel={handleWheel}
            >
              {/* Stage Wallpaper Image */}
              <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <img
                  src="/assets/aistudio/image_b67e05c7.png"
                  alt="Project Section Red & White Wave Wallpaper"
                  className="w-full h-full object-cover object-center transform scale-105 filter brightness-110 contrast-110 transition-transform duration-1000"
                />
                {/* Vignette & Gradient Protection Overlays */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/25 to-slate-950/60" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/40 via-transparent to-slate-950/40" />
              </div>

              {/* Subtle Ambient Theater Spotlights */}
              <div className="absolute top-0 inset-x-1/4 h-24 bg-gradient-to-b from-red-600/20 via-blue-600/10 to-transparent filter blur-2xl pointer-events-none z-10" />
              <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none z-20" />

              {/* Project Brand Name on Top of the 3D Panorama */}
              <div className="relative z-30 text-center pb-4">
                <span className="font-heading font-black text-base sm:text-lg tracking-[0.3em] text-white uppercase drop-shadow-[0_2px_10px_rgba(225,29,72,0.55)]">
                  D.VORTEXX
                </span>
              </div>

              {/* 3D Perspective Curved Cylindrical Viewport */}
              <div
                className="relative w-full h-[260px] sm:h-[340px] md:h-[400px] flex items-center justify-center"
                style={{
                  perspective: '1300px',
                  perspectiveOrigin: '50% 50%',
                }}
              >
                <div
                  className="relative w-full h-full flex items-center justify-center"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {filteredProjects.map((project, idx) => {
                    // Calculate circular distance from activeIndex
                    const total = filteredProjects.length;
                    let diff = idx - activeIndex;
                    if (diff > total / 2) diff -= total;
                    if (diff < -total / 2) diff += total;

                    // Hide elements that are too far behind in the cylinder
                    const isVisible = Math.abs(diff) <= 3;
                    if (!isVisible) return null;

                    const isCenter = diff === 0;

                    // Responsive 3D Panorama Cylindrical positioning parameters
                    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
                    const stepX = isMobile ? 180 : 280;
                    const transX = diff * stepX;
                    const transZ = -Math.abs(diff) * (isMobile ? 55 : 85);
                    const rotY = -diff * (isMobile ? 20 : 25); // Concave curve towards the viewer
                    const scale = Math.max(0.68, 1 - Math.abs(diff) * 0.1);
                    const opacity = Math.max(0.45, 1 - Math.abs(diff) * 0.22);
                    const zIndex = 50 - Math.abs(diff) * 10;

                    return (
                      <div
                        key={project.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isCenter) {
                            onSelectProject(project.id);
                          } else {
                            setCurrentSlideIndex(idx);
                          }
                        }}
                        className={`absolute cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col items-center ${
                          isCenter ? 'group' : 'hover:opacity-90'
                        }`}
                        style={{
                          transform: `translateX(${transX}px) translateZ(${transZ}px) rotateY(${rotY}deg) scale(${scale})`,
                          opacity,
                          zIndex,
                          transformStyle: 'preserve-3d',
                        }}
                      >
                        {/* Upper Primary Card */}
                        <div
                          className={`w-[260px] sm:w-[360px] md:w-[440px] aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900 border transition-all duration-500 relative shadow-2xl ${
                            isCenter
                              ? 'border-red-500/80 ring-2 ring-red-500/40 shadow-red-500/20'
                              : 'border-slate-800'
                          }`}
                        >
                          <img
                            src={project.image}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                          />

                          {/* Gradient Vignette */}
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />

                          {/* Status and Category Badges on active card */}
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                            {project.status !== 'Live' && project.status !== 'Mock-up' ? (
                              <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border shadow-xs ${getStatusStyle(project.status)}`}>
                                {project.status}
                              </span>
                            ) : (
                              <span />
                            )}
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-950/80 text-white font-extrabold uppercase border border-white/20">
                              {project.category}
                            </span>
                          </div>

                          {/* Bottom Card Title Bar */}
                          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                            <div>
                              <span className="text-[10px] font-mono text-red-400 font-bold block">
                                {project.subtitle}
                              </span>
                              <h3 className="text-base sm:text-lg font-black font-heading leading-tight truncate">
                                {project.title}
                              </h3>
                            </div>

                            {isCenter && (
                              <div className="flex items-center gap-1.5 shrink-0">
                                {project.link && project.link.startsWith('http') && (
                                  <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="px-2.5 py-1 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-white border border-red-400/60 text-xs font-mono font-bold flex items-center gap-1 shadow-md hover:scale-105 transition-transform"
                                    title={`Preview ${project.title} Live`}
                                  >
                                    <span>Live Site</span>
                                    <ExternalLink className="w-3 h-3 text-red-400" />
                                  </a>
                                )}
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onSelectProject(project.id);
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-red-600 to-rose-600 text-white text-xs font-mono font-bold flex items-center gap-1 shadow-md hover:scale-105 transition-transform"
                                >
                                  <span>Inspect</span>
                                  <ArrowUpRight className="w-3 h-3" />
                                </button>
                              </div>
                            )}
                          </div>

                          {/* Glass Specular Top Highlight */}
                          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
                        </div>

                        {/* Ground Floor Mirror Reflection (Matching User's Reference Image) */}
                        <div
                          className="w-[260px] sm:w-[360px] md:w-[440px] aspect-[16/6] overflow-hidden rounded-b-2xl pointer-events-none relative -mt-0.5"
                          style={{
                            transform: 'scaleY(-1)',
                            opacity: isCenter ? 0.38 : 0.22,
                            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)',
                            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)',
                            filter: 'blur(1px)',
                          }}
                        >
                          <img
                            src={project.image}
                            alt=""
                            className="w-full h-[166%] object-cover object-top"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Minimalist Floor Pagination Dots (Directly matching reference image center bottom) */}
              <div className="relative z-30 flex items-center justify-center gap-2 pt-2 px-4">
                <div className="flex items-center justify-center gap-2">
                  {filteredProjects.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentSlideIndex(idx);
                      }}
                      className={`transition-all duration-300 rounded-full ${
                        activeIndex === idx
                          ? 'w-6 h-1.5 bg-white shadow-md shadow-white/40'
                          : 'w-1.5 h-1.5 bg-white/35 hover:bg-white/70'
                      }`}
                      aria-label={`Jump to panorama project ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Active Project Details Drawer Below Panorama with Left-In / Right-In Transitions */}
            {currentProject && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass-slide rounded-2xl p-5 sm:p-6 card-tilt-hover overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="md:col-span-8 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-red-600 uppercase">
                        {currentProject.subtitle}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-xs font-mono font-bold text-slate-600">
                        Platforms: {currentProject.platforms.join(', ')}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black font-heading text-slate-900 leading-snug">
                      {currentProject.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                      {currentProject.overview}
                    </p>

                    {/* Tech Chips */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {currentProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md glass-inner-card text-[11px] font-mono font-bold text-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Actions - Slides in from Right */}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-2.5"
                  >
                    <button
                      onClick={() => onSelectProject(currentProject.id)}
                      className="btn-shimmer-red w-full py-2.5 text-xs font-bold text-white bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-700 hover:to-rose-800 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5"
                    >
                      <span>Full Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    {currentProject.link && currentProject.link.startsWith('http') && (
                      <a
                        href={currentProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 text-xs font-bold text-slate-800 glass-inner-card hover:bg-white rounded-xl transition-all flex items-center justify-center gap-1.5 font-mono"
                      >
                        <span>Open Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* 2. OPTIONAL GRID VIEW with Alternating Left-In / Right-In Transitions */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.65, delay: (idx % 3) * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full"
                >
                  <div className="glass-slide glass-panel-hover rounded-xl overflow-hidden flex flex-col justify-between group h-full">
                    <div>
                      <div className="relative aspect-video overflow-hidden border-b border-slate-200/60 bg-slate-900">
                        <img
                          src={project.image}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {project.status !== 'Live' && project.status !== 'Mock-up' && (
                          <div className="absolute top-2.5 left-2.5">
                            <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold border shadow-xs ${getStatusStyle(project.status)}`}>
                              {project.status}
                            </span>
                          </div>
                        )}

                        {project.featured && (
                          <div className="absolute top-2.5 right-2.5">
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-gradient-to-r from-red-600 to-rose-600 text-white font-black uppercase tracking-wider shadow-xs">
                              ★ Featured
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-4 space-y-2.5">
                        <div>
                          <div className="text-[11px] text-red-600 font-mono font-bold mb-0.5">{project.subtitle}</div>
                          <h3 className="text-lg font-bold font-heading text-slate-900 group-hover:text-red-600 transition-colors">
                            {project.title}
                          </h3>
                        </div>

                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-medium">
                          {project.overview}
                        </p>

                        <div className="flex flex-wrap items-center gap-1 pt-1">
                          {project.techStack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="text-[10px] font-mono text-slate-800 glass-inner-card px-2 py-0.5 rounded font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-2 border-t border-slate-200/60 flex items-center justify-between gap-2 mt-auto">
                      <button
                        onClick={() => onSelectProject(project.id)}
                        className="text-xs font-bold text-red-600 hover:text-red-800 flex items-center gap-1 transition-colors font-mono"
                      >
                        Case Study
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      {project.link && project.link.startsWith('http') && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 rounded glass-inner-card hover:bg-red-600 hover:text-white text-slate-700 transition-colors"
                          title="Open Live Project"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

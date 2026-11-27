import React from 'react';
import { SERVICES_LIST } from '../data/cvData';
import { Code2, Layers, Smartphone, Server, Cpu, Wrench, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'code':
        return <Code2 className="w-6 h-6 text-red-400 group-hover:text-white transition-colors" />;
      case 'layers':
        return <Layers className="w-6 h-6 text-red-400 group-hover:text-white transition-colors" />;
      case 'smartphone':
        return <Smartphone className="w-6 h-6 text-red-400 group-hover:text-white transition-colors" />;
      case 'server':
        return <Server className="w-6 h-6 text-red-400 group-hover:text-white transition-colors" />;
      case 'cpu':
        return <Cpu className="w-6 h-6 text-red-400 group-hover:text-white transition-colors" />;
      case 'wrench':
        return <Wrench className="w-6 h-6 text-red-400 group-hover:text-white transition-colors" />;
      default:
        return <Code2 className="w-6 h-6 text-red-400 group-hover:text-white transition-colors" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-slate-950 relative border-t border-slate-800/80 overflow-hidden text-white">
      {/* Background Wallpaper Image */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/assets/aistudio/image_58bba820.png"
          alt="Services Section Glossy Spheres Wallpaper"
          className="w-full h-full object-cover object-center transform scale-105 filter brightness-110 contrast-110 opacity-95"
        />
        {/* Soft Vignette Overlay for Crisp Readability & High Wallpaper Visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-950/20 to-slate-950/55" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight">
            ENGINEERING & DIGITAL SERVICES
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-medium">
            Professional software development, application engineering, and IT solutions tailored to client specifications.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_LIST.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-slate-800 hover:border-red-500/60 group transition-all h-full shadow-xl cursor-pointer"
            >
              <div className="space-y-4">
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 group-hover:bg-gradient-to-r group-hover:from-red-600 group-hover:to-rose-600 group-hover:border-red-500 transition-all shadow-md"
                >
                  <div>
                    {getIcon(service.icon)}
                  </div>
                </motion.div>

                <h3 className="text-xl font-bold font-heading text-white group-hover:text-red-400 transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {service.description}
                </p>

                <div className="pt-2 space-y-1.5">
                  <span className="text-[11px] font-mono text-red-400 font-bold uppercase tracking-wider block">
                    Key Deliverables
                  </span>
                  {service.deliverables.map((deliv, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-300 font-normal">
                      <CheckCircle2 className="w-3.5 h-3.5 text-red-400 shrink-0" />
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectService(service.title)}
                  className="btn-shimmer-red w-full py-2.5 text-xs font-bold text-red-300 bg-red-950/80 hover:bg-gradient-to-r hover:from-red-600 hover:to-rose-600 hover:text-white border border-red-500/40 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md font-mono cursor-pointer"
                >
                  <span>Inquire About {service.title}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { FOUNDER_INFO } from '../data/cvData';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenCvModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenCvModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 py-12 relative text-slate-300 overflow-hidden">
      {/* Background Wallpaper Image */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/assets/aistudio/image_bb88e0ed.png"
          alt="Footer Section Purple Smoke Swirls Wallpaper"
          className="w-full h-full object-cover object-center transform scale-105 filter brightness-110 contrast-110 opacity-95"
        />
        {/* Soft Vignette Overlay for Crisp Readability & High Wallpaper Visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-950/20 to-slate-950/55" />
      </div>

      {/* Top Ruby Crimson Luxury Divider Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-rose-500 to-blue-600 z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-950 p-[2px] shadow-lg shadow-red-500/20 border border-slate-800 shrink-0">
                <img
                  src="/assets/aistudio/image_ab8a2f94.png"
                  alt="D.VORTEXX Official 3D Logo"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-black text-2xl text-white tracking-wider flex items-center gap-2">
                  D.VORTEXX
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-950 text-red-400 border border-red-800 font-extrabold tracking-widest uppercase">
                    OFFICIAL EMBLEM
                  </span>
                </span>
              </div>
            </div>

            <p className="text-xs font-mono text-red-400 font-bold">{FOUNDER_INFO.slogan}</p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">{FOUNDER_INFO.secondarySlogan}</p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono text-red-400 font-bold uppercase tracking-wider block">Navigation</span>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <button onClick={() => onNavigate('projects')} className="hover:text-red-400 text-slate-400 transition-colors">
                  Project Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-red-400 text-slate-400 transition-colors">
                  About the Founder
                </button>
              </li>
              <li>
                <button onClick={onOpenCvModal} className="hover:text-red-400 text-slate-400 transition-colors">
                  Interactive CV / Resume
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-red-400 text-slate-400 transition-colors">
                  Engineering Services
                </button>
              </li>
              <li>
                <a
                  href={`https://wa.me/${FOUNDER_INFO.phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hello Divine Favour, I visited your website and would like to connect!')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 text-slate-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Chat on WhatsApp</span>
                  <span className="text-[10px] text-emerald-400 font-mono">↗</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-xs font-mono text-red-400 font-bold uppercase tracking-wider block">Direct Contact</span>
            <div className="space-y-2 text-xs text-slate-300 font-mono">
              <p>Founder: {FOUNDER_INFO.fullName}</p>
              <p>
                Email:{' '}
                <a href={`mailto:${FOUNDER_INFO.email}`} className="text-slate-200 hover:text-white underline decoration-slate-700">
                  {FOUNDER_INFO.email}
                </a>
              </p>
              <p>
                Phone:{' '}
                <a
                  href={`https://wa.me/${FOUNDER_INFO.phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hello Divine Favour, I visited your website and would like to connect!')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 underline decoration-emerald-700"
                >
                  {FOUNDER_INFO.phone} (WhatsApp)
                </a>
              </p>
              <p>Location: {FOUNDER_INFO.location}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <div>
            © {new Date().getFullYear()} D.VORTEXX. Built by Divine Favour Ugochukwu Okezue. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-200 hover:text-white transition-colors border border-slate-700 hover:border-red-500 flex items-center gap-1.5 font-mono"
            aria-label="Back to Top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

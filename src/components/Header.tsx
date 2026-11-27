import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenCvModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate, onOpenCvModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'Founder' },
    { id: 'skills', label: 'Skills' },
    { id: 'cv', label: 'CV / Resume' },
    { id: 'services', label: 'Services' },
  ];

  const handleNavClick = (id: string) => {
    if (id === 'cv') {
      onOpenCvModal();
    } else if (id === 'contact') {
      window.open(
        'https://wa.me/22666317245?text=' + encodeURIComponent('Hello Divine Favour, I would like to get in touch!'),
        '_blank'
      );
    } else {
      onNavigate(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-red-950/90 backdrop-blur-md border-b border-red-900/50 shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark & Official 3D Emblem */}
        <button
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 text-left group focus:outline-none focus:ring-2 focus:ring-red-500 rounded-lg p-1"
        >
          <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-slate-950 p-[1.5px] shadow-md shadow-red-500/15 group-hover:scale-105 group-hover:shadow-red-500/30 transition-all border border-red-900/50 group-hover:border-red-400 shrink-0">
            <img
              src="/assets/aistudio/image_ab8a2f94.png"
              alt="D.VORTEXX Official 3D Logo"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-black text-xl text-white tracking-wider whitespace-nowrap shrink-0">
              D.VORTEXX
            </span>
            <span className="text-[10px] font-mono text-red-400 font-bold uppercase tracking-wider -mt-0.5">
              CRAFTED FOR THE FUTURE
            </span>
          </div>
        </button>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
                activeSection === link.id
                  ? 'text-white font-bold'
                  : 'text-slate-300 hover:text-red-400'
              }`}
            >
              {link.label}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-red-600 to-rose-500 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary Action CTA */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            onClick={() => handleNavClick('contact')}
            className="btn-shimmer-red px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-700 hover:to-rose-800 rounded-lg shadow-md shadow-red-500/25 transition-all transform hover:-translate-y-0.5 whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            Get In Touch
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-red-400 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-red-950 border-b border-red-900 px-6 py-6 space-y-4 shadow-xl animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`block w-full text-left py-2.5 text-base font-medium border-b border-red-900/50 ${
                activeSection === link.id ? 'text-white font-bold' : 'text-slate-300'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-3 text-sm font-bold text-white bg-gradient-to-r from-red-600 via-rose-600 to-red-700 rounded-lg flex items-center justify-center gap-2 shadow-md shadow-red-500/20"
            >
              Get In Touch
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

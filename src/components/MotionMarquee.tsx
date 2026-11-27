import React from 'react';
import { Code, ShieldCheck, Zap, Globe, Smartphone, Layers } from 'lucide-react';

export const MotionMarquee: React.FC = () => {
  const items = [
    { label: 'WAGA SHOP MARKETPLACE', icon: Globe },
    { label: 'YAM TV PUBLISHING', icon: Layers },
    { label: 'FULL-STACK ENGINEERING', icon: Code },
    { label: 'ANDROID DEVELOPMENT', icon: Smartphone },
    { label: 'IT INFRASTRUCTURE', icon: ShieldCheck },
    { label: 'SWEET LUXURY DESIGN', icon: Zap },
  ];

  return (
    <div className="w-full bg-slate-900 border-y border-red-500/30 py-3.5 overflow-hidden shadow-2xl relative z-20">
      <div className="flex whitespace-nowrap animate-marquee">
        {/* Double the array for seamless infinite marquee loop */}
        {[...items, ...items, ...items].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="inline-flex items-center gap-3 mx-6 text-xs font-mono font-bold tracking-widest text-slate-200 uppercase hover:text-red-400 transition-colors shrink-0 group cursor-default"
            >
              <Icon className="w-4 h-4 text-red-500 group-hover:scale-125 transition-transform" />
              <span>{item.label}</span>
              <span className="text-red-500/50 pl-3">★</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

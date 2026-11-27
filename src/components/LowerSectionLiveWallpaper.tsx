import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export const LowerSectionLiveWallpaper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Floating crimson ember particles effect over liquid wallpaper
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles: {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      pulse: number;
      color: string;
    }[] = [];

    const colors = ['#f43f5e', '#e11d48', '#fb7185', '#f59e0b', '#ffffff'];

    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.2 + 0.8,
        speedY: -(Math.random() * 0.5 + 0.2),
        speedX: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.6 + 0.3,
        pulse: Math.random() * 0.04 + 0.01,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.opacity += Math.sin(Date.now() * p.pulse) * 0.008;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.1, Math.min(0.8, p.opacity));
        ctx.shadowBlur = 6;
        ctx.shadowColor = '#e11d48';
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative z-10 bg-slate-950 text-white overflow-hidden">
      {/* 1. FIXED LIVE WALLPAPER IMAGE LAYER */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1.02, 1.07, 1.02],
            filter: [
              'brightness(0.85) contrast(1.1) saturate(1.1)',
              'brightness(1.02) contrast(1.18) saturate(1.2)',
              'brightness(0.85) contrast(1.1) saturate(1.1)',
            ],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="sticky top-0 w-full h-screen"
        >
          <img
            src="/assets/aistudio/image_44b792ec.png"
            alt="Lower Section Live Wallpaper"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Dark Vignette Overlays for High Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/75 to-slate-950" />
        <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px]" />
      </div>

      {/* 2. LIVE PARTICLES CANVAS */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-1 pointer-events-none w-full h-full"
      />

      {/* 3. FOREGROUND SECTION CONTENT */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

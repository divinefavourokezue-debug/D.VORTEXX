import React, { useEffect, useRef, useState } from 'react';

interface SoundlessVideoProps {
  src?: string;
  poster?: string;
  className?: string;
  type?: 'cyber' | 'ruby-vortex' | 'code-grid' | 'particles';
  overlayOpacity?: number;
}

export const SoundlessVideoPlayer: React.FC<SoundlessVideoProps> = ({
  src,
  poster,
  className = '',
  type = 'ruby-vortex',
  overlayOpacity = 0.35,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  // Procedural Canvas Motion Reel Fallback (Runs if video fails or as primary motion reel)
  useEffect(() => {
    if (videoLoaded && videoRef.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const resize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      time += 0.02;
      const w = canvas.width;
      const h = canvas.height;

      if (!w || !h || w <= 0 || h <= 0 || !Number.isFinite(w) || !Number.isFinite(h)) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);

      if (type === 'ruby-vortex' || type === 'particles') {
        // Glowing Red & Sapphire Motion Rings
        for (let i = 0; i < 12; i++) {
          const radius = (i + 1) * (w / 18) + Math.sin(time + i) * 15;
          const safeRadius = Number.isFinite(radius) ? Math.max(1, radius) : 1;
          ctx.beginPath();
          ctx.arc(w / 2, h / 2, safeRadius, 0, Math.PI * 2);
          ctx.strokeStyle = i % 2 === 0 ? 'rgba(225, 29, 72, 0.25)' : 'rgba(37, 99, 235, 0.2)';
          ctx.lineWidth = 2 + Math.sin(time * 2 + i) * 1.5;
          ctx.stroke();
        }

        // Floating Motion Sparks
        for (let j = 0; j < 25; j++) {
          const px = (Math.sin(time + j * 1.3) * 0.5 + 0.5) * w;
          const py = (Math.cos(time * 0.8 + j * 0.9) * 0.5 + 0.5) * h;
          if (Number.isFinite(px) && Number.isFinite(py)) {
            ctx.beginPath();
            ctx.arc(px, py, Math.max(1, 2.5 + Math.sin(time + j) * 1.5), 0, Math.PI * 2);
            ctx.fillStyle = j % 3 === 0 ? 'rgba(225, 29, 72, 0.8)' : 'rgba(245, 158, 11, 0.8)';
            ctx.fill();
          }
        }
      } else if (type === 'code-grid') {
        // Cyber Grid & Scanline Motion
        ctx.strokeStyle = 'rgba(225, 29, 72, 0.15)';
        ctx.lineWidth = 1;
        const gridSize = 28;
        const offset = (time * 20) % gridSize;

        for (let x = 0; x < w; x += gridSize) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = offset; y < h; y += gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }

        // Horizontal Scan Beam
        const scanY = h > 0 ? (time * 120) % h : 0;
        const startY = scanY - 20;
        const endY = scanY + 20;

        if (Number.isFinite(scanY) && Number.isFinite(startY) && Number.isFinite(endY)) {
          const grad = ctx.createLinearGradient(0, startY, 0, endY);
          grad.addColorStop(0, 'rgba(225, 29, 72, 0)');
          grad.addColorStop(0.5, 'rgba(225, 29, 72, 0.3)');
          grad.addColorStop(1, 'rgba(225, 29, 72, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, startY, w, 40);
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [type, videoLoaded]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Video element if src provided */}
      {src ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          loop
          muted
          playsInline
          onLoadedData={() => setVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            videoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : null}

      {/* Canvas Procedural Fallback / Motion Generator */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          videoLoaded ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Dark Scrim Overlay for WCAG Legibility */}
      <div
        className="absolute inset-0 bg-slate-950 pointer-events-none"
        style={{ opacity: overlayOpacity }}
      />
    </div>
  );
};

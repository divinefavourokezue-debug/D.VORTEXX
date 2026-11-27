import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, Activity, Play, Pause, Zap, Eye } from 'lucide-react';

type WallpaperMode = 'vortex' | 'particles' | 'grid';

export const InteractiveLiveBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<WallpaperMode>('vortex');
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [showControls, setShowControls] = useState<boolean>(false);
  const [particleDensity, setParticleDensity] = useState<'high' | 'balanced'>('balanced');

  const mousePos = useRef<{ x: number; y: number; targetX: number; targetY: number }>({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
  });

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // Detect software rendering
    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch (e) {
        return true;
      }
    })();

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf8fafc, 0.025);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 15);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // Clean previous
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // Main Group
    const backgroundGroup = new THREE.Group();

    // 3. Particle Swarm (Ruby Red & Royal Blue)
    const count = isSoftwareGl ? 120 : particleDensity === 'high' ? 450 : 280;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const originalPositions = new Float32Array(count * 3);

    const colorRuby = new THREE.Color(0xe11d48); // Sweet Crimson
    const colorBlue = new THREE.Color(0x2563eb); // Royal Tech Blue
    const colorGold = new THREE.Color(0xf59e0b); // Luxury Amber Gold

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 35;
      const y = (Math.random() - 0.5) * 35;
      const z = (Math.random() - 0.5) * 20;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      originalPositions[i * 3] = x;
      originalPositions[i * 3 + 1] = y;
      originalPositions[i * 3 + 2] = z;

      velocities[i * 3] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;

      // Color distribution: 50% Crimson Ruby, 40% Royal Blue, 10% Gold
      const rand = Math.random();
      const pColor = rand < 0.5 ? colorRuby : rand < 0.9 ? colorBlue : colorGold;
      colors[i * 3] = pColor.r;
      colors[i * 3 + 1] = pColor.g;
      colors[i * 3 + 2] = pColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.18,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.NormalBlending,
    });

    const particleSystem = new THREE.Points(geometry, particleMaterial);
    backgroundGroup.add(particleSystem);

    // 4. Interactive Fluid Grid Mesh
    const gridGeo = new THREE.PlaneGeometry(50, 50, 32, 32);
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0xe11d48,
      wireframe: true,
      transparent: true,
      opacity: 0.07,
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.position.z = -8;
    gridMesh.rotation.x = -Math.PI / 4;
    backgroundGroup.add(gridMesh);

    // 5. Dynamic Lighting
    const rubyLight = new THREE.PointLight(0xe11d48, 8, 30);
    rubyLight.position.set(-8, 5, 2);
    backgroundGroup.add(rubyLight);

    const blueLight = new THREE.PointLight(0x2563eb, 8, 30);
    blueLight.position.set(8, -5, 2);
    backgroundGroup.add(blueLight);

    scene.add(backgroundGroup);

    // Mouse & Touch Interaction Handlers
    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 + 1;
      mousePos.current.targetX = normX * 8;
      mousePos.current.targetY = normY * 6;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const normX = (touch.clientX / window.innerWidth) * 2 - 1;
        const normY = -(touch.clientY / window.innerHeight) * 2 + 1;
        mousePos.current.targetX = normX * 8;
        mousePos.current.targetY = normY * 6;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // Resize Handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!isPaused) {
        const elapsedTime = clock.getElapsedTime();

        // Smooth Mouse Lerp
        mousePos.current.x += (mousePos.current.targetX - mousePos.current.x) * 0.05;
        mousePos.current.y += (mousePos.current.targetY - mousePos.current.y) * 0.05;

        // Group gentle tilt
        backgroundGroup.rotation.y = mousePos.current.x * 0.04;
        backgroundGroup.rotation.x = -mousePos.current.y * 0.04;

        // Dynamic light orbits
        rubyLight.position.x = Math.sin(elapsedTime * 0.8) * 10 + mousePos.current.x;
        rubyLight.position.y = Math.cos(elapsedTime * 0.6) * 8 + mousePos.current.y;

        blueLight.position.x = -Math.sin(elapsedTime * 0.7) * 10 - mousePos.current.x;
        blueLight.position.y = -Math.cos(elapsedTime * 0.9) * 8 - mousePos.current.y;

        // Particle dynamics & repulsion physics
        const posAttr = geometry.attributes.position as THREE.BufferAttribute;
        const posArray = posAttr.array as Float32Array;

        for (let i = 0; i < count; i++) {
          let x = posArray[i * 3];
          let y = posArray[i * 3 + 1];
          let z = posArray[i * 3 + 2];

          // Natural float drift
          x += velocities[i * 3];
          y += velocities[i * 3 + 1];
          z += velocities[i * 3 + 2];

          // Bounds wrap
          if (Math.abs(x) > 20) velocities[i * 3] *= -1;
          if (Math.abs(y) > 20) velocities[i * 3 + 1] *= -1;
          if (Math.abs(z) > 12) velocities[i * 3 + 2] *= -1;

          // Mouse attraction/repulsion radius
          const dx = x - mousePos.current.x;
          const dy = y - mousePos.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 4.5) {
            const force = (4.5 - dist) * 0.03;
            x += (dx / dist) * force;
            y += (dy / dist) * force;
          }

          posArray[i * 3] = x;
          posArray[i * 3 + 1] = y;
          posArray[i * 3 + 2] = z;
        }

        posAttr.needsUpdate = true;

        // Grid Wave Deformation
        const gridPositions = gridGeo.attributes.position as THREE.BufferAttribute;
        const gridArray = gridPositions.array as Float32Array;
        for (let j = 0; j < gridPositions.count; j++) {
          const gx = gridArray[j * 3];
          const gy = gridArray[j * 3 + 1];
          gridArray[j * 3 + 2] = Math.sin(gx * 0.3 + elapsedTime * 1.2) * Math.cos(gy * 0.3 + elapsedTime * 1.2) * 1.2;
        }
        gridPositions.needsUpdate = true;
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      geometry.dispose();
      particleMaterial.dispose();
      gridGeo.dispose();
      gridMat.dispose();
      renderer.dispose();
    };
  }, [mode, isPaused, particleDensity]);

  return (
    <>
      {/* Fixed Full-Screen Interactive Live Wallpaper Canvas */}
      <div
        ref={containerRef}
        className="fixed inset-0 z-0 pointer-events-none w-full h-full opacity-80"
        title="Interactive Live Wallpaper — Reacts to mouse and touch movement"
      />

      {/* Interactive Wallpaper Controls Panel (Floating Bottom Right) */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 font-mono">
        {showControls && (
          <div className="p-3.5 bg-slate-900/90 backdrop-blur-md border border-red-500/30 rounded-2xl shadow-2xl text-white text-xs space-y-3 animate-in fade-in slide-in-from-bottom-3 duration-200 max-w-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-red-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-red-500" />
                <span>LIVE WALLPAPER ENGINE</span>
              </span>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-800">
                ACTIVE 60FPS
              </span>
            </div>

            {/* Play/Pause Control */}
            <div className="flex items-center justify-between gap-3 text-[11px]">
              <span className="text-slate-400">Motion State:</span>
              <button
                onClick={() => setIsPaused(!isPaused)}
                className={`px-2.5 py-1 rounded font-bold flex items-center gap-1 transition-colors ${
                  isPaused
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50'
                    : 'bg-red-600 text-white shadow-xs'
                }`}
              >
                {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                <span>{isPaused ? 'Paused' : 'Active Flow'}</span>
              </button>
            </div>

            {/* Density Selector */}
            <div className="flex items-center justify-between gap-3 text-[11px]">
              <span className="text-slate-400">Particle Density:</span>
              <button
                onClick={() => setParticleDensity(particleDensity === 'balanced' ? 'high' : 'balanced')}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold flex items-center gap-1 transition-colors"
              >
                <Zap className="w-3 h-3 text-red-400" />
                <span>{particleDensity === 'balanced' ? 'Balanced' : 'High Intensity'}</span>
              </button>
            </div>

            <p className="text-[10px] text-slate-400 leading-normal pt-1 border-t border-slate-800">
              💡 Move your cursor or swipe across the screen to interact with the live crimson & sapphire energy particles.
            </p>
          </div>
        )}

      </div>
    </>
  );
};

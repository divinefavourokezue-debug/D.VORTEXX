import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface ThreeVortexCanvasProps {
  className?: string;
}

export const ThreeVortexCanvas: React.FC<ThreeVortexCanvasProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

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

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.2);

    // 2. High-Performance WebGL Renderer (100% Transparent Background)
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x000000, 0); // 100% transparent to match the site background
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    // 3. Studio Environment Reflection (RoomEnvironment) for Authentic PBR Chrome & Jewels
    let pmremGenerator: THREE.PMREMGenerator | null = null;
    let envTexture: THREE.Texture | null = null;
    try {
      pmremGenerator = new THREE.PMREMGenerator(renderer);
      pmremGenerator.compileEquirectangularShader();
      const roomEnv = new RoomEnvironment();
      envTexture = pmremGenerator.fromScene(roomEnv, 0.04).texture;
      scene.environment = envTexture;
      pmremGenerator.dispose();
    } catch (err) {
      console.warn('RoomEnvironment fallback to standard studio lighting', err);
    }

    // Clear previous children
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // 4. Main 3D Container (Holds the entire logo emblem & effects)
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 5. Authentic Chiseled Cyber "D" Emblem Geometry
    // Accurately matches the faceted angled bevels of the official D.VORTEXX emblem
    const dGroup = new THREE.Group();

    // Outer Chiseled D Profile with angled bevel corners
    const dShape = new THREE.Shape();
    dShape.moveTo(-1.15, -1.35);
    dShape.lineTo(-1.15, 0.95);
    dShape.lineTo(-0.75, 1.45); // Top angled tech chamfer
    dShape.lineTo(0.35, 1.45);
    dShape.bezierCurveTo(1.25, 1.45, 1.75, 0.9, 1.75, 0.0);
    dShape.bezierCurveTo(1.75, -0.9, 1.25, -1.45, 0.35, -1.45);
    dShape.lineTo(-0.75, -1.45); // Bottom angled tech chamfer
    dShape.lineTo(-1.15, -1.05);
    dShape.lineTo(-1.15, -1.35);

    // Inner Chiseled Hole
    const dHole = new THREE.Path();
    dHole.moveTo(-0.55, -0.85);
    dHole.lineTo(-0.55, 0.85);
    dHole.lineTo(0.15, 0.85);
    dHole.bezierCurveTo(0.85, 0.85, 1.15, 0.45, 1.15, 0.0);
    dHole.bezierCurveTo(1.15, -0.45, 0.85, -0.85, 0.15, -0.85);
    dHole.lineTo(-0.55, -0.85);
    dShape.holes.push(dHole);

    const extrudeSettingsD = {
      depth: 0.36,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.08,
      bevelThickness: 0.09,
    };

    const dGeo = new THREE.ExtrudeGeometry(dShape, extrudeSettingsD);
    dGeo.center();

    // Pure mirror chrome finish with crisp specular reflections
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.97,
      roughness: 0.08,
      envMapIntensity: 1.6,
    });
    const dMesh = new THREE.Mesh(dGeo, chromeMat);
    dGroup.add(dMesh);

    // 6. The Inner Faceted "V" (Ruby Crimson Left Facet + Sapphire Blue Right Facet)
    const vExtrudeSettings = {
      depth: 0.45,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.065,
      bevelThickness: 0.075,
    };

    // Left Faceted Ruby Arm
    const vLeftShape = new THREE.Shape();
    vLeftShape.moveTo(-0.45, 0.9);
    vLeftShape.lineTo(-0.06, 0.9);
    vLeftShape.lineTo(0.06, -0.88);
    vLeftShape.lineTo(-0.32, -0.88);
    vLeftShape.lineTo(-0.45, 0.9);

    const vLeftGeo = new THREE.ExtrudeGeometry(vLeftShape, vExtrudeSettings);
    vLeftGeo.center();

    const rubyMat = new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      metalness: 0.88,
      roughness: 0.12,
      emissive: 0x9f1239,
      emissiveIntensity: 0.42,
      envMapIntensity: 1.4,
    });
    const vLeftMesh = new THREE.Mesh(vLeftGeo, rubyMat);
    vLeftMesh.position.set(-0.25, -0.04, 0.09);
    vLeftMesh.rotation.z = -0.22;
    dGroup.add(vLeftMesh);

    // Right Faceted Sapphire Blue Arm
    const vRightShape = new THREE.Shape();
    vRightShape.moveTo(-0.06, 0.9);
    vRightShape.lineTo(0.38, 0.9);
    vRightShape.lineTo(0.06, -0.88);
    vRightShape.lineTo(-0.24, -0.88);
    vRightShape.lineTo(-0.06, 0.9);

    const vRightGeo = new THREE.ExtrudeGeometry(vRightShape, vExtrudeSettings);
    vRightGeo.center();

    const sapphireMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      metalness: 0.88,
      roughness: 0.12,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.42,
      envMapIntensity: 1.4,
    });
    const vRightMesh = new THREE.Mesh(vRightGeo, sapphireMat);
    vRightMesh.position.set(0.31, -0.04, 0.09);
    vRightMesh.rotation.z = 0.22;
    dGroup.add(vRightMesh);

    mainGroup.add(dGroup);

    // 7. Sweeping 3D Elliptical Orbital Ring (Front Ruby Arc + Back Cyan Sapphire Arc)
    const orbitRadiusX = 2.85;
    const orbitRadiusY = 1.45;

    // Front Ruby Crescent Ring
    const rubyCurve = new THREE.EllipseCurve(
      0, 0,
      orbitRadiusX, orbitRadiusY,
      0, Math.PI * 1.15,
      false,
      0
    );
    const rubyPoints = rubyCurve.getPoints(90);
    const rubyCurve3D = new THREE.CatmullRomCurve3(
      rubyPoints.map((p) => new THREE.Vector3(p.x, p.y, 0))
    );
    const rubyRingGeo = new THREE.TubeGeometry(rubyCurve3D, 80, 0.055, 16, false);

    const rubyRingMat = new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      metalness: 0.92,
      roughness: 0.12,
      emissive: 0xf43f5e,
      emissiveIntensity: 0.85,
    });
    const rubyRingMesh = new THREE.Mesh(rubyRingGeo, rubyRingMat);

    // Back Sapphire/Cyan Crescent Ring
    const cyanCurve = new THREE.EllipseCurve(
      0, 0,
      orbitRadiusX, orbitRadiusY,
      Math.PI * 1.1, Math.PI * 2.05,
      false,
      0
    );
    const cyanPoints = cyanCurve.getPoints(90);
    const cyanCurve3D = new THREE.CatmullRomCurve3(
      cyanPoints.map((p) => new THREE.Vector3(p.x, p.y, 0))
    );
    const cyanRingGeo = new THREE.TubeGeometry(cyanCurve3D, 80, 0.048, 16, false);

    const cyanRingMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      metalness: 0.9,
      roughness: 0.12,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.9,
    });
    const cyanRingMesh = new THREE.Mesh(cyanRingGeo, cyanRingMat);

    const orbitRingGroup = new THREE.Group();
    orbitRingGroup.add(rubyRingMesh);
    orbitRingGroup.add(cyanRingMesh);

    // Dynamic Tilt matching the official emblem's cinematic angle
    orbitRingGroup.rotation.x = -Math.PI / 3.1;
    orbitRingGroup.rotation.y = Math.PI / 6.2;
    orbitRingGroup.rotation.z = Math.PI / 11;
    mainGroup.add(orbitRingGroup);

    // 8. Orbiting Metallic Sapphire/Cyan Satellite Sphere with Glowing Specular Core
    const satelliteGroup = new THREE.Group();
    const satelliteGeo = new THREE.SphereGeometry(0.19, 32, 32);
    const satelliteMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.96,
      roughness: 0.06,
      emissive: 0x0284c7,
      emissiveIntensity: 0.95,
      envMapIntensity: 2.0,
    });
    const satelliteSphere = new THREE.Mesh(satelliteGeo, satelliteMat);
    satelliteGroup.add(satelliteSphere);

    // Small specular halo ring around the satellite
    const satHaloGeo = new THREE.TorusGeometry(0.26, 0.018, 16, 32);
    const satHaloMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.8,
    });
    const satHalo = new THREE.Mesh(satHaloGeo, satHaloMat);
    satHalo.rotation.x = Math.PI / 2;
    satelliteGroup.add(satHalo);

    // Real dynamic point light radiating from the satellite onto the chrome emblem
    const satelliteLight = new THREE.PointLight(0x38bdf8, 3.2, 5.5);
    satelliteGroup.add(satelliteLight);

    orbitRingGroup.add(satelliteGroup);

    // 9. Soft Grounding Contact Shadow (Radial gradient on transparent plane)
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const shadowCtx = shadowCanvas.getContext('2d');
    if (shadowCtx) {
      const grad = shadowCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
      grad.addColorStop(0, 'rgba(15, 23, 42, 0.28)');
      grad.addColorStop(0.5, 'rgba(15, 23, 42, 0.12)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      shadowCtx.fillStyle = grad;
      shadowCtx.fillRect(0, 0, 256, 256);
    }
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(5.2, 2.6);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.position.set(0, -2.1, 0);
    shadowMesh.rotation.x = -Math.PI / 2.3;
    mainGroup.add(shadowMesh);

    // 10. Floating Cosmic Embers (Clean, Subtle Ruby Crimson & Sapphire Sparks)
    const sparkCount = isSoftwareGl ? 50 : 120;
    const sparkGeo = new THREE.BufferGeometry();
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkColors = new Float32Array(sparkCount * 3);

    const cRuby = new THREE.Color(0xe11d48);
    const cBlue = new THREE.Color(0x0284c7);

    for (let i = 0; i < sparkCount; i++) {
      const r = 2.1 + Math.random() * 2.2;
      const th = Math.random() * Math.PI * 2;
      const ph = (Math.random() - 0.5) * Math.PI * 0.8;

      sparkPos[i * 3] = r * Math.cos(th) * Math.cos(ph);
      sparkPos[i * 3 + 1] = r * Math.sin(ph);
      sparkPos[i * 3 + 2] = r * Math.sin(th) * Math.cos(ph);

      const col = Math.random() > 0.5 ? cRuby : cBlue;
      sparkColors[i * 3] = col.r;
      sparkColors[i * 3 + 1] = col.g;
      sparkColors[i * 3 + 2] = col.b;
    }

    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));

    const sparkMat = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
    });
    const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
    mainGroup.add(sparkPoints);

    // 11. Balanced Studio Lighting Setup
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rubyRimLight = new THREE.PointLight(0xe11d48, 5.0, 10);
    rubyRimLight.position.set(-4, 0.5, 2.5);
    scene.add(rubyRimLight);

    const blueRimLight = new THREE.PointLight(0x0284c7, 4.5, 10);
    blueRimLight.position.set(4, 0.5, 2.5);
    scene.add(blueRimLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    // 12. Fluid Drag & Parallax Mouse Tracking Interaction
    let isDragging = false;
    let autoRotate = true;
    let targetRotX = 0.08;
    let targetRotY = 0;
    let currRotX = 0.08;
    let currRotY = 0;
    let prevPointerX = 0;
    let prevPointerY = 0;

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      autoRotate = false;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      prevPointerX = clientX;
      prevPointerY = clientY;
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      if (isDragging) {
        const deltaX = clientX - prevPointerX;
        const deltaY = clientY - prevPointerY;

        targetRotY += deltaX * 0.0075;
        targetRotX += deltaY * 0.0075;

        // Clamp vertical rotation for clean presentation
        targetRotX = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, targetRotX));

        prevPointerX = clientX;
        prevPointerY = clientY;
      } else {
        const rect = container.getBoundingClientRect();
        const normX = ((clientX - rect.left) / rect.width) * 2 - 1;
        const normY = -((clientY - rect.top) / rect.height) * 2 + 1;
        if (normX >= -1.2 && normX <= 1.2 && normY >= -1.2 && normY <= 1.2) {
          targetRotY = normX * 0.42;
          targetRotX = -normY * 0.32;
        }
      }
    };

    const onPointerUp = () => {
      isDragging = false;
      setTimeout(() => {
        if (!isDragging) {
          autoRotate = true;
        }
      }, 2500);
    };

    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    container.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h || w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 13. High-Fidelity 60FPS Animation Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Continuous gentle rotation when idle
      if (autoRotate) {
        targetRotY += delta * 0.3;
      }

      // Smooth exponential damping
      currRotX += (targetRotX - currRotX) * 0.065;
      currRotY += (targetRotY - currRotY) * 0.065;

      mainGroup.rotation.x = currRotX;
      mainGroup.rotation.y = currRotY;

      // Gentle floating levitation (Elevated position to bring logo up)
      mainGroup.position.y = 0.45 + Math.sin(elapsed * 1.6) * 0.09;

      // Orbiting Satellite Sphere Motion along elliptical path
      const satAngle = elapsed * 1.5;
      satelliteGroup.position.x = Math.cos(satAngle) * orbitRadiusX;
      satelliteGroup.position.y = Math.sin(satAngle) * orbitRadiusY;
      satelliteGroup.position.z = Math.sin(satAngle * 2) * 0.12;
      satHalo.rotation.z = elapsed * 2.0;

      // Subtle sparkle particle drift
      sparkPoints.rotation.y = elapsed * 0.05;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      container.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);

      container.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);

      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);

      dGeo.dispose();
      vLeftGeo.dispose();
      vRightGeo.dispose();
      rubyRingGeo.dispose();
      cyanRingGeo.dispose();
      satelliteGeo.dispose();
      satHaloGeo.dispose();
      shadowGeo.dispose();
      sparkGeo.dispose();

      chromeMat.dispose();
      rubyMat.dispose();
      sapphireMat.dispose();
      rubyRingMat.dispose();
      cyanRingMat.dispose();
      satelliteMat.dispose();
      satHaloMat.dispose();
      shadowMat.dispose();
      shadowTexture.dispose();
      sparkMat.dispose();

      if (envTexture) {
        envTexture.dispose();
      }

      renderer.dispose();
    };
  }, []);

  return (
    <div className={`relative w-full h-full flex items-center justify-center select-none bg-transparent ${className}`}>
      {/* 3D WebGL Canvas Viewport - 100% Transparent, seamless with website background */}
      <div
        ref={containerRef}
        className="w-full h-full min-h-[380px] md:min-h-[480px] relative cursor-grab active:cursor-grabbing touch-none bg-transparent"
        title="Interactive 3D D.VORTEXX Emblem — Drag to rotate 360°"
      />
    </div>
  );
};

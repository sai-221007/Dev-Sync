import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const DevSyncHero3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability safely
    try {
      const canvasTest = document.createElement('canvas');
      const gl = canvasTest.getContext('webgl') || canvasTest.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
        return;
      }
    } catch {
      setHasWebGL(false);
      return;
    }

    let animationFrameId: number;
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 8.5;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);
    } catch (e) {
      console.warn('WebGL init error, falling back:', e);
      setHasWebGL(false);
      return;
    }

    // Main Group for interactive mouse tilt
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Central Core: Holographic Dodecahedron & Wireframe
    const coreGeo = new THREE.IcosahedronGeometry(1.6, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x111A33,
      wireframe: false,
      transparent: true,
      opacity: 0.85,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    mainGroup.add(coreMesh);

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x39D9FF,
      wireframe: true,
      transparent: true,
      opacity: 0.6,
    });
    const wireMesh = new THREE.Mesh(coreGeo, wireMat);
    mainGroup.add(wireMesh);

    // 2. Synchronizing Gimbal Orbit Rings
    const ring1Geo = new THREE.TorusGeometry(2.5, 0.02, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x5575FF,
      transparent: true,
      opacity: 0.7,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    mainGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(3.0, 0.025, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x5BFFC8,
      transparent: true,
      opacity: 0.65,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.z = Math.PI / 6;
    mainGroup.add(ring2);

    // 3. Orbiting Developer Nodes (Luminous Spheres representing connected peers)
    const nodeCount = 6;
    const nodes: THREE.Mesh[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const nodeColors = [0x39D9FF, 0x5BFFC8, 0x5575FF, 0x39D9FF, 0x5BFFC8, 0xFFB800];

    for (let i = 0; i < nodeCount; i++) {
      const nodeMat = new THREE.MeshBasicMaterial({
        color: nodeColors[i % nodeColors.length],
      });
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      mainGroup.add(node);
      nodes.push(node);
    }

    // 4. Connecting Data Stream Lines (Dynamic buffer geometry)
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x39D9FF,
      transparent: true,
      opacity: 0.4,
    });
    const lineGeo = new THREE.BufferGeometry();
    const linePositions = new Float32Array(nodeCount * 6);
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    mainGroup.add(lines);

    // 5. Ambient Floating Code Sync Particles
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 9;
      posArray[i + 1] = (Math.random() - 0.5) * 9;
      posArray[i + 2] = (Math.random() - 0.5) * 6;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.05,
      color: 0x39D9FF,
      transparent: true,
      opacity: 0.6,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    setIsLoaded(true);

    // Mouse Tracking for Smooth Parallax Tilt
    let targetX = 0;
    let targetY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = x * 0.8;
      targetY = y * 0.8;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let clock = new THREE.Clock();
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth inertia rotation
      mainGroup.rotation.y += 0.005;
      mainGroup.rotation.x += (targetY - mainGroup.rotation.x) * 0.05;
      mainGroup.rotation.y += (targetX - (mainGroup.rotation.y % (Math.PI * 2))) * 0.03;

      // Rotate Gimbal Rings
      ring1.rotation.z += 0.008;
      ring2.rotation.x += 0.006;
      coreMesh.rotation.y -= 0.004;
      wireMesh.rotation.y -= 0.004;

      // Orbit Nodes and update connecting stream lines
      const positions = lineGeo.attributes.position.array as Float32Array;
      nodes.forEach((node, idx) => {
        const angle = elapsedTime * 0.8 + (idx * Math.PI * 2) / nodeCount;
        const radius = 2.4 + Math.sin(elapsedTime * 1.5 + idx) * 0.25;
        const yOffset = Math.sin(angle * 1.5) * 1.1;

        node.position.x = Math.cos(angle) * radius;
        node.position.y = yOffset;
        node.position.z = Math.sin(angle) * radius;

        // Line from center (0,0,0) to node
        const posIndex = idx * 6;
        positions[posIndex] = 0;
        positions[posIndex + 1] = 0;
        positions[posIndex + 2] = 0;
        positions[posIndex + 3] = node.position.x;
        positions[posIndex + 4] = node.position.y;
        positions[posIndex + 5] = node.position.z;
      });
      lineGeo.attributes.position.needsUpdate = true;

      // Slowly drift background particles
      particleSystem.rotation.y = elapsedTime * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
        renderer.dispose();
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[380px] sm:h-[450px] lg:h-[520px] flex items-center justify-center">
      {/* 3D WebGL Canvas Container */}
      <div
        ref={containerRef}
        className={`w-full h-full transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Graceful Fallback if WebGL is unsupported or disabled */}
      {!hasWebGL && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-48 h-48 rounded-full border border-[#39D9FF]/40 bg-gradient-to-tr from-[#111A33] to-[#080D1B] flex items-center justify-center animate-pulse">
            <div className="w-36 h-36 rounded-full border border-dashed border-[#5BFFC8]/50 flex items-center justify-center animate-sync-spin">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] flex items-center justify-center shadow-lg shadow-[#39D9FF]/30">
                <span className="text-white font-mono font-bold text-xl">&lt; / &gt;</span>
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs text-[#93A0B8] font-mono">DevSync Interactive Neural Matrix</p>
        </div>
      )}

      {/* Floating HUD Badges around 3D core */}
      <div className="absolute top-6 right-4 sm:right-8 glass-panel px-3.5 py-2 rounded-xl text-xs font-mono flex items-center gap-2 border border-[#39D9FF]/30 shadow-lg pointer-events-none animate-float">
        <span className="w-2 h-2 rounded-full bg-[#5BFFC8] animate-ping" />
        <span className="text-white font-semibold">Live Sync Engine:</span>
        <span className="text-[#39D9FF]">0.4ms</span>
      </div>

      <div className="absolute bottom-6 left-4 sm:left-8 glass-panel px-3.5 py-2 rounded-xl text-xs font-mono flex items-center gap-2 border border-[#5575FF]/30 shadow-lg pointer-events-none animate-float" style={{ animationDelay: '1.5s' }}>
        <span className="w-2 h-2 rounded-full bg-[#39D9FF]" />
        <span className="text-[#93A0B8]">Active Peers:</span>
        <span className="text-[#5BFFC8] font-bold">4 Nodes Connected</span>
      </div>
    </div>
  );
};
export default DevSyncHero3D;

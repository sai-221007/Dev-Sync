import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface DevSync3DBackgroundProps {
  className?: string;
  intensity?: number;
}

export const DevSync3DBackground: React.FC<DevSync3DBackgroundProps> = ({
  className = '',
  intensity = 1.0,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [isLowPower, setIsLowPower] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Accessibility: Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // 2. WebGL Support Detection
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
        return;
      }
    } catch {
      setHasWebGL(false);
      return;
    }

    // Performance detection: Check hardware concurrency / low memory
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) {
      setIsLowPower(true);
    }

    let animationFrameId: number;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // 3. Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080d1b, 0.045);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isLowPower,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      container.appendChild(renderer.domElement);
    } catch (err) {
      console.warn('WebGL Renderer failed to initialize:', err);
      setHasWebGL(false);
      return;
    }

    // 4. Dynamic Lighting System (Blue, Violet, Cyan Illumination)
    const ambientLight = new THREE.AmbientLight(0x0c1530, 1.8 * intensity);
    scene.add(ambientLight);

    // Cyan Key Light (Floating upper-right)
    const cyanLight = new THREE.PointLight(0x39d9ff, 3.5 * intensity, 25);
    cyanLight.position.set(6, 4, 4);
    scene.add(cyanLight);

    // Violet Rim Light (Floating lower-left)
    const violetLight = new THREE.PointLight(0x8b5cf6, 3.8 * intensity, 25);
    violetLight.position.set(-6, -3, 3);
    scene.add(violetLight);

    // Digital Blue Fill Light (Depth background)
    const blueLight = new THREE.PointLight(0x3b82f6, 2.5 * intensity, 30);
    blueLight.position.set(0, 5, -5);
    scene.add(blueLight);

    // Neon Mint Accent Light (Lower right)
    const mintLight = new THREE.PointLight(0x5bffc8, 2.0 * intensity, 20);
    mintLight.position.set(4, -5, 2);
    scene.add(mintLight);

    // Root Group for Mouse Parallax Tilt
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 5. Procedural 3D Geometric Objects (Inspired by CGTrader futuristic props & ThreeUI WebGL scenes)
    const disposables: { dispose: () => void }[] = [];

    // --- A. Floating Procedural Cubes (Glass + Glowing Wireframes) ---
    const cubeCount = isLowPower ? 5 : 9;
    const cubes: {
      mesh: THREE.Group;
      rotSpeed: { x: number; y: number; z: number };
      floatSpeed: number;
      floatOffset: number;
      initialY: number;
    }[] = [];

    const cubeGeo = new THREE.BoxGeometry(1, 1, 1);
    disposables.push(cubeGeo);

    const cubeMat = new THREE.MeshStandardMaterial({
      color: 0x0d1838,
      metalness: 0.85,
      roughness: 0.15,
      transparent: true,
      opacity: 0.75,
    });
    disposables.push(cubeMat);

    const edgeGeo = new THREE.EdgesGeometry(cubeGeo);
    disposables.push(edgeGeo);

    const edgeMatCyan = new THREE.LineBasicMaterial({
      color: 0x39d9ff,
      transparent: true,
      opacity: 0.7,
      linewidth: 1.5,
    });
    const edgeMatViolet = new THREE.LineBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.65,
      linewidth: 1.5,
    });
    const edgeMatMint = new THREE.LineBasicMaterial({
      color: 0x5bffc8,
      transparent: true,
      opacity: 0.6,
      linewidth: 1.5,
    });
    disposables.push(edgeMatCyan, edgeMatViolet, edgeMatMint);

    const edgeMats = [edgeMatCyan, edgeMatViolet, edgeMatMint];

    for (let i = 0; i < cubeCount; i++) {
      const cubeGroup = new THREE.Group();
      const faceMesh = new THREE.Mesh(cubeGeo, cubeMat);
      const wireMesh = new THREE.LineSegments(
        edgeGeo,
        edgeMats[i % edgeMats.length]
      );
      cubeGroup.add(faceMesh);
      cubeGroup.add(wireMesh);

      // Random distribution across scene depth (biased towards right & background to frame content)
      const scale = 0.4 + Math.random() * 0.7;
      cubeGroup.scale.set(scale, scale, scale);

      // Distribute mostly in background and midground
      const x = (Math.random() - 0.4) * 14;
      const y = (Math.random() - 0.5) * 8;
      const z = -2 - Math.random() * 7;

      cubeGroup.position.set(x, y, z);
      rootGroup.add(cubeGroup);

      cubes.push({
        mesh: cubeGroup,
        rotSpeed: {
          x: (Math.random() - 0.5) * 0.012,
          y: (Math.random() - 0.5) * 0.015,
          z: (Math.random() - 0.5) * 0.008,
        },
        floatSpeed: 0.6 + Math.random() * 0.8,
        floatOffset: Math.random() * Math.PI * 2,
        initialY: y,
      });
    }

    // --- B. Floating Glass Spheres with Subtle Internal Reflection Glow ---
    const sphereCount = isLowPower ? 4 : 7;
    const spheres: {
      mesh: THREE.Mesh;
      initialPos: THREE.Vector3;
      driftSpeed: number;
      driftRadius: number;
      phase: number;
    }[] = [];

    const sphereGeo = new THREE.SphereGeometry(0.5, 32, 32);
    disposables.push(sphereGeo);

    const sphereMatCyan = new THREE.MeshStandardMaterial({
      color: 0x13385c,
      emissive: 0x0f2b48,
      roughness: 0.1,
      metalness: 0.9,
      transparent: true,
      opacity: 0.65,
    });
    const sphereMatViolet = new THREE.MeshStandardMaterial({
      color: 0x2e1a5a,
      emissive: 0x1d1038,
      roughness: 0.15,
      metalness: 0.85,
      transparent: true,
      opacity: 0.6,
    });
    disposables.push(sphereMatCyan, sphereMatViolet);

    for (let i = 0; i < sphereCount; i++) {
      const mat = i % 2 === 0 ? sphereMatCyan : sphereMatViolet;
      const sphereMesh = new THREE.Mesh(sphereGeo, mat);
      const scale = 0.35 + Math.random() * 0.5;
      sphereMesh.scale.set(scale, scale, scale);

      const x = (Math.random() - 0.35) * 12;
      const y = (Math.random() - 0.5) * 7;
      const z = -1 - Math.random() * 6;
      sphereMesh.position.set(x, y, z);

      rootGroup.add(sphereMesh);
      spheres.push({
        mesh: sphereMesh,
        initialPos: new THREE.Vector3(x, y, z),
        driftSpeed: 0.4 + Math.random() * 0.5,
        driftRadius: 0.2 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // --- C. Orbital Concentric Rings (Planetary Gimbal Harmonics) ---
    const ringGroup = new THREE.Group();
    // Bias rings to the right side where the collaborative workspace sits
    ringGroup.position.set(3.5, 0.2, -2.5);
    rootGroup.add(ringGroup);

    const createRing = (
      radius: number,
      tube: number,
      color: number,
      rotX: number,
      rotY: number
    ) => {
      const geo = new THREE.TorusGeometry(radius, tube, 16, 120);
      disposables.push(geo);
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.45,
      });
      disposables.push(mat);
      const ringMesh = new THREE.Mesh(geo, mat);
      ringMesh.rotation.set(rotX, rotY, 0);
      ringGroup.add(ringMesh);
      return ringMesh;
    };

    const ringInner = createRing(2.8, 0.02, 0x39d9ff, Math.PI / 3.5, Math.PI / 6);
    const ringMid = createRing(3.6, 0.025, 0x8b5cf6, -Math.PI / 4, Math.PI / 4);
    const ringOuter = createRing(4.5, 0.018, 0x5575ff, Math.PI / 5, -Math.PI / 3);

    // --- D. Occasional Traveling Light Particles (Photon Pulses) along Orbital Rings ---
    const photonCount = 4;
    const photons: {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      offset: number;
      ringPlane: 'inner' | 'mid' | 'outer';
    }[] = [];

    const photonGeo = new THREE.SphereGeometry(0.08, 16, 16);
    disposables.push(photonGeo);

    const photonColors = [0x5bffc8, 0x39d9ff, 0xa78bfa, 0x5575ff];

    for (let i = 0; i < photonCount; i++) {
      const photonMat = new THREE.MeshBasicMaterial({
        color: photonColors[i % photonColors.length],
      });
      disposables.push(photonMat);
      const photonMesh = new THREE.Mesh(photonGeo, photonMat);
      ringGroup.add(photonMesh);

      photons.push({
        mesh: photonMesh,
        radius: i % 2 === 0 ? 2.8 : 3.6,
        speed: 0.8 + i * 0.25,
        offset: (i * Math.PI) / 2,
        ringPlane: i % 2 === 0 ? 'inner' : 'mid',
      });
    }

    // --- E. Seamless 3D Particle Cloud (Starfield / Neural Sync Dots) ---
    const particleCount = isLowPower ? 160 : 320;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const baseColors = [
      new THREE.Color(0x39d9ff), // Electric Cyan
      new THREE.Color(0x8b5cf6), // Violet
      new THREE.Color(0x5575ff), // Digital Blue
      new THREE.Color(0x5bffc8), // Neon Mint
    ];

    for (let i = 0; i < particleCount; i++) {
      const idx = i * 3;
      // Spread across wide hero space
      particlePositions[idx] = (Math.random() - 0.5) * 22;
      particlePositions[idx + 1] = (Math.random() - 0.5) * 14;
      particlePositions[idx + 2] = -1 - Math.random() * 12;

      const chosenColor =
        baseColors[Math.floor(Math.random() * baseColors.length)];
      particleColors[idx] = chosenColor.r;
      particleColors[idx + 1] = chosenColor.g;
      particleColors[idx + 2] = chosenColor.b;
    }

    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );
    particleGeo.setAttribute(
      'color',
      new THREE.BufferAttribute(particleColors, 3)
    );
    disposables.push(particleGeo);

    const particleMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });
    disposables.push(particleMat);

    const particleCloud = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particleCloud);

    // 6. Interactive Pointer-Based Parallax Tracking with Lerp
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handlePointerMove = (e: MouseEvent) => {
      // Calculate normalized mouse coords (-1 to 1)
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetX = nx * 0.45;
      targetY = ny * 0.35;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    // 7. Responsive Resize Handler
    const handleResize = () => {
      if (!container || !renderer) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    };

    window.addEventListener('resize', handleResize);

    // 8. Animation Loop
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // If user requested reduced motion, freeze dynamic motion or keep minimal
      const motionFactor = prefersReducedMotion ? 0.05 : 1.0;

      // Smooth pointer parallax lerping
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      rootGroup.rotation.y = mouseX * 0.35 * motionFactor;
      rootGroup.rotation.x = -mouseY * 0.25 * motionFactor;
      rootGroup.position.x = mouseX * 0.4 * motionFactor;
      rootGroup.position.y = mouseY * 0.3 * motionFactor;

      // Orbit the Volumetric Accent Lights gently around the scene
      if (!prefersReducedMotion) {
        cyanLight.position.x = 6 + Math.cos(elapsed * 0.4) * 1.5;
        cyanLight.position.y = 4 + Math.sin(elapsed * 0.5) * 1.2;

        violetLight.position.x = -6 + Math.sin(elapsed * 0.35) * 1.4;
        violetLight.position.y = -3 + Math.cos(elapsed * 0.45) * 1.1;

        mintLight.position.x = 4 + Math.cos(elapsed * 0.6) * 1.0;
        mintLight.position.z = 2 + Math.sin(elapsed * 0.6) * 1.0;
      }

      // Rotate & Float Procedural Cubes
      cubes.forEach((cube) => {
        if (!prefersReducedMotion) {
          cube.mesh.rotation.x += cube.rotSpeed.x;
          cube.mesh.rotation.y += cube.rotSpeed.y;
          cube.mesh.rotation.z += cube.rotSpeed.z;
          cube.mesh.position.y =
            cube.initialY +
            Math.sin(elapsed * cube.floatSpeed + cube.floatOffset) * 0.25;
        }
      });

      // Drift Glass Spheres
      spheres.forEach((sphere) => {
        if (!prefersReducedMotion) {
          sphere.mesh.position.y =
            sphere.initialPos.y +
            Math.sin(elapsed * sphere.driftSpeed + sphere.phase) *
              sphere.driftRadius;
          sphere.mesh.position.x =
            sphere.initialPos.x +
            Math.cos(elapsed * sphere.driftSpeed * 0.7 + sphere.phase) *
              (sphere.driftRadius * 0.8);
        }
      });

      // Planetary Gimbal Ring Rotations
      if (!prefersReducedMotion) {
        ringInner.rotation.z += 0.003;
        ringMid.rotation.z -= 0.004;
        ringOuter.rotation.x += 0.002;
        ringGroup.rotation.y = elapsed * 0.05;
      }

      // Orbit Traveling Photons along rings
      if (!prefersReducedMotion) {
        photons.forEach((photon) => {
          const theta = elapsed * photon.speed + photon.offset;
          if (photon.ringPlane === 'inner') {
            photon.mesh.position.x = Math.cos(theta) * photon.radius;
            photon.mesh.position.y = Math.sin(theta) * photon.radius * 0.8;
            photon.mesh.position.z = Math.sin(theta) * 0.6;
          } else {
            photon.mesh.position.x = Math.sin(theta) * photon.radius * 0.9;
            photon.mesh.position.y = Math.cos(theta) * photon.radius;
            photon.mesh.position.z = Math.cos(theta) * 0.7;
          }
        });
      }

      // Drift Particle Cloud
      if (!prefersReducedMotion) {
        particleCloud.rotation.y = elapsed * 0.015;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 9. Cleanup & Disposal
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      disposables.forEach((item) => item.dispose());

      if (renderer) {
        if (renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      }
    };
  }, [intensity, isLowPower]);

  return (
    <div
      ref={mountRef}
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {/* Fallback for devices without WebGL */}
      {!hasWebGL && (
        <div className="absolute inset-0 bg-[#080D1B] flex items-center justify-center">
          <div className="absolute inset-0 bg-radial from-[#39D9FF]/10 via-[#8B5CF6]/10 to-transparent blur-3xl opacity-60" />
          <div className="w-96 h-96 rounded-full border border-dashed border-[#39D9FF]/30 animate-sync-spin" />
        </div>
      )}
    </div>
  );
};

export default DevSync3DBackground;

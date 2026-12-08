import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function SpotlightBackground({ theme }) {
  const mountRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
    } catch {
      return;
    }

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 16;
      positions[i + 1] = (Math.random() - 0.5) * 12;
      positions[i + 2] = (Math.random() - 0.5) * 8;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      size: 0.045,
      color: theme === 'dark' ? 0x38bdf8 : 0x4f46e5,
      transparent: true,
      opacity: theme === 'dark' ? 0.55 : 0.35,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let animId;
    const animate = () => {
      if (!prefersReduced) {
        points.rotation.y += 0.0005;
        points.rotation.x += 0.0002;
      }
      renderer.render(scene, camera);
      if (!prefersReduced) {
        animId = requestAnimationFrame(animate);
      }
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Three.js Particle Field */}
      <div ref={mountRef} className="absolute inset-0 opacity-80" />

      {/* Subtle Ambient Orbs */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-cyan-500/10 dark:bg-cyan-500/15 blur-[120px]" />
      <div className="absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-purple-500/10 dark:bg-purple-600/15 blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-indigo-500/10 dark:bg-indigo-600/15 blur-[120px]" />

      {/* Mouse-Following Spotlight */}
      <div
        className="fixed inset-0 transition-opacity duration-300 hidden md:block"
        style={{
          background:
            theme === 'dark'
              ? `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.09), transparent 70%)`
              : `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99, 102, 241, 0.08), transparent 70%)`,
        }}
      />
    </div>
  );
}

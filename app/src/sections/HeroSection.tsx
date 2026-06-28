import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

function getParticleCount() {
  return window.innerWidth < 768 ? 1200 : 2000;
}

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const count = getParticleCount();
    const heartCount = Math.floor(count * 0.4);
    const floatCount = count - heartCount;

    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const heartPositions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const velocities = new Float32Array(floatCount * 3);

    // Luxury palette: champagne, gold, ivory, dusty mauve
    const palette = [
      [0.91, 0.84, 0.64],  // champagne
      [0.79, 0.66, 0.43],  // gold
      [0.96, 0.93, 0.85],  // ivory
      [0.61, 0.42, 0.48],  // mauve
      [0.72, 0.56, 0.38],  // gold-deep
    ];

    for (let i = 0; i < heartCount; i++) {
      const t = (i / heartCount) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      const scale = 0.08;
      heartPositions[i * 3] = hx * scale + (Math.random() - 0.5) * 0.3;
      heartPositions[i * 3 + 1] = hy * scale + (Math.random() - 0.5) * 0.3;
      heartPositions[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
      positions[i * 3] = heartPositions[i * 3];
      positions[i * 3 + 1] = heartPositions[i * 3 + 1];
      positions[i * 3 + 2] = heartPositions[i * 3 + 2];
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c[0]; colors[i * 3 + 1] = c[1]; colors[i * 3 + 2] = c[2];
      seeds[i] = Math.random() * Math.PI * 2;
    }

    for (let i = heartCount; i < count; i++) {
      const fi = i - heartCount;
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      heartPositions[i * 3] = positions[i * 3];
      heartPositions[i * 3 + 1] = positions[i * 3 + 1];
      heartPositions[i * 3 + 2] = positions[i * 3 + 2];
      velocities[fi * 3] = (Math.random() - 0.5) * 0.006;
      velocities[fi * 3 + 1] = (Math.random() - 0.5) * 0.006;
      velocities[fi * 3 + 2] = (Math.random() - 0.5) * 0.003;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c[0]; colors[i * 3 + 1] = c[1]; colors[i * 3 + 2] = c[2];
      seeds[i] = Math.random() * Math.PI * 2;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.07,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(geo, mat);
    scene.add(particles);

    let time = 0;
    let animId: number;
    const posAttr = geo.getAttribute('position') as THREE.BufferAttribute;

    function animate() {
      animId = requestAnimationFrame(animate);
      time += 0.016;
      const heartbeat = 1 + 0.06 * Math.pow(Math.sin(time * 1.3), 8);

      for (let i = 0; i < heartCount; i++) {
        const amp = 0.12;
        const off = Math.sin(time * 0.8 + seeds[i]) * amp;
        posAttr.setXYZ(
          i,
          (heartPositions[i * 3] + off) * heartbeat,
          (heartPositions[i * 3 + 1] + off * 0.7) * heartbeat,
          heartPositions[i * 3 + 2] + off * 0.5
        );
      }

      for (let i = heartCount; i < count; i++) {
        const fi = i - heartCount;
        let px = posAttr.getX(i) + velocities[fi * 3];
        let py = posAttr.getY(i) + velocities[fi * 3 + 1];
        let pz = posAttr.getZ(i) + velocities[fi * 3 + 2];
        if (px > 10) px = -10; if (px < -10) px = 10;
        if (py > 6) py = -6; if (py < -6) py = 6;
        if (pz > 5) pz = -5; if (pz < -5) pz = 5;
        const mx = mouseRef.current.x * 3;
        const my = mouseRef.current.y * 2;
        const dx = mx - px; const dy = my - py;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 2.5 && dist > 0.01) { px += (dx / dist) * 0.015; py += (dy / dist) * 0.015; }
        else if (dist > 0.01) { px -= (dx / dist) * 0.003; py -= (dy / dist) * 0.003; }
        posAttr.setXYZ(i, px * heartbeat, py * heartbeat, pz);
      }

      posAttr.needsUpdate = true;
      particles.rotation.y += 0.001 + mouseRef.current.x * 0.0003;
      particles.rotation.x += mouseRef.current.y * 0.0002;
      renderer.render(scene, camera);
    }

    animate();

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      geo.dispose(); mat.dispose(); renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const children = content.children;
    gsap.fromTo(children[0], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.4, delay: 0.3, ease: 'power3.out' });
    gsap.fromTo(children[1], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.4, delay: 0.6, ease: 'power3.out' });
    gsap.fromTo(children[2], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.4, delay: 0.9, ease: 'power3.out' });
    gsap.fromTo(children[3], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.4, delay: 1.2, ease: 'power3.out' });
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'var(--ink)' }}
    >
      {/* Radial ambient glow */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,169,110,0.07) 0%, transparent 70%)',
      }} />

      <canvas
        ref={canvasRef}
        style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
      />

      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center justify-center text-center px-8"
        style={{ direction: 'ltr' }}
      >
        {/* Eyebrow */}
        <div
          className="font-body text-[clamp(0.7rem,2vw,0.9rem)] tracking-[0.4em] mb-6 uppercase opacity-0"
          style={{ color: 'var(--gold)', letterSpacing: '0.4em' }}
        >
          To my heart · my world · my everything
        </div>

        {/* Main title */}
        <h1
          className="font-display font-black leading-[0.88] opacity-0"
          style={{
            fontSize: 'clamp(4.5rem, 16vw, 11rem)',
            color: 'var(--champagne)',
            textShadow: '0 0 80px rgba(201,169,110,0.2)',
            letterSpacing: '-0.02em',
          }}
        >
          يا <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>كوكي</em>
        </h1>

        {/* Subtitle */}
        <p
          className="font-display mt-8 max-w-[560px] leading-[1.9] opacity-0"
          style={{ fontSize: 'clamp(1rem, 2.5vw, 1.4rem)', color: 'var(--text-mid)' }}
        >
          نعمة ربنا عليّ، وأحلى حاجة في حياتي كلها
        </p>

        {/* Date rule */}
        <div
          className="mt-10 flex items-center gap-5 opacity-0"
          style={{ direction: 'ltr' }}
        >
          <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, var(--gold))' }} />
          <span className="font-body text-[0.75rem] tracking-[0.35em] uppercase" style={{ color: 'var(--gold)' }}>
            18 · 01 · 2026 — 6:08 PM
          </span>
          <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, var(--gold))' }} />
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 z-10 flex flex-col items-center gap-2"
        style={{ transform: 'translateX(-50%)', direction: 'rtl' }}
      >
        <span className="font-body text-[0.7rem] tracking-[0.2em] uppercase" style={{ color: 'var(--text-soft)' }}>
          اسكروللي لفوق
        </span>
        <span style={{ fontSize: '1.1rem', color: 'var(--gold)', animation: 'bounce-chevron 2s infinite' }}>↓</span>
      </div>
    </section>
  );
}

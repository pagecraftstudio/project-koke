import { useEffect, useRef } from 'react';

export default function FallingPetals() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Tiny gold diamonds instead of pink petals
    const symbols = ['◆', '◇', '·'];
    const petals: HTMLSpanElement[] = [];

    for (let i = 0; i < 18; i++) {
      const el = document.createElement('span');
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      el.style.cssText = `
        position: fixed;
        top: -30px;
        left: ${Math.random() * 100}vw;
        font-size: ${0.4 + Math.random() * 0.5}rem;
        color: rgba(201,169,110,${0.15 + Math.random() * 0.25});
        animation: fall ${8 + Math.random() * 10}s linear ${Math.random() * 12}s infinite;
        pointer-events: none;
        z-index: 1;
        user-select: none;
      `;
      container.appendChild(el);
      petals.push(el);
    }

    return () => petals.forEach(p => p.remove());
  }, []);

  return <div ref={containerRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1 }} />;
}

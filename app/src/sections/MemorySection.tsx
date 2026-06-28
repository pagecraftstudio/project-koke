import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function MemorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bigDateRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const text1aRef = useRef<SVGTSpanElement>(null);
  const text1bRef = useRef<SVGTSpanElement>(null);
  const text2aRef = useRef<SVGTSpanElement>(null);
  const text2bRef = useRef<SVGTSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(bigDateRef.current, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 80%' },
      });
      gsap.fromTo(timeRef.current, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 1, delay: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 80%' },
      });
      gsap.fromTo(descRef.current, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 1, delay: 0.4, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 80%' },
      });

      const morphTl = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top center', end: 'bottom center', scrub: true },
      });
      if (text1aRef.current && text1bRef.current) {
        morphTl.fromTo(text1aRef.current, { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.95, duration: 0.5 }, 0);
        morphTl.fromTo(text1bRef.current, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.5 }, 0.25);
      }
      if (text2aRef.current && text2bRef.current) {
        morphTl.fromTo(text2aRef.current, { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.95, duration: 0.5 }, 0.15);
        morphTl.fromTo(text2bRef.current, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.5 }, 0.4);
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="memory"
      ref={sectionRef}
      className="relative flex items-center justify-center min-h-[80vh] py-24 px-8"
      style={{
        background: 'radial-gradient(ellipse at center, rgba(201,169,110,0.05) 0%, transparent 70%)',
        borderTop: '1px solid rgba(201,169,110,0.08)',
      }}
    >
      <div className="max-w-[900px] text-center relative z-10">
        <div
          ref={bigDateRef}
          className="font-display font-black leading-none opacity-0"
          style={{ fontSize: 'clamp(3.5rem, 10vw, 7rem)', color: 'var(--champagne)' }}
        >
          ١٨ يناير
        </div>

        <div
          ref={timeRef}
          className="font-script mt-2 opacity-0"
          style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', color: 'var(--gold)', direction: 'ltr' }}
        >
          ٢٠٢٦ — الساعة ٦:٠٨ مساءً
        </div>

        <svg viewBox="0 0 800 200" className="w-full h-auto my-8" style={{ overflow: 'visible' }}>
          <defs>
            <style>{`
              .morph-text {
                font-family: 'Playfair Display', serif;
                font-weight: 700;
                font-size: 5rem;
              }
              @media (max-width: 768px) { .morph-text { font-size: 8vw; } }
            `}</style>
          </defs>
          <text x="400" y="70" textAnchor="middle" className="morph-text" style={{ fill: 'var(--gold)' }}>
            <tspan ref={text1aRef} opacity="1">يومنا</tspan>
            <tspan ref={text1bRef} opacity="0">الأبد</tspan>
          </text>
          <text x="400" y="160" textAnchor="middle" className="morph-text" style={{ fill: 'var(--champagne)' }}>
            <tspan ref={text2aRef} opacity="1">بدأ</tspan>
            <tspan ref={text2bRef} opacity="0">حبنا</tspan>
          </text>
        </svg>

        {/* Gold ornament */}
        <div className="text-center my-8" style={{ color: 'var(--gold)', letterSpacing: '1.2rem', opacity: 0.4, fontSize: '0.9rem' }}>
          ◆ ◇ ◆
        </div>

        <div
          ref={descRef}
          className="font-display leading-[2] text-center opacity-0"
          style={{ fontSize: 'clamp(1rem, 2.5vw, 1.3rem)', color: 'var(--text-mid)' }}
        >
          <p>ده اليوم اللي بدأت فيه أقول كلام من قلبي لأهم حد في حياتي.</p>
          <p>اليوم اللي اعترفت فيه إنك أنتِ كل حاجة بالنسبالي.</p>
          <p className="mt-2" style={{ color: 'var(--champagne)', fontWeight: 700 }}>يا ملك، ده يومنا.</p>
        </div>
      </div>
    </section>
  );
}

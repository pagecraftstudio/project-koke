import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PromiseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 75%' },
      });
      gsap.fromTo(badgeRef.current, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 1, delay: 0.5, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 75%' },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="promise"
      ref={sectionRef}
      className="relative py-32 px-8 text-center"
      style={{ borderTop: '1px solid rgba(201,169,110,0.08)' }}
    >
      <div className="max-w-[800px] mx-auto">
        {/* Section eyebrow */}
        <div className="font-body mb-6" style={{ fontSize: '0.7rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--gold)', opacity: 0.7 }}>
          الوعد
        </div>

        <p
          ref={textRef}
          className="font-display font-bold leading-[1.5] opacity-0"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: 'var(--champagne)' }}
        >
          وعد مني يا{' '}
          <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>ملك</em> —
          <br />
          هكون دايماً جنبك، وهحاول كل يوم أكون الشخص اللي أنتِ تستاهليه.
        </p>

        {/* Gold divider */}
        <div style={{ width: '60px', height: '1px', background: 'var(--gold)', margin: '2.5rem auto', opacity: 0.4 }} />

        <div
          ref={badgeRef}
          className="inline-block font-body uppercase text-[0.85rem] tracking-[0.25em] px-10 py-4 opacity-0"
          style={{
            border: '1px solid rgba(201,169,110,0.5)',
            color: 'var(--champagne)',
            letterSpacing: '0.25em',
            background: 'rgba(201,169,110,0.08)',
            animation: 'pulse-glow 3s infinite ease-in-out',
          }}
        >
          بإذن الله — سوا للأبد
        </div>
      </div>
    </section>
  );
}

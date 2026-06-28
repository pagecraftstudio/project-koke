import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LABELS = [
  ['يوم', 'أيام'],
  ['ساعة', 'ساعات'],
  ['دقيقة', 'دقائق'],
  ['ثانية', 'ثواني'],
];

function calculateTime() {
  const start = new Date('2026-01-18T18:08:00');
  const now = new Date();
  const diff = Math.max(0, now.getTime() - start.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export default function CounterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);
  const [values, setValues] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const displayRefs = [
    useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null),
  ];

  useEffect(() => {
    const update = () => setValues(calculateTime());
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 80%',
        onEnter: () => {
          if (hasAnimated.current) return;
          hasAnimated.current = true;
          const cards = grid.querySelectorAll('.counter-card');
          const nums = grid.querySelectorAll('.counter-num');
          gsap.fromTo(cards, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' });
          const finalValues = calculateTime();
          const targets = [finalValues.days, finalValues.hours, finalValues.minutes, finalValues.seconds];
          nums.forEach((num, i) => {
            const obj = { val: 0 };
            gsap.to(obj, { val: targets[i], duration: 2.5, ease: 'power2.out', onUpdate: () => {
              (num as HTMLElement).textContent = String(Math.floor(obj.val));
            }});
          });
        },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  const nums = [values.days, values.hours, values.minutes, values.seconds];

  return (
    <section
      id="counter"
      ref={sectionRef}
      className="relative py-24 px-8 text-center"
      style={{
        background: 'radial-gradient(ellipse at center, rgba(201,169,110,0.04) 0%, transparent 70%)',
        borderTop: '1px solid rgba(201,169,110,0.08)',
      }}
    >
      <h2 className="font-display font-bold" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--champagne)' }}>
        منذ يومنا <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>الأول</em>
      </h2>
      <p className="font-script mt-2 mb-12" style={{ color: 'var(--mauve-light)', fontSize: '1.4rem' }}>
        وكل يوم بيعدي بزادة
      </p>

      <div ref={gridRef} className="flex justify-center gap-4 md:gap-8 flex-wrap">
        {LABELS.map(([single, plural], i) => (
          <div
            key={i}
            className="counter-card flex flex-col items-center gap-3 opacity-0"
            style={{
              background: 'rgba(26,13,20,0.7)',
              border: '1px solid rgba(201,169,110,0.2)',
              borderRadius: '2px',
              padding: '1.75rem 2.5rem',
              minWidth: '110px',
              position: 'relative',
              boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
            }}
          >
            {/* Corner marks */}
            <span style={{ position: 'absolute', top: 6, left: 6, width: 8, height: 8, borderTop: '1px solid rgba(201,169,110,0.5)', borderLeft: '1px solid rgba(201,169,110,0.5)' }} />
            <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, borderTop: '1px solid rgba(201,169,110,0.5)', borderRight: '1px solid rgba(201,169,110,0.5)' }} />
            <span style={{ position: 'absolute', bottom: 6, left: 6, width: 8, height: 8, borderBottom: '1px solid rgba(201,169,110,0.5)', borderLeft: '1px solid rgba(201,169,110,0.5)' }} />
            <span style={{ position: 'absolute', bottom: 6, right: 6, width: 8, height: 8, borderBottom: '1px solid rgba(201,169,110,0.5)', borderRight: '1px solid rgba(201,169,110,0.5)' }} />

            <div ref={displayRefs[i]} className="counter-num font-display font-black leading-none"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: 'var(--champagne)' }}>
              {nums[i]}
            </div>
            <div className="font-body" style={{ fontSize: '0.75rem', color: 'var(--gold)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              {nums[i] === 1 ? single : plural}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

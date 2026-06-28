import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function LetterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;
    const cvs = canvas;
    const c = ctx;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      cvs.width = rect.width;
      cvs.height = rect.height;
    };
    resize();
    window.addEventListener('resize', resize);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const rect = section.getBoundingClientRect();
      const grad = c.createLinearGradient(0, 0, 0, rect.height);
      grad.addColorStop(0, 'rgba(201,169,110,0.04)');
      grad.addColorStop(1, 'transparent');
      c.fillStyle = grad;
      c.fillRect(0, 0, rect.width, rect.height);
      return;
    }

    function drawRibbon(t: number, w: number, h: number) {
      c.fillStyle = 'rgba(7,4,10,0.06)';
      c.fillRect(0, 0, w, h);

      const cp = [
        { x: w * (0.2 + 0.1 * Math.sin(t * 0.7)), y: h * (0.3 + 0.15 * Math.sin(t * 0.5 + 1.3)) },
        { x: w * (0.4 + 0.08 * Math.sin(t * 0.5 + 2.1)), y: h * (0.2 + 0.12 * Math.sin(t * 0.6 + 0.7)) },
        { x: w * (0.6 + 0.08 * Math.sin(t * 0.6 + 3.4)), y: h * (0.7 + 0.1 * Math.sin(t * 0.4 + 1.9)) },
        { x: w * (0.8 + 0.1 * Math.sin(t * 0.8 + 0.3)), y: h * (0.5 + 0.15 * Math.sin(t * 0.7 + 2.8)) },
      ];

      c.beginPath();
      c.moveTo(cp[0].x, cp[0].y);
      c.bezierCurveTo(cp[1].x, cp[1].y, cp[2].x, cp[2].y, cp[3].x, cp[3].y);
      const ribbonGrad = c.createLinearGradient(cp[0].x, cp[0].y, cp[3].x, cp[3].y);
      ribbonGrad.addColorStop(0, 'hsla(40,55%,65%,0.12)');
      ribbonGrad.addColorStop(0.5, 'hsla(35,60%,70%,0.18)');
      ribbonGrad.addColorStop(1, 'hsla(40,55%,65%,0.12)');
      c.strokeStyle = ribbonGrad;
      c.lineWidth = 2;
      c.stroke();

      const orbCount = 5;
      for (let i = 0; i < orbCount; i++) {
        const u = i / (orbCount - 1);
        const oneMinusU = 1 - u;
        const x = oneMinusU ** 3 * cp[0].x + 3 * oneMinusU ** 2 * u * cp[1].x + 3 * oneMinusU * u ** 2 * cp[2].x + u ** 3 * cp[3].x;
        const y = oneMinusU ** 3 * cp[0].y + 3 * oneMinusU ** 2 * u * cp[1].y + 3 * oneMinusU * u ** 2 * cp[2].y + u ** 3 * cp[3].y;
        const radius = 70 + Math.sin(t * 2 + i) * 20;
        const alpha = 0.07 + Math.sin(t * 1.5 + i * 0.8) * 0.04;
        const grad = c.createRadialGradient(x, y, 0, x, y, radius);
        grad.addColorStop(0, `hsla(40,60%,65%,${alpha})`);
        grad.addColorStop(1, 'transparent');
        c.beginPath();
        c.arc(x, y, radius, 0, Math.PI * 2);
        c.fillStyle = grad;
        c.fill();
      }
    }

    function animate() {
      animId = requestAnimationFrame(animate);
      time += 0.016;
      drawRibbon(time, cvs.width, cvs.height);
    }
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section || !card) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(card, { opacity: 0, y: 60 }, {
        opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 70%' },
      });
      const lines = card.querySelectorAll('.letter-line');
      gsap.fromTo(lines, { opacity: 0, y: 8 }, {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.05, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 60%' },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="letter"
      ref={sectionRef}
      className="relative py-32 px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(201,169,110,0.04) 0%, rgba(30,16,24,0.6) 50%, rgba(201,169,110,0.04) 100%)',
        borderTop: '1px solid rgba(201,169,110,0.08)',
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" style={{ width: '100%', height: '100%' }} />

      <div className="relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--champagne)' }}>
            رسالتي <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>ليكِ</em>
          </h2>
          <p className="font-script mt-2" style={{ color: 'var(--mauve-light)', fontSize: '1.4rem' }}>
            من معاذ، بكل قلبه
          </p>
        </div>

        <div
          ref={cardRef}
          className="relative mx-auto opacity-0"
          style={{
            maxWidth: '720px',
            background: 'rgba(26,13,20,0.85)',
            backdropFilter: 'blur(16px)',
            borderRadius: '4px',
            padding: 'clamp(2rem, 5vw, 4rem)',
            border: '1px solid rgba(201,169,110,0.2)',
            boxShadow: '0 40px 100px rgba(0,0,0,0.5), inset 0 1px 0 rgba(201,169,110,0.15)',
          }}
        >
          {/* Gold corner ornament */}
          <div
            className="absolute font-display leading-none select-none pointer-events-none"
            style={{ top: '-1rem', right: '2rem', fontSize: '7rem', color: 'var(--gold)', opacity: 0.08 }}
          >
            ❝
          </div>

          {/* Top gold rule */}
          <div style={{ width: '100%', height: '1px', background: 'linear-gradient(to right, transparent, rgba(201,169,110,0.4), transparent)', marginBottom: '1.5rem' }} />

          <div className="font-script mb-6" style={{ color: 'var(--gold)', fontSize: '1.2rem', direction: 'ltr' }}>
            — إلى يا حياتي ملك
          </div>

          <div className="font-display leading-[2.2]" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', color: 'var(--text-mid)' }}>
            <p className="letter-line">أنا بحبك أوي يا حياتي وبموت فيكِ.</p>
            <p className="letter-line">ما أقدرش أشوفك زعلانة ولا تعبانة ولا مكسور بخاطرك أبداً.</p>
            <p className="letter-line">&nbsp;</p>
            <p className="letter-line">حقك عليّا على كل كلمة قلتهالك، وحقك عليّا على كل حاجة زعلتك مني.</p>
            <p className="letter-line">&nbsp;</p>
            <p className="letter-line">أنتِ أحلى حاجة في حياتي، ونعمة ربنا عليّا.</p>
            <p className="letter-line">والله ما بقصد أزعلك ولا أعمل حاجة توجعك.</p>
            <p className="letter-line">&nbsp;</p>
            <p className="letter-line">أنتِ أحلى نعمة في حياتي كلها.</p>
            <p className="letter-line">وأحن حد عليّا، وأجمل شخص دخل وهيدخل حياتي.</p>
            <p className="letter-line">&nbsp;</p>
            <p className="letter-line">أنتِ عمري وسندي وضهري وقلبي وحياتي كلها.</p>
            <p className="letter-line">&nbsp;</p>
            <p className="letter-line">ربنا يخليكِ ويحفظك ليّا، ونفضل سوا طول العمر،</p>
            <p className="letter-line">ويكتبلنا الخير والسعادة دايماً يا رب.</p>
            <p className="letter-line">&nbsp;</p>
            <p className="letter-line">ما تزعليش مني، والله أنا آسف بجد.</p>
            <p className="letter-line">عارف إني زعلتك وآذيتك كتير،</p>
            <p className="letter-line">بس أقسم بالله بيبقي غصب عني.</p>
            <p className="letter-line">&nbsp;</p>
            <p className="letter-line font-bold" style={{ color: 'var(--champagne)' }}>
              وهنتجوز. ده وعد مني. هيتنفذ بإذن الله.
            </p>
          </div>

          {/* Bottom gold rule */}
          <div style={{ width: '100%', height: '1px', background: 'linear-gradient(to right, transparent, rgba(201,169,110,0.4), transparent)', margin: '2rem 0 1.5rem' }} />

          <div style={{ direction: 'ltr' }}>
            <div className="font-script" style={{ fontSize: '2.2rem', color: 'var(--gold)' }}>معاذ</div>
            <div className="font-body mt-1" style={{ color: 'var(--text-soft)', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              بحبك أووووويييي
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

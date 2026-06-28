import { useRef, useEffect, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PHOTOS } from '../photos';

gsap.registerPlugin(ScrollTrigger);

const CAPTIONS = [
  '💕', 'يا حياتي', '🌸', 'كوكي', '✨', 'أحلى حاجة', '💕', 'يا عمري',
  '🌹', 'بحبك', '✨', 'يا سندي', '💕', '🌸', 'يا قلبي',
];

const PHOTO_POSITIONS = [
  { x: '-50%', y: '-40%', z: -200, ry: 25, rx: -10 },
  { x: '-25%', y: '-30%', z: -100, ry: 15, rx: -5 },
  { x: '0%', y: '-35%', z: 0, ry: 0, rx: 0 },
  { x: '25%', y: '-30%', z: -100, ry: -15, rx: -5 },
  { x: '50%', y: '-40%', z: -200, ry: -25, rx: -10 },
  { x: '-40%', y: '0%', z: -150, ry: 20, rx: 0 },
  { x: '-15%', y: '5%', z: -50, ry: 10, rx: 5 },
  { x: '15%', y: '5%', z: -50, ry: -10, rx: 5 },
  { x: '40%', y: '0%', z: -150, ry: -20, rx: 0 },
  { x: '-50%', y: '40%', z: -200, ry: 25, rx: 10 },
  { x: '-25%', y: '35%', z: -100, ry: 15, rx: 5 },
  { x: '0%', y: '40%', z: 0, ry: 0, rx: 0 },
  { x: '25%', y: '35%', z: -100, ry: -15, rx: 5 },
  { x: '50%', y: '40%', z: -200, ry: -25, rx: 10 },
  { x: '0%', y: '0%', z: 50, ry: 0, rx: 0 },
];

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = useCallback((i: number) => {
    setLightboxIndex(i);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  }, []);

  const navLightbox = useCallback(
    (dir: number) => {
      setLightboxIndex((prev) => (prev + dir + PHOTOS.length) % PHOTOS.length);
    },
    []
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navLightbox(1);
      if (e.key === 'ArrowRight') navLightbox(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, closeLightbox, navLightbox]);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    if (!section || !container) return;

    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 80%' },
        }
      );

      // Photo cards entrance
      const cards = container.querySelectorAll('.photo-card-3d');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            delay: i * 0.07,
            ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 60%' },
          }
        );
      });

      // Scroll-driven container rotation
      gsap.to(container, {
        rotateY: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Counter-rotate each card to stay readable
      cards.forEach((card) => {
        gsap.to(card, {
          rotateY: -15,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center flex-col gap-4"
          style={{
            background: 'rgba(20,5,10,0.95)',
            backdropFilter: 'blur(10px)',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white text-3xl bg-transparent border-none cursor-pointer"
          >
            ✕
          </button>
          <img
            src={PHOTOS[lightboxIndex]}
            alt={`صورة ${lightboxIndex + 1}`}
            className="max-w-[90vw] max-h-[80vh] rounded-xl object-contain"
            style={{ animation: 'zoomIn 0.3s ease' }}
          />
          <div className="flex gap-8">
            <button
              onClick={() => navLightbox(1)}
              className="px-6 py-2.5 rounded-full text-white font-display cursor-pointer transition-colors hover:bg-[rgba(244,168,187,0.4)]"
              style={{
                background: 'rgba(255,255,255,0.15)',
                border: '1px solid rgba(255,255,255,0.3)',
              }}
            >
              ← السابقة
            </button>
            <button
              onClick={() => navLightbox(-1)}
              className="px-6 py-2.5 rounded-full text-white font-display cursor-pointer transition-colors hover:bg-[rgba(244,168,187,0.4)]"
              style={{
                background: 'rgba(255,255,255,0.15)',
                border: '1px solid rgba(255,255,255,0.3)',
              }}
            >
              التالية →
            </button>
          </div>
        </div>
      )}

      <section
        id="gallery"
        ref={sectionRef}
        className="relative py-32 px-8"
      >
        <div ref={titleRef} className="text-center mb-16 opacity-0">
          <h2
            className="font-display font-bold"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              color: 'var(--champagne)',
            }}
          >
            لحظاتنا <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>الحلوة</em>
          </h2>
          <p
            className="font-script mt-2"
            style={{ color: 'var(--mauve-light)', fontSize: '1.3rem' }}
          >
            كل صورة فيها حكاية 🌸
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative w-full min-h-[70vh] mx-auto"
          style={{
            perspective: '1200px',
            transformStyle: 'preserve-3d',
            maxWidth: '1200px',
          }}
        >
          {PHOTOS.map((src: string, i: number) => {
            const pos = PHOTO_POSITIONS[i];
            return (
              <div
                key={i}
                className="photo-card-3d absolute cursor-pointer"
                style={{
                  top: '50%',
                  left: '50%',
                  width: '280px',
                  transform: `translate(-50%, -50%) translate3d(${pos.x}, ${pos.y}, ${pos.z}px) rotateY(${pos.ry}deg) rotateX(${pos.rx}deg)`,
                  borderRadius: '2px',
                  overflow: 'hidden',
                  boxShadow: '0 25px 60px rgba(201,169,110,0.15)',
                  transition: 'transform 0.5s cubic-bezier(0.23,1,0.32,1), box-shadow 0.5s ease',
                  opacity: 0,
                }}
                onClick={() => openLightbox(i)}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = el.style.transform.replace(
                    `translate3d(${pos.x}, ${pos.y}, ${pos.z}px)`,
                    `translate3d(${pos.x}, ${pos.y}, ${pos.z + 80}px)`
                  );
                  el.style.boxShadow = '0 35px 80px rgba(201,169,110,0.3)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = `translate(-50%, -50%) translate3d(${pos.x}, ${pos.y}, ${pos.z}px) rotateY(${pos.ry}deg) rotateX(${pos.rx}deg)`;
                  el.style.boxShadow = '0 25px 60px rgba(201,169,110,0.15)';
                }}
              >
                <img
                  src={src}
                  alt={`ذكرى ${i + 1}`}
                  className="w-full h-auto block transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 flex items-end p-5 opacity-0 transition-opacity duration-400 hover:opacity-100"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(12,7,16,0.7) 0%, transparent 50%)',
                  }}
                >
                  <span className="font-script text-white text-xl">
                    {CAPTIONS[i]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from './sections/HeroSection';
import MemorySection from './sections/MemorySection';
import GallerySection from './sections/GallerySection';
import LetterSection from './sections/LetterSection';
import CounterSection from './sections/CounterSection';
import PromiseSection from './sections/PromiseSection';
import Footer from './sections/Footer';
import FallingPetals from './sections/FallingPetals';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    return () => { lenis.destroy(); };
  }, []);

  return (
    <div className="relative" style={{ background: 'var(--ink)' }}>
      <FallingPetals />
      <HeroSection />
      <div className="relative z-10" style={{ background: 'var(--ink)' }}>
        <MemorySection />
        <GallerySection />
        <LetterSection />
        <CounterSection />
        <PromiseSection />
        <Footer />
      </div>
    </div>
  );
}

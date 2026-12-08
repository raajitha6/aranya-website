import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Header from './components/Header';
import Footer from './components/Footer';
import HeroSection from './sections/HeroSection';
import PhilosophySection from './sections/PhilosophySection';
import FarmToHomeSection from './sections/FarmToHomeSection';
import ProductShowcaseSection from './sections/ProductShowcaseSection';
import QualitySourcingSection from './sections/QualitySourcingSection';
import BrandStorySection from './sections/BrandStorySection';
import ContactOrderingSection from './sections/ContactOrderingSection';
import { NAV_LINKS } from './data/brand';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function App() {
  const lenisRef = useRef(null);
  const [activeSection, setActiveSection] = useState('#hero');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return undefined;
    }

    // Smooth wheel scrolling on desktop while keeping native touch comfortable on mobile
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track the currently visible section for navigation highlighting
  useEffect(() => {
    const sectionIds = ['#hero', ...NAV_LINKS.map((link) => link.href)];

    const ctx = gsap.context(() => {
      sectionIds.forEach((id) => {
        const el = document.querySelector(id);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => ctx.revert();
  }, []);

  const handleNavigate = (href) => {
    const target = document.querySelector(href);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'auto' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fffdf9] text-violet-ink">
      <Header onNavigate={handleNavigate} activeSection={activeSection} />

      <main className="flex-1">
        <HeroSection onNavigate={handleNavigate} />
        <PhilosophySection />
        <FarmToHomeSection />
        <ProductShowcaseSection />
        <QualitySourcingSection />
        <BrandStorySection />
        <ContactOrderingSection />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

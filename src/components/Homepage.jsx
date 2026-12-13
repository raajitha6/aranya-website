import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ParallaxIntroSequence } from '@/components/ui/parallax-scrolling';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { scrollToSection } from '../utils/scrollNavigation';
import DeliverySection from './DeliverySection';
import FamilySection from './FamilySection';
import FinalCTA from './FinalCTA';
import ProductCollection from './ProductCollection';
import SiteNavigation from './SiteNavigation';
import StoryProgress from './StoryProgress';

export default function Homepage() {
  const rootRef = useRef(null);
  const [introCompleted, setIntroCompleted] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState('hero');

  useSmoothScroll(true);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (!introCompleted) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    const onHashChange = () => {
      if (introCompleted && window.location.hash && window.location.hash !== '#') {
        scrollToSection(window.location.hash, { immediate: true, focus: false });
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [introCompleted]);

  useEffect(() => {
    if (!introCompleted) return;
    const sectionIds = ['hero', 'products', 'delivery', 'story', 'final-cta'];
    const els = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveSectionId(visible.target.id);
        }
      },
      { threshold: [0.25, 0.5], rootMargin: '-15% 0px -35% 0px' }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [introCompleted]);

  const handleIntroComplete = () => {
    setIntroCompleted(true);
    setActiveSectionId('products');
  };

  if (!introCompleted) {
    return (
      <div ref={rootRef} className="aranya-shell relative min-h-screen bg-[#0b100c]">
        <a className="aranya-skip-link" href="#main-content">
          Skip to main content
        </a>
        <main id="main-content" tabIndex={-1}>
          <ParallaxIntroSequence
            introCompleted={false}
            onIntroComplete={handleIntroComplete}
            onChapterChange={setActiveSectionId}
          />
        </main>
      </div>
    );
  }

  return (
    <div ref={rootRef} className="aranya-shell relative min-h-screen bg-[#120d16]">
      <a className="aranya-skip-link" href="#main-content">
        Skip to main content
      </a>

      <SiteNavigation activeSectionId={activeSectionId} />
      <StoryProgress activeSectionId={activeSectionId} />

      <main id="main-content" tabIndex={-1}>
        <ParallaxIntroSequence
          introCompleted
          onIntroComplete={handleIntroComplete}
          onChapterChange={setActiveSectionId}
        />
        <ProductCollection />
        <DeliverySection />
        <FamilySection />
      </main>

      <FinalCTA />
    </div>
  );
}

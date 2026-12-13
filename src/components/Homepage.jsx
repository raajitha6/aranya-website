import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroScrub } from '@/components/ui/hero-scrub';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { StoryPlaybackProvider } from '../hooks/useStoryPlayback';
import { compensateIntroCollapse } from '../utils/scrollNavigation';
import CinematicStorySlides from './CinematicStorySlides';
import DeliverySection from './DeliverySection';
import FamilySection from './FamilySection';
import FinalCTA from './FinalCTA';
import HeroSection from './HeroSection';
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

    return () => {
      window.clearTimeout(timer);
    };
  }, [introCompleted]);

  const handleIntroComplete = useCallback(() => {
    setIntroCompleted(true);
    setActiveSectionId('hero');
    requestAnimationFrame(() => {
      compensateIntroCollapse(window.scrollY);
    });
  }, []);

  if (!introCompleted) {
    return (
      <div ref={rootRef} className="aranya-shell relative min-h-screen bg-[#0b100c]">
        <a className="aranya-skip-link" href="#main-content">
          Skip to main content
        </a>
        <main id="main-content" tabIndex={-1}>
          <HeroScrub onComplete={handleIntroComplete} />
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

      <StoryPlaybackProvider rootRef={rootRef} onChapterChange={setActiveSectionId}>
        <main id="main-content" tabIndex={-1}>
          {/* Permanent Drone Hero */}
          <HeroSection />

          {/* Four Cinematic Rounded-Frame Story Slides */}
          <CinematicStorySlides onChapterChange={setActiveSectionId} />

          {/* Interactive 3D Milk Product Showcase */}
          <ProductCollection />

          {/* Hyderabad Delivery */}
          <DeliverySection />

          {/* Everyday Aranya */}
          <FamilySection />
        </main>
      </StoryPlaybackProvider>

      {/* Final Brand Experience & Footer */}
      <FinalCTA />
    </div>
  );
}

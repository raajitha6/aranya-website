import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroScrub } from '@/components/ui/hero-scrub';
import { VIDEO_MANIFEST } from '../data/videoManifest';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { StoryPlaybackProvider } from '../hooks/useStoryPlayback';
import { compensateIntroCollapse } from '../utils/scrollNavigation';
import DeliverySection from './DeliverySection';
import FactoryTourSection from './FactoryTourSection';
import FamilySection from './FamilySection';
import FinalCTA from './FinalCTA';
import HeroSection from './HeroSection';
import ProductCollection from './ProductCollection';
import SiteNavigation from './SiteNavigation';
import StoryProgress from './StoryProgress';
import VideoStorySection from './VideoStorySection';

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
          <div className="film-reel">
            {/* Scene 01 — Permanent Drone Hero */}
            <HeroSection />

            {/* Scene 02 — The Source */}
            <VideoStorySection
              id="farm"
              eyebrow="THE SOURCE"
              headline="Goodness Begins at the Source."
              supportingCopy="Every journey begins with the people and care behind the milk."
              asset={VIDEO_MANIFEST.farmerMilking}
              motionStyle="reveal"
            />

            {/* Scene 03 — The Journey */}
            <VideoStorySection
              id="transport"
              eyebrow="THE JOURNEY"
              headline="Collected with Care. Moved with Purpose."
              supportingCopy="Follow the journey as milk moves from its source towards the next stage."
              asset={VIDEO_MANIFEST.farmTransport}
              motionStyle="tracking"
            />

            {/* Scene 04 — The Arrival */}
            <VideoStorySection
              id="receiving"
              eyebrow="THE ARRIVAL"
              headline="Every Journey Has a Destination."
              supportingCopy="At our facility, the next stage of the journey begins."
              asset={VIDEO_MANIFEST.vehicleUnloading}
              motionStyle="arrival"
            />
          </div>

          {/* Scene 05 — The Process: Inside the Facility */}
          <FactoryTourSection />

          {/* Scene 06 — Interactive 3D Milk Product Showcase */}
          <ProductCollection />

          {/* Scene 07 — Hyderabad Delivery */}
          <DeliverySection />

          {/* Scene 08 — Everyday Aranya */}
          <FamilySection />
        </main>
      </StoryPlaybackProvider>

      {/* Scene 09 — Final Brand Experience & Footer */}
      <FinalCTA />
    </div>
  );
}

import { useMemo } from 'react';
import TiltStackScroll, { type TiltStackCard } from '@/components/ui/tilt-stack-scroll';
import { VIDEO_MANIFEST } from '@/data/videoManifest';
import { scrollToSection } from '@/utils/scrollNavigation';

export interface CinematicStorySlidesProps {
  onChapterChange?: (id: string) => void;
}

export default function CinematicStorySlides({ onChapterChange }: CinematicStorySlidesProps) {
  const cards = useMemo<TiltStackCard[]>(
    () => [
      {
        id: 'farm',
        kicker: '01 · THE SOURCE',
        title: 'Goodness Begins at the Source.',
        description:
          'Rooted in care, guided by nature, and shaped by the people behind every drop.',
        videoSrc: VIDEO_MANIFEST.farmerMilking.src,
        poster: VIDEO_MANIFEST.farmerMilking.poster,
        objectPosition: VIDEO_MANIFEST.farmerMilking.objectPosition,
        alt: VIDEO_MANIFEST.farmerMilking.alt,
        tags: ['Farm Origin', 'Careful Handling'],
        accent: '#ff8c4a',
      },
      {
        id: 'transport',
        kicker: '02 · COLLECTION',
        title: 'Collected with Care.',
        description: 'Every journey begins with careful collection and thoughtful handling.',
        videoSrc: VIDEO_MANIFEST.farmTransport.src,
        poster: VIDEO_MANIFEST.farmTransport.poster,
        objectPosition: VIDEO_MANIFEST.farmTransport.objectPosition,
        alt: VIDEO_MANIFEST.farmTransport.alt,
        tags: ['Farm-to-Facility', 'Dedicated Transport'],
        accent: '#c5ecff',
      },
      {
        id: 'receiving',
        kicker: '03 · ARRIVAL',
        title: 'Every Journey Has a Destination.',
        description:
          'From the source to our facility, every step brings goodness closer to home.',
        videoSrc: VIDEO_MANIFEST.vehicleUnloading.src,
        poster: VIDEO_MANIFEST.vehicleUnloading.poster,
        objectPosition: VIDEO_MANIFEST.vehicleUnloading.objectPosition,
        alt: VIDEO_MANIFEST.vehicleUnloading.alt,
        tags: ['Facility Arrival', 'Clean Reception'],
        accent: '#fff1d6',
      },
      {
        id: 'process',
        kicker: '04 · PROCESSING',
        title: 'Care Through Every Step.',
        description: 'Thoughtful processes and careful handling at every stage.',
        videoSrc: VIDEO_MANIFEST.factoryProcessing.src,
        poster: VIDEO_MANIFEST.factoryProcessing.poster,
        objectPosition: VIDEO_MANIFEST.factoryProcessing.objectPosition,
        alt: VIDEO_MANIFEST.factoryProcessing.alt,
        tags: ['Enclosed Processing', 'Freshly Packed'],
        cta: 'Explore Products',
        onCtaClick: () => scrollToSection('#products'),
        accent: '#ff5700',
      },
    ],
    []
  );

  return (
    <TiltStackScroll
      eyebrow="THE ARANYA STORY"
      heading="From our farms to your home."
      cards={cards}
      height="100svh"
      snap={false}
      onActiveChange={(_, card) => {
        if (card.id) onChapterChange?.(card.id);
      }}
    />
  );
}

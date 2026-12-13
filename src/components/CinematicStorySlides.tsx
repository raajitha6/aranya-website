import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { VIDEO_MANIFEST } from '@/data/videoManifest';

gsap.registerPlugin(ScrollTrigger);

interface StorySlideSpec {
  id: 'farm' | 'transport' | 'receiving' | 'process';
  number: string;
  eyebrow: string;
  headline: string;
  supportingCopy: string;
  asset: (typeof VIDEO_MANIFEST)[keyof typeof VIDEO_MANIFEST];
  layout: 'centered' | 'asymmetric-right' | 'offset-left' | 'immersive';
  bgClass: string;
  textClass: string;
  eyebrowClass: string;
  subtextClass: string;
}

const STORY_SLIDES: readonly StorySlideSpec[] = [
  {
    id: 'farm',
    number: '01',
    eyebrow: '01 / GOODNESS BEGINS AT THE SOURCE',
    headline: 'Goodness Begins at the Source.',
    supportingCopy: 'Rooted in care, guided by nature, and shaped by the people behind every drop.',
    asset: VIDEO_MANIFEST.farmerMilking,
    layout: 'centered',
    bgClass: 'bg-[#FFFBF4]',
    textClass: 'text-[#19042C]',
    eyebrowClass: 'text-[#CC4600]',
    subtextClass: 'text-[#4B3A5A]',
  },
  {
    id: 'transport',
    number: '02',
    eyebrow: '02 / COLLECTED WITH CARE',
    headline: 'Collected with Care.',
    supportingCopy: 'Every journey begins with careful collection and thoughtful handling.',
    asset: VIDEO_MANIFEST.farmTransport,
    layout: 'asymmetric-right',
    bgClass: 'bg-[#1F0737]',
    textClass: 'text-[#FFFAF0]',
    eyebrowClass: 'text-[#FF8C4A]',
    subtextClass: 'text-[#FFF1D6]/85',
  },
  {
    id: 'receiving',
    number: '03',
    eyebrow: '03 / EVERY JOURNEY HAS A DESTINATION',
    headline: 'Every Journey Has a Destination.',
    supportingCopy: 'From the source to our facility, every step brings goodness closer to home.',
    asset: VIDEO_MANIFEST.vehicleUnloading,
    layout: 'offset-left',
    bgClass: 'bg-[#FFF1D6]',
    textClass: 'text-[#19042C]',
    eyebrowClass: 'text-[#CC4600]',
    subtextClass: 'text-[#4B3A5A]',
  },
  {
    id: 'process',
    number: '04',
    eyebrow: '04 / CARE THROUGH EVERY STEP',
    headline: 'Care Through Every Step.',
    supportingCopy: 'Thoughtful processes and careful handling at every stage.',
    asset: VIDEO_MANIFEST.factoryProcessing,
    layout: 'immersive',
    bgClass: 'bg-[#160526]',
    textClass: 'text-[#FFFAF0]',
    eyebrowClass: 'text-[#FF8C4A]',
    subtextClass: 'text-[#FFF1D6]/85',
  },
];

export interface CinematicStorySlidesProps {
  onChapterChange?: (id: string) => void;
}

export default function CinematicStorySlides({ onChapterChange }: CinematicStorySlidesProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  // Sync active slide via IntersectionObserver (plays active video, pauses inactive ones)
  useEffect(() => {
    const slides = slideRefs.current.filter(Boolean) as HTMLElement[];
    if (!slides.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestIdx = slides.indexOf(entry.target as HTMLElement);
          }
        });
        if (bestIdx >= 0) {
          setActiveSlideIdx(bestIdx);
        }
      },
      { threshold: [0.25, 0.5, 0.75] }
    );

    slides.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Notify parent chapter indicator without calling setState inside another updater
  useEffect(() => {
    onChapterChange?.(STORY_SLIDES[activeSlideIdx].id);
  }, [activeSlideIdx, onChapterChange]);

  // Play only the active video; pause inactive videos; preload next video intelligently
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;

      if (idx === activeSlideIdx) {
        if (video.paused) {
          video.play().catch(() => {});
        }
      } else if (!video.paused) {
        video.pause();
      }
    });
  }, [activeSlideIdx]);

  // GSAP ScrollTrigger choreography (desktop layered overlap + parallax, mobile clean reveals)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: '(min-width: 960px) and (prefers-reduced-motion: no-preference)',
          mobile: '(max-width: 959px) and (prefers-reduced-motion: no-preference)',
        },
        ({ conditions }) => {
          const isDesktop = Boolean(conditions?.desktop);

          slideRefs.current.forEach((slide, idx) => {
            const stage = stageRefs.current[idx];
            if (!slide || !stage) return;

            const card = stage.querySelector<HTMLElement>('[data-slide-card]');
            const videoEl = stage.querySelector<HTMLElement>('[data-slide-video]');
            const copyEl = stage.querySelector<HTMLElement>('[data-slide-copy]');

            if (card) {
              gsap.fromTo(
                card,
                { scale: isDesktop ? 0.91 : 0.96, yPercent: isDesktop ? 7 : 4 },
                {
                  scale: 1,
                  yPercent: 0,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: slide,
                    start: 'top bottom',
                    end: isDesktop ? 'top 12%' : 'top 40%',
                    scrub: 0.45,
                    invalidateOnRefresh: true,
                  },
                }
              );
            }

            if (videoEl) {
              gsap.fromTo(
                videoEl,
                { scale: isDesktop ? 1.09 : 1.04, yPercent: isDesktop ? -3 : -1.5 },
                {
                  scale: 1.0,
                  yPercent: isDesktop ? 3 : 1.5,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: slide,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.4,
                    invalidateOnRefresh: true,
                  },
                }
              );
            }

            if (copyEl) {
              gsap.fromTo(
                copyEl.children,
                { y: isDesktop ? 32 : 18, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.7,
                  stagger: 0.09,
                  ease: 'power3.out',
                  clearProps: 'transform',
                  scrollTrigger: {
                    trigger: slide,
                    start: isDesktop ? 'top 72%' : 'top 82%',
                    toggleActions: 'play none none reverse',
                  },
                }
              );

              if (isDesktop) {
                gsap.fromTo(
                  copyEl,
                  { yPercent: 7 },
                  {
                    yPercent: -6,
                    ease: 'none',
                    scrollTrigger: {
                      trigger: slide,
                      start: 'top bottom',
                      end: 'bottom top',
                      scrub: 0.4,
                    },
                  }
                );
              }
            }

            // Desktop: previous pinned stage recedes gently as the next slide arrives over it
            if (isDesktop && idx < STORY_SLIDES.length - 1) {
              const nextSlide = slideRefs.current[idx + 1];
              if (nextSlide) {
                gsap.to(stage, {
                  scale: 0.94,
                  opacity: 0.68,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: nextSlide,
                    start: 'top bottom',
                    end: 'top top',
                    scrub: 0.4,
                    invalidateOnRefresh: true,
                  },
                });
              }
            }
          });
        }
      );

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="relative w-full">
      {STORY_SLIDES.map((slide, idx) => {
        const shouldPreloadAuto = idx <= activeSlideIdx + 1;
        const isSticky = idx < STORY_SLIDES.length - 1;

        return (
          <section
            key={slide.id}
            id={slide.id}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            aria-labelledby={`${slide.id}-heading`}
            className={`relative w-full ${slide.bgClass} ${
              isSticky ? 'lg:min-h-[132svh]' : 'min-h-[95svh]'
            }`}
            style={{ zIndex: (idx + 1) * 10 }}
          >
            <div
              ref={(el) => {
                stageRefs.current[idx] = el;
              }}
              className={`mx-auto flex w-full max-w-[1600px] flex-col justify-center px-5 py-16 will-change-transform sm:px-8 sm:py-20 lg:px-14 ${
                isSticky ? 'lg:sticky lg:top-0 lg:min-h-[100svh] lg:py-24' : 'lg:min-h-[100svh] lg:py-24'
              }`}
            >
              {/* Slide 01: Large Centred Cinematic Video */}
              {slide.layout === 'centered' && (
                <div className="mx-auto flex w-full max-w-[1140px] flex-col items-center text-center">
                  <div data-slide-copy className="mb-8 max-w-2xl will-change-transform sm:mb-10">
                    <p className={`text-[11px] font-bold uppercase tracking-[0.26em] ${slide.eyebrowClass}`}>
                      {slide.eyebrow}
                    </p>
                    <h2
                      id={`${slide.id}-heading`}
                      className={`mt-3 font-display text-[clamp(2.1rem,4.5vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.02em] ${slide.textClass}`}
                    >
                      {slide.headline}
                    </h2>
                    <p className={`mx-auto mt-4 max-w-xl text-base leading-relaxed sm:text-lg ${slide.subtextClass}`}>
                      {slide.supportingCopy}
                    </p>
                  </div>

                  <div
                    data-slide-card
                    className="w-full overflow-hidden rounded-[20px] bg-[#0e140f] shadow-[0_28px_70px_rgba(25,4,44,0.16)] will-change-transform md:rounded-[32px]"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        data-slide-video
                        muted
                        loop
                        playsInline
                        preload={shouldPreloadAuto ? 'auto' : 'metadata'}
                        poster={slide.asset.poster}
                        aria-label={slide.asset.alt}
                        className="h-full w-full object-cover will-change-transform"
                        style={{ objectPosition: slide.asset.objectPosition }}
                      >
                        <source src={slide.asset.src} type="video/mp4" />
                      </video>
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 02: Wide Asymmetric Composition (Copy Left, Wide Video Right) */}
              {slide.layout === 'asymmetric-right' && (
                <div className="grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div data-slide-copy className="lg:col-span-4 will-change-transform">
                    <p className={`text-[11px] font-bold uppercase tracking-[0.26em] ${slide.eyebrowClass}`}>
                      {slide.eyebrow}
                    </p>
                    <h2
                      id={`${slide.id}-heading`}
                      className={`mt-3 font-display text-[clamp(2.1rem,4.2vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.02em] ${slide.textClass}`}
                    >
                      {slide.headline}
                    </h2>
                    <p className={`mt-4 max-w-md text-base leading-relaxed sm:text-lg ${slide.subtextClass}`}>
                      {slide.supportingCopy}
                    </p>
                  </div>

                  <div
                    data-slide-card
                    className="overflow-hidden rounded-[20px] bg-[#12041f] shadow-[0_32px_80px_rgba(8,1,16,0.5)] will-change-transform md:rounded-[32px] lg:col-span-8"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        data-slide-video
                        muted
                        loop
                        playsInline
                        preload={shouldPreloadAuto ? 'auto' : 'metadata'}
                        poster={slide.asset.poster}
                        aria-label={slide.asset.alt}
                        className="h-full w-full object-cover will-change-transform"
                        style={{ objectPosition: slide.asset.objectPosition }}
                      >
                        <source src={slide.asset.src} type="video/mp4" />
                      </video>
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 03: Offset Composition (Large Video Left, Copy Right) */}
              {slide.layout === 'offset-left' && (
                <div className="grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div
                    data-slide-card
                    className="order-2 overflow-hidden rounded-[20px] bg-[#1a1208] shadow-[0_28px_70px_rgba(25,4,44,0.16)] will-change-transform md:rounded-[32px] lg:order-1 lg:col-span-7"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        data-slide-video
                        muted
                        loop
                        playsInline
                        preload={shouldPreloadAuto ? 'auto' : 'metadata'}
                        poster={slide.asset.poster}
                        aria-label={slide.asset.alt}
                        className="h-full w-full object-cover will-change-transform"
                        style={{ objectPosition: slide.asset.objectPosition }}
                      >
                        <source src={slide.asset.src} type="video/mp4" />
                      </video>
                    </div>
                  </div>

                  <div data-slide-copy className="order-1 lg:order-2 lg:col-span-5 lg:pl-4 will-change-transform">
                    <p className={`text-[11px] font-bold uppercase tracking-[0.26em] ${slide.eyebrowClass}`}>
                      {slide.eyebrow}
                    </p>
                    <h2
                      id={`${slide.id}-heading`}
                      className={`mt-3 font-display text-[clamp(2.1rem,4.2vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.02em] ${slide.textClass}`}
                    >
                      {slide.headline}
                    </h2>
                    <p className={`mt-4 max-w-md text-base leading-relaxed sm:text-lg ${slide.subtextClass}`}>
                      {slide.supportingCopy}
                    </p>
                  </div>
                </div>
              )}

              {/* Slide 04: Large Immersive Video Composition -> transitions into #products */}
              {slide.layout === 'immersive' && (
                <div className="mx-auto flex w-full max-w-[1360px] flex-col">
                  <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end" data-slide-copy>
                    <div className="max-w-2xl">
                      <p className={`text-[11px] font-bold uppercase tracking-[0.26em] ${slide.eyebrowClass}`}>
                        {slide.eyebrow}
                      </p>
                      <h2
                        id={`${slide.id}-heading`}
                        className={`mt-3 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[1.04] tracking-[-0.02em] ${slide.textClass}`}
                      >
                        {slide.headline}
                      </h2>
                    </div>
                    <p className={`max-w-md text-base leading-relaxed sm:text-lg ${slide.subtextClass}`}>
                      {slide.supportingCopy}
                    </p>
                  </div>

                  <div
                    data-slide-card
                    className="w-full overflow-hidden rounded-[22px] bg-[#0e0418] shadow-[0_36px_90px_rgba(6,1,12,0.6)] will-change-transform md:rounded-[36px]"
                  >
                    <div className="aspect-[16/9] max-h-[70svh] w-full overflow-hidden">
                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        data-slide-video
                        muted
                        loop
                        playsInline
                        preload={shouldPreloadAuto ? 'auto' : 'metadata'}
                        poster={slide.asset.poster}
                        aria-label={slide.asset.alt}
                        className="h-full w-full object-cover will-change-transform"
                        style={{ objectPosition: slide.asset.objectPosition }}
                      >
                        <source src={slide.asset.src} type="video/mp4" />
                      </video>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

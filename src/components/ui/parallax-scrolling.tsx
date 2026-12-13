'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { VIDEO_MANIFEST } from '@/data/videoManifest';
import { compensateIntroCollapse, scrollToSection } from '@/utils/scrollNavigation';

gsap.registerPlugin(ScrollTrigger);

interface IntroChapter {
  id: string;
  number: string;
  eyebrow: string;
  headline: string;
  supportingCopy: string;
  asset: (typeof VIDEO_MANIFEST)[keyof typeof VIDEO_MANIFEST];
  preload: 'auto' | 'metadata';
  isHero: boolean;
}

const INTRO_CHAPTERS: IntroChapter[] = [
  {
    id: 'hero',
    number: '01',
    eyebrow: 'THE ARANYA JOURNEY',
    headline: 'A Journey Begins Here.',
    supportingCopy: 'Discover the care, people and process behind every drop of Aranya.',
    asset: VIDEO_MANIFEST.heroDrone,
    preload: 'auto',
    isHero: true,
  },
  {
    id: 'farm',
    number: '02',
    eyebrow: 'THE SOURCE',
    headline: 'Goodness Begins at the Source.',
    supportingCopy: 'Every journey begins with care at the source.',
    asset: VIDEO_MANIFEST.farmerMilking,
    preload: 'auto',
    isHero: false,
  },
  {
    id: 'transport',
    number: '03',
    eyebrow: 'THE JOURNEY',
    headline: 'Collected with Care. Moved with Purpose.',
    supportingCopy: 'From the source, the journey continues with care.',
    asset: VIDEO_MANIFEST.farmTransport,
    preload: 'metadata',
    isHero: false,
  },
  {
    id: 'receiving',
    number: '04',
    eyebrow: 'THE ARRIVAL',
    headline: 'Every Journey Has a Destination.',
    supportingCopy: 'Bringing every part of the journey together.',
    asset: VIDEO_MANIFEST.vehicleUnloading,
    preload: 'metadata',
    isHero: false,
  },
  {
    id: 'process',
    number: '05',
    eyebrow: 'THE PROCESS',
    headline: 'Care Through Every Step.',
    supportingCopy: 'Thoughtful processes bring Aranya goodness closer to home.',
    asset: VIDEO_MANIFEST.factoryProcessing,
    preload: 'metadata',
    isHero: false,
  },
];

export interface ParallaxIntroSequenceProps {
  introCompleted: boolean;
  onIntroComplete: () => void;
  onChapterChange?: (id: string) => void;
}

export function ParallaxIntroSequence({
  introCompleted,
  onIntroComplete,
  onChapterChange,
}: ParallaxIntroSequenceProps) {
  const trackRef = useRef<HTMLElement>(null);
  const permanentHeroRef = useRef<HTMLElement>(null);
  const logoOverlayRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const revealBufferRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const completedOnceRef = useRef(false);
  const logoDismissedRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (!introCompleted) {
      onChapterChange?.(INTRO_CHAPTERS[activeIndex].id);
    }
  }, [activeIndex, introCompleted, onChapterChange]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Reduced-motion fallback: keep all 5 chapters visible & trigger completion when scrolled to the bottom buffer
  useEffect(() => {
    if (introCompleted) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const buffer = revealBufferRef.current;
    if (!mq.matches || !buffer) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !completedOnceRef.current) {
          completedOnceRef.current = true;
          releaseSecondaryVideos();
          onIntroComplete();
          requestAnimationFrame(() => {
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
            ScrollTrigger.refresh();
          });
        }
      },
      { threshold: 0.25 }
    );
    io.observe(buffer);
    return () => io.disconnect();
  }, [introCompleted, onIntroComplete]);

  // Decode only active & adjacent chapter videos so 5 decoders never compete simultaneously
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;

      if (introCompleted) {
        if (idx === 0) {
          video.play().catch(() => {});
        }
        return;
      }

      const isRelevant = Math.abs(idx - activeIndex) <= 1;
      if (isRelevant) {
        video.play().catch(() => {});
      } else if (!video.paused) {
        video.pause();
      }
    });
  }, [isMobile, introCompleted, activeIndex]);

  // Free GPU/RAM buffers for Videos 2-5 before unmounting
  const releaseSecondaryVideos = () => {
    videoRefs.current.slice(1).forEach((video) => {
      if (!video) return;
      video.pause();
      video.removeAttribute('src');
      video.querySelectorAll('source').forEach((source) => source.removeAttribute('src'));
      video.load();
    });
  };

  const getVideoSrc = (asset: IntroChapter['asset']) =>
    isMobile && 'mobileSrc' in asset && asset.mobileSrc ? asset.mobileSrc : asset.src;

  // Step 1 & Step 2: Zero-UI Logo Reveal + 500dvh Multi-Layer Parallax Sequence
  useGSAP(
    () => {
      if (introCompleted) return;
      const track = trackRef.current;
      if (!track) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const layers = layerRefs.current.filter(Boolean) as HTMLElement[];
        const videos = videoRefs.current.filter(Boolean) as HTMLVideoElement[];
        const texts = textRefs.current.filter(Boolean) as HTMLDivElement[];
        if (layers.length < 5) return;

        // Keep Chapter 1 text hidden until centered Brand Logo fades out
        layers.forEach((layer, i) => {
          if (i === 0) {
            gsap.set(layer, { yPercent: 0, zIndex: 1 });
            gsap.set(videos[i], { scale: 1, filter: 'brightness(1)' });
            gsap.set(texts[i], { y: 24, opacity: 0 });
          } else {
            gsap.set(layer, { yPercent: 100, zIndex: i + 1 });
            gsap.set(videos[i], { scale: 1.15, filter: 'brightness(1)' });
            gsap.set(texts[i], { yPercent: 15, y: 80, opacity: 0 });
          }
        });

        // Step 1: Centered Brand Logo entrance -> hold -> exit -> reveal Chapter 1 UI
        const introTl = gsap.timeline({
          onComplete: () => {
            logoDismissedRef.current = true;
          },
        });

        if (logoOverlayRef.current) {
          introTl
            .fromTo(
              logoOverlayRef.current,
              { opacity: 0, scale: 0.95 },
              { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' }
            )
            .to(logoOverlayRef.current, { opacity: 1, duration: 1.2 })
            .to(logoOverlayRef.current, {
              opacity: 0,
              scale: 1.03,
              duration: 0.9,
              ease: 'power2.inOut',
            });
        }

        introTl.to(
          texts[0],
          { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
          '-=0.2'
        );

        if (scrollCueRef.current) {
          introTl.fromTo(
            scrollCueRef.current,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
            '<'
          );
        }

        // Step 2: 500dvh Pinned Scroll Track + Multi-Layer Parallax
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: track,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const chapterProgress = Math.min(1, self.progress / 0.8);
              const idx = Math.min(4, Math.max(0, Math.round(chapterProgress * 4)));
              setActiveIndex((prev) => (prev !== idx ? idx : prev));

              // Immediately dismiss logo & show Chapter 1 copy if user scrolls early
              if (self.progress > 0.015 && !logoDismissedRef.current) {
                logoDismissedRef.current = true;
                introTl.kill();
                if (logoOverlayRef.current) {
                  gsap.to(logoOverlayRef.current, { opacity: 0, duration: 0.25 });
                }
                gsap.to(texts[0], { y: 0, opacity: 1, duration: 0.3 });
                if (scrollCueRef.current) {
                  gsap.to(scrollCueRef.current, { opacity: 1, y: 0, duration: 0.3 });
                }
              }
            },
            onLeave: (self) => {
              if (
                completedOnceRef.current ||
                self.scroll() < 100 ||
                track.offsetHeight < window.innerHeight * 2
              ) {
                return;
              }
              completedOnceRef.current = true;

              // Exact collapsed delta handles dynamic 100dvh mobile address bar shifts
              const exactDelta = Math.max(0, track.offsetHeight - window.innerHeight);

              releaseSecondaryVideos();
              onIntroComplete();

              requestAnimationFrame(() => {
                compensateIntroCollapse(exactDelta);
              });
            },
          },
        });

        for (let i = 0; i < 4; i++) {
          const at = i;
          tl.to(layers[i], { yPercent: -25, ease: 'none', duration: 1 }, at);
          tl.to(videos[i], { scale: 0.92, filter: 'brightness(0.6)', ease: 'none', duration: 1 }, at);
          tl.to(texts[i], { y: -80, yPercent: -10, opacity: 0, ease: 'power1.in', duration: 0.55 }, at);

          tl.to(layers[i + 1], { yPercent: 0, ease: 'none', duration: 1 }, at);
          tl.to(videos[i + 1], { scale: 1.0, ease: 'none', duration: 1 }, at);
          tl.fromTo(
            texts[i + 1],
            { y: 80, yPercent: 15, opacity: 0 },
            { y: 0, yPercent: 0, opacity: 1, ease: 'power2.out', duration: 0.65 },
            at + 0.35
          );
        }

        // Gently fade Chapter 5 out during final unpin travel into the permanent website
        tl.to(texts[4], { opacity: 0, y: -30, duration: 0.55, ease: 'power1.in' }, 4.25);
        tl.to(layers[4], { opacity: 0.2, duration: 0.45, ease: 'none' }, 4.55);
      });

      return () => mm.revert();
    },
    { scope: trackRef, dependencies: [introCompleted] }
  );

  // Step 3: Collapsed Permanent 100dvh Drone Hero with Osmo Multi-Layer Parallax
  useGSAP(
    () => {
      if (!introCompleted) return;
      const hero = permanentHeroRef.current;
      if (!hero) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const bgVideo = hero.querySelector('[data-parallax-layer="1"]');
        const titleLayer = hero.querySelector('[data-parallax-layer="2"]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        if (bgVideo) {
          tl.to(bgVideo, { yPercent: 30, scale: 1.08, ease: 'none' }, 0);
        }
        if (titleLayer) {
          tl.to(titleLayer, { yPercent: 18, opacity: 0.25, ease: 'none' }, 0);
        }
      });

      return () => mm.revert();
    },
    { scope: permanentHeroRef, dependencies: [introCompleted] }
  );

  const heroChapter = INTRO_CHAPTERS[0];

  // RENDER STATE B: Collapsed Permanent 100dvh Drone Hero (after intro finishes)
  if (introCompleted) {
    return (
      <section
        id="hero"
        ref={permanentHeroRef}
        aria-label="Aranya Dairy Hero"
        className="relative h-[100dvh] w-full overflow-hidden bg-[#0b100c]"
      >
        <div data-parallax-layers className="relative h-full w-full overflow-hidden">
          <video
            ref={(el) => {
              videoRefs.current[0] = el;
            }}
            data-parallax-layer="1"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={heroChapter.asset.poster}
            aria-label={heroChapter.asset.alt}
            className="h-full w-full scale-[1.02] object-cover will-change-transform"
            style={{ objectPosition: heroChapter.asset.objectPosition }}
          >
            {heroChapter.asset.webmSrc && <source src={heroChapter.asset.webmSrc} type="video/webm" />}
            <source src={getVideoSrc(heroChapter.asset)} type="video/mp4" />
          </video>

          <div
            aria-hidden="true"
            data-parallax-layer="3"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(0, 0, 0, 0.58) 0%, rgba(0, 0, 0, 0.18) 45%, transparent 70%), linear-gradient(to right, rgba(0, 0, 0, 0.45) 0%, transparent 55%)',
            }}
          />

          <div
            data-parallax-layer="2"
            className="pointer-events-none absolute inset-0 mx-auto flex max-w-[1600px] flex-col justify-end px-6 pb-16 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24 will-change-transform"
          >
            <div className="pointer-events-auto max-w-2xl">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#ff8c4a]">
                {heroChapter.eyebrow}
              </p>
              <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.9rem)] font-bold leading-[1.02] tracking-[-0.025em] text-[#fffaf0] drop-shadow-[0_2px_20px_rgba(0,0,0,0.45)]">
                {heroChapter.headline}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#fffaf0]/88 sm:text-lg">
                {heroChapter.supportingCopy}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#products');
                  }}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#ff5700] px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#e14d00]"
                >
                  Explore Products
                </a>
                <a
                  href="#delivery"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#delivery');
                  }}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#fffaf0]/50 bg-[#120d16]/45 px-6 py-2.5 text-sm font-semibold text-[#fffaf0] backdrop-blur-sm transition-colors hover:bg-[#fffaf0] hover:text-[#19042c]"
                >
                  Hyderabad Delivery
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // RENDER STATE A: 500dvh One-Time 5-Video Parallax Intro Curtain
  return (
    <div className="relative w-full bg-[#0b100c]">
      <section
        ref={trackRef}
        aria-label="Aranya 5-chapter cinematic milk journey"
        className="video-intro-track relative h-[380dvh] w-full bg-[#0b100c] md:h-[500dvh]"
      >
        {INTRO_CHAPTERS.map((chapter, idx) => (
          <div
            key={chapter.id}
            id={chapter.id}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 h-px w-px"
            style={{ top: `${idx * 20}%` }}
          />
        ))}

        <div
          data-parallax-layers
          className="video-intro-sticky sticky top-0 h-[100dvh] w-full overflow-hidden"
        >
          {/* Step 1: Zero-UI Centered Brand Logo Overlay */}
          <div
            ref={logoOverlayRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center opacity-0"
          >
            <img
              src="/home/aranya-logo.webp"
              alt="Aranya"
              className="h-16 w-auto drop-shadow-[0_10px_36px_rgba(0,0,0,0.65)] sm:h-24"
            />
          </div>

          {/* Step 2: 5 Stacked Continuous Video Parallax Chapters */}
          {INTRO_CHAPTERS.map((chapter, idx) => {
            const HeadingTag = chapter.isHero ? 'h1' : 'h2';

            return (
              <article
                key={chapter.id}
                ref={(el) => {
                  layerRefs.current[idx] = el;
                }}
                className="video-intro-layer absolute inset-0 h-full w-full overflow-hidden will-change-transform"
                style={{ zIndex: idx + 1 }}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  data-parallax-layer="1"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload={chapter.preload}
                  poster={chapter.asset.poster}
                  aria-label={chapter.asset.alt}
                  className="h-full w-full object-cover will-change-transform"
                  style={{ objectPosition: chapter.asset.objectPosition }}
                >
                  {chapter.asset.webmSrc && <source src={chapter.asset.webmSrc} type="video/webm" />}
                  <source src={getVideoSrc(chapter.asset)} type="video/mp4" />
                </video>

                <div
                  aria-hidden="true"
                  data-parallax-layer="3"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(0, 0, 0, 0.56) 0%, rgba(0, 0, 0, 0.16) 44%, transparent 68%), linear-gradient(to right, rgba(0, 0, 0, 0.4) 0%, transparent 55%)',
                  }}
                />

                <div
                  ref={(el) => {
                    textRefs.current[idx] = el;
                  }}
                  data-parallax-layer="2"
                  className="pointer-events-none absolute inset-0 mx-auto flex max-w-[1600px] flex-col justify-end px-6 pb-16 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24 will-change-transform"
                >
                  <div className="pointer-events-auto max-w-2xl">
                    <p className="mb-3 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#ff8c4a]">
                      <span>{chapter.number} / 05</span>
                      <span aria-hidden="true" className="text-[#fffaf0]/40">—</span>
                      <span>{chapter.eyebrow}</span>
                    </p>

                    <HeadingTag className="font-display text-[clamp(2.35rem,5.2vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.025em] text-[#fffaf0] drop-shadow-[0_2px_20px_rgba(0,0,0,0.45)]">
                      {chapter.headline}
                    </HeadingTag>

                    <p className="mt-4 max-w-xl text-base leading-relaxed text-[#fffaf0]/88 sm:text-lg">
                      {chapter.supportingCopy}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Minimal Chapter Progress Rail (01 -> 05) */}
          <nav
            aria-label="Intro video chapters"
            className="absolute right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex lg:right-8"
          >
            {INTRO_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  aria-label={`Jump to chapter ${chapter.number}: ${chapter.eyebrow}`}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => scrollToSection(`#${chapter.id}`)}
                  className="group flex cursor-pointer items-center gap-2.5 py-1 text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5700]"
                >
                  <span
                    className={`font-display text-xs tracking-[0.18em] transition-all duration-300 ${
                      isActive
                        ? 'font-bold text-[#ff5700] opacity-100'
                        : 'text-[#fffaf0]/55 opacity-70 group-hover:text-[#fffaf0] group-hover:opacity-100'
                    }`}
                  >
                    {chapter.number}
                  </span>
                  <span
                    className={`block h-[2px] rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-7 bg-[#ff5700]'
                        : 'w-3 bg-[#fffaf0]/40 group-hover:w-5 group-hover:bg-[#fffaf0]'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Bottom Scroll Cue */}
          <div
            ref={scrollCueRef}
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-1 opacity-0 transition-opacity duration-500 ${
              activeIndex === 0 ? '' : '!opacity-0'
            }`}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#fffaf0]/80">
              Scroll to discover
            </span>
            <ChevronDown className="h-4 w-4 animate-bounce text-[#ff8c4a]" />
          </div>
        </div>
      </section>

      {/* 100dvh reveal buffer so scrolling past Chapter 5 triggers onLeave cleanly */}
      <div ref={revealBufferRef} aria-hidden="true" className="h-[100dvh] w-full bg-[#120d16]" />
    </div>
  );
}

export default ParallaxIntroSequence;

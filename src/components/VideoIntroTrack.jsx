import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { VIDEO_MANIFEST } from '../data/videoManifest';
import { scrollToSection } from '../utils/scrollNavigation';

gsap.registerPlugin(ScrollTrigger);

const INTRO_CHAPTERS = [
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
    supportingCopy: 'Every journey begins with the people and care behind the milk.',
    asset: VIDEO_MANIFEST.farmerMilking,
    preload: 'auto',
    isHero: false,
  },
  {
    id: 'transport',
    number: '03',
    eyebrow: 'THE JOURNEY',
    headline: 'Collected with Care. Moved with Purpose.',
    supportingCopy: 'Follow the journey as milk moves from its source towards the next stage.',
    asset: VIDEO_MANIFEST.farmTransport,
    preload: 'metadata',
    isHero: false,
  },
  {
    id: 'receiving',
    number: '04',
    eyebrow: 'THE ARRIVAL',
    headline: 'Every Journey Has a Destination.',
    supportingCopy: 'At our facility, the next stage of the journey begins.',
    asset: VIDEO_MANIFEST.vehicleUnloading,
    preload: 'metadata',
    isHero: false,
  },
  {
    id: 'process',
    number: '05',
    eyebrow: 'THE PROCESS',
    headline: 'Care Through Every Step.',
    supportingCopy: 'Inside the Aranya facility — stainless-steel lines, careful monitoring, and fresh packing.',
    asset: VIDEO_MANIFEST.factoryProcessing,
    preload: 'metadata',
    isHero: false,
  },
];

export default function VideoIntroTrack({ onChapterChange }) {
  const trackRef = useRef(null);
  const layerRefs = useRef([]);
  const videoRefs = useRef([]);
  const textRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Ensure all 5 videos autoplay muted & loop continuously
  useEffect(() => {
    videoRefs.current.forEach((video) => {
      if (!video) return;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.play().catch(() => {});
    });
  }, [isMobile]);

  useGSAP(() => {
    const track = trackRef.current;
    if (!track) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const layers = layerRefs.current.filter(Boolean);
      const videos = videoRefs.current.filter(Boolean);
      const texts = textRefs.current.filter(Boolean);
      if (layers.length < 5) return;

      // Dramatic fade-in for the opening drone aerial view
      gsap.fromTo(
        layers[0],
        { opacity: 0 },
        { opacity: 1, duration: 1.15, ease: 'power2.out' }
      );
      gsap.fromTo(
        videos[0],
        { scale: 1.08 },
        { scale: 1.0, duration: 1.4, ease: 'power3.out' }
      );
      gsap.fromTo(
        texts[0],
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 1.0, delay: 0.25, ease: 'power3.out' }
      );

      // Initial stacked positions: Video 1 visible at 0, Videos 2-5 waiting below at yPercent: 100
      layers.forEach((layer, i) => {
        if (i === 0) {
          gsap.set(layer, { yPercent: 0, zIndex: 1 });
          gsap.set(videos[i], { scale: 1, filter: 'brightness(1)' });
          gsap.set(texts[i], { y: 0, opacity: 1 });
        } else {
          gsap.set(layer, { yPercent: 100, zIndex: i + 1 });
          gsap.set(videos[i], { scale: 1.15, filter: 'brightness(1)' });
          gsap.set(texts[i], { y: 80, opacity: 0 });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(4, Math.max(0, Math.round(self.progress * 4)));
            setActiveIndex((prev) => {
              if (prev !== idx) {
                onChapterChange?.(INTRO_CHAPTERS[idx].id);
              }
              return idx;
            });
          },
        },
      });

      // 4 continuous transitions across the 500vh track (1 unit each)
      for (let i = 0; i < 4; i++) {
        const at = i;
        // Outgoing video moves slower in background with scale down & dim
        tl.to(
          layers[i],
          { yPercent: -25, ease: 'none', duration: 1 },
          at
        );
        tl.to(
          videos[i],
          { scale: 0.92, filter: 'brightness(0.6)', ease: 'none', duration: 1 },
          at
        );
        // Outgoing text floats upward faster & fades out
        tl.to(
          texts[i],
          { y: -80, opacity: 0, ease: 'power1.in', duration: 0.55 },
          at
        );

        // Incoming video slides upward smoothly from 100% -> 0% with inner scale 1.15 -> 1.0
        tl.to(
          layers[i + 1],
          { yPercent: 0, ease: 'none', duration: 1 },
          at
        );
        tl.to(
          videos[i + 1],
          { scale: 1.0, ease: 'none', duration: 1 },
          at
        );
        // Incoming text enters independently from y: 80 -> 0 with smooth fade
        tl.fromTo(
          texts[i + 1],
          { y: 80, opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out', duration: 0.65 },
          at + 0.35
        );
      }
    });

    return () => mm.revert();
  }, { scope: trackRef });

  return (
    <section
      ref={trackRef}
      aria-label="Aranya 5-chapter cinematic milk journey"
      className="video-intro-track relative w-full bg-[#0b100c] md:h-[500vh] h-[500dvh]"
    >
      {/* Semantic scroll anchor targets at exact 0%, 20%, 40%, 60%, 80% track positions */}
      {INTRO_CHAPTERS.map((chapter, idx) => (
        <div
          key={chapter.id}
          id={chapter.id}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 h-px w-px"
          style={{ top: `${idx * 20}%` }}
        />
      ))}

      {/* Sticky 100dvh Cinema Viewport */}
      <div className="video-intro-sticky sticky top-0 h-[100dvh] w-full overflow-hidden">
        {INTRO_CHAPTERS.map((chapter, idx) => {
          const mp4Src =
            idx === 0 && isMobile && chapter.asset.mobileSrc
              ? chapter.asset.mobileSrc
              : chapter.asset.src;
          const webmSrc = mp4Src.replace(/\.mp4$/, '.webm');
          const HeadingTag = chapter.isHero ? 'h1' : 'h2';

          return (
            <article
              key={chapter.id}
              ref={(el) => { layerRefs.current[idx] = el; }}
              className="video-intro-layer absolute inset-0 h-full w-full overflow-hidden will-change-transform"
              style={{ zIndex: idx + 1 }}
            >
              <video
                ref={(el) => { videoRefs.current[idx] = el; }}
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
                <source src={mp4Src} type="video/mp4" />
              </video>

              {/* High-contrast gradient scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0, 0, 0, 0.58) 0%, rgba(0, 0, 0, 0.18) 42%, transparent 65%), linear-gradient(to right, rgba(0, 0, 0, 0.42) 0%, transparent 55%)',
                }}
              />

              {/* Independent Parallax Foreground Typography */}
              <div
                ref={(el) => { textRefs.current[idx] = el; }}
                className="pointer-events-none absolute inset-0 mx-auto flex max-w-[1600px] flex-col justify-end px-6 pb-16 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24"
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

                  {chapter.isHero && (
                    <div className="mt-7 flex flex-wrap items-center gap-3.5">
                      <a
                        href="#farm"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection('#farm');
                        }}
                        className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#ff5700] px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#e14d00]"
                      >
                        Discover Our Journey
                      </a>
                      <a
                        href="#products"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection('#products');
                        }}
                        className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#fffaf0]/50 bg-[#120d16]/45 px-6 py-2.5 text-sm font-semibold text-[#fffaf0] backdrop-blur-sm transition-colors hover:bg-[#fffaf0] hover:text-[#19042c]"
                      >
                        Explore Products
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}

        {/* Minimalist Right-Edge Chapter Indicator (01 to 05) */}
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

        {/* Scroll Cue on Opening Drone Frame */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-6 left-1/2 z-30 -translate-x-1/2 transition-opacity duration-500 ${
            activeIndex === 0 ? 'opacity-85' : 'opacity-0'
          }`}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#fffaf0]/80">
            Scroll to discover
          </span>
        </div>
      </div>
    </section>
  );
}

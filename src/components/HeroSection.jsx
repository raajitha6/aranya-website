import { useRef } from 'react';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { VIDEO_MANIFEST } from '../data/videoManifest';
import { scrollToSection } from '../utils/scrollNavigation';
import CurvedDivider from './CurvedDivider';
import StoryVideo from './StoryVideo';

export default function HeroSection() {
  const heroRef = useRef(null);
  const mediaWrapRef = useRef(null);
  const copyRef = useRef(null);
  const scrollCueRef = useRef(null);

  useGSAP(
    () => {
      const root = heroRef.current;
      const media = mediaWrapRef.current;
      const copy = copyRef.current;
      const cue = scrollCueRef.current;
      if (!root || !media || !copy) return;

      const mm = gsap.matchMedia(root);

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const lines = copy.querySelectorAll('[data-hero-line]');
        const fades = copy.querySelectorAll('[data-hero-fade]');

        gsap.fromTo(
          lines,
          { yPercent: 28, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.85,
            stagger: 0.11,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );

        gsap.fromTo(
          fades,
          { y: 18, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.72,
            stagger: 0.14,
            delay: 0.3,
            ease: 'power2.out',
            clearProps: 'transform',
          }
        );

        if (cue) {
          gsap.fromTo(
            cue,
            { y: -6, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, delay: 0.85, duration: 0.55, ease: 'power2.out' }
          );
        }

        gsap.fromTo(
          media,
          { scale: 1.01, yPercent: 0 },
          {
            scale: 1.08,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 0,
              end: () => root.offsetHeight,
              scrub: 0.35,
              invalidateOnRefresh: true,
            },
          }
        );

        gsap.to(copy, {
          yPercent: -10,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.35,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  const handleAnchor = (event, href) => {
    event.preventDefault();
    scrollToSection(href);
  };

  return (
    <section
      id="hero"
      data-film-scene
      data-film-frame
      ref={heroRef}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#1b2917] pt-24 pb-24 text-[#fffaf0]"
    >
      <div ref={mediaWrapRef} className="absolute inset-0 z-0 will-change-transform">
        <StoryVideo asset={VIDEO_MANIFEST.heroDrone} />
      </div>

      {/* Restrained directional scrim for text legibility while keeping the factory footage clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(10, 18, 11, 0.5) 0%, rgba(10, 18, 11, 0.58) 55%, rgba(10, 18, 11, 0.4) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
        style={{
          background:
            'linear-gradient(92deg, rgba(10, 18, 11, 0.72) 0%, rgba(12, 21, 13, 0.42) 42%, rgba(12, 21, 13, 0.04) 76%), linear-gradient(180deg, rgba(10, 18, 11, 0.4) 0%, transparent 24%, transparent 74%, rgba(10, 18, 11, 0.46) 100%)',
        }}
      />

      <div
        ref={copyRef}
        className="relative z-10 mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16"
      >
        <div className="max-w-2xl">
          <p
            data-hero-fade
            className="mb-4 text-xs font-bold uppercase tracking-[0.26em] text-[#fff1d6]/95 sm:text-[13px]"
          >
            THE ARANYA JOURNEY
          </p>

          <h1
            id="hero-title"
            className="font-display text-[clamp(3.15rem,7.5vw,6.25rem)] font-bold leading-[1.01] tracking-[-0.03em] text-[#fffaf0]"
          >
            <span className="block">
              <span data-hero-line className="block">
                A Journey
              </span>
            </span>
            <span className="block">
              <span data-hero-line className="block">
                Begins <em className="not-italic text-[#ff5700]">Here.</em>
              </span>
            </span>
          </h1>

          <p
            data-hero-fade
            className="mt-6 max-w-lg text-lg font-normal leading-relaxed text-[#fffaf0]/95 sm:text-xl"
          >
            Discover the care, people and process behind every drop of Aranya.
          </p>

          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#products"
              onClick={(e) => handleAnchor(e, '#products')}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#ff5700] px-6 py-3 text-sm font-bold text-[#19042c] transition-colors hover:bg-[#ff8c4a] sm:text-[15px]"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#delivery"
              onClick={(e) => handleAnchor(e, '#delivery')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#fffaf0]/40 bg-[#19042c]/60 px-5 py-3 text-sm font-semibold text-[#fffaf0] backdrop-blur-sm transition-colors hover:bg-[#fffaf0] hover:text-[#19042c] sm:text-[15px]"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#ff8c4a]" aria-hidden="true" />
              <span>Hyderabad Delivery</span>
            </a>
          </div>
        </div>
      </div>

      <a
        ref={scrollCueRef}
        href="#farm"
        onClick={(e) => handleAnchor(e, '#farm')}
        className="absolute bottom-16 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-center text-[11px] font-bold tracking-[0.2em] text-[#fffaf0]/95 transition-colors hover:text-[#ff8c4a] sm:bottom-20"
      >
        <span className="whitespace-nowrap">SCROLL TO DISCOVER</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <CurvedDivider fill="#19042c" variant="gentle-arch" />
      </div>
    </section>
  );
}

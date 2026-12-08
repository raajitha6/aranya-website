import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import VideoStage from '../components/VideoStage';
import { HERO_DATA } from '../data/sections';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ onNavigate }) {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const entranceRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const entrance = entranceRef.current;
    if (!section || !content || !entrance) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        entrance,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform' }
      );

      gsap.fromTo(
        content,
        { opacity: 1, y: 0 },
        {
          opacity: 0.25,
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const handleExplore = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(HERO_DATA.ctaHref);
    } else {
      document.querySelector(HERO_DATA.ctaHref)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-violet-ink text-gold"
    >
      {/* Full-bleed stage ready for Video 1 */}
      <VideoStage
        slot={HERO_DATA.videoSlot}
        label={HERO_DATA.mediaLabel}
        tone="dawn"
        scrim="darkBottom"
        showLabel={false}
      />

      {/* Top spacer for fixed header */}
      <div className="h-20" />

      {/* Center editorial hero overlay */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-12 text-center lg:px-12"
      >
        <div ref={entranceRef} className="flex flex-col items-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-blue/85">
          {HERO_DATA.eyebrow}
        </p>

        <div className="mt-7 mb-8">
          <BrandLogo className="h-14 sm:h-20 lg:h-24" priority />
        </div>

        <h1 className="font-editorial max-w-3xl text-4xl font-medium tracking-tight text-gold sm:text-6xl lg:text-[4.25rem] lg:leading-[1.08]">
          {HERO_DATA.headline}
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-gold/75 sm:text-lg">
          {HERO_DATA.subheadline}
        </p>

        <div className="mt-10">
          <a
            href={HERO_DATA.ctaHref}
            onClick={handleExplore}
            className="inline-flex items-center gap-3 border border-gold/30 px-7 py-3.5 text-sm font-semibold tracking-wider text-gold transition-colors hover:border-molten-core hover:bg-molten-core hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-molten-core"
          >
            <span>{HERO_DATA.ctaLabel}</span>
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
        </div>
      </div>

      {/* Bottom stage bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-gold/10 px-6 py-5 text-[11px] uppercase tracking-[0.2em] text-gold/60 lg:px-12">
        <span>{HERO_DATA.mediaLabel}</span>
        <span className="hidden sm:inline">Scroll to explore</span>
      </div>
    </section>
  );
}

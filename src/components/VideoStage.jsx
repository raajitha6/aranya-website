import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STAGE_BACKDROPS = {
  // Video 1: Warm Indian countryside dawn
  dawn: 'bg-[radial-gradient(circle_at_76%_24%,rgba(255,87,0,0.34),transparent_52%),radial-gradient(circle_at_22%_78%,rgba(255,241,214,0.16),transparent_56%),linear-gradient(165deg,#320857_0%,#19042c_66%,#120220_100%)]',
  // Video 2: Natural farm & pasture warmth
  warm: 'bg-[radial-gradient(circle_at_72%_30%,rgba(255,241,214,0.88),transparent_54%),radial-gradient(circle_at_20%_78%,rgba(255,87,0,0.14),transparent_56%),linear-gradient(155deg,#fff6e6_0%,#f1dcc0_55%,#e4c7a3_100%)]',
  // Video 3: Crisp fresh milk pour & sky clarity
  sky: 'bg-[radial-gradient(circle_at_68%_22%,rgba(255,255,255,0.92),transparent_50%),radial-gradient(circle_at_25%_82%,rgba(197,236,255,0.95),transparent_58%),linear-gradient(160deg,#eef8ff_0%,#c5ecff_58%,#9ed7f5_100%)]',
  // Video 4: Premium Amarklor Violet product reveal
  violet: 'bg-[radial-gradient(circle_at_35%_35%,rgba(255,87,0,0.22),transparent_52%),radial-gradient(circle_at_80%_75%,rgba(197,236,255,0.14),transparent_54%),linear-gradient(165deg,#540d91_0%,#2a0749_68%,#19042c_100%)]',
};

const SCRIM_STYLES = {
  darkBottom:
    'bg-gradient-to-t from-[#120220]/85 via-[#19042c]/35 to-transparent',
  lightLeft:
    'bg-gradient-to-r from-[#fffdf9]/85 via-[#fffdf9]/45 to-transparent',
  lightRight:
    'bg-gradient-to-l from-[#fffdf9]/85 via-[#fffdf9]/45 to-transparent',
  violetRight:
    'bg-gradient-to-l from-[#19042c]/88 via-[#2a0749]/55 to-transparent',
};

/**
 * Full-bleed background stage prepared for future HTML5 <video> elements.
 * Supports subtle desktop-only parallax that will carry over cleanly to <video>.
 */
export default function VideoStage({
  slot,
  label,
  tone = 'dawn',
  scrim = 'darkBottom',
  labelTone = 'light',
  showLabel = true,
  parallax = true,
}) {
  const layerRef = useRef(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el || !parallax) return undefined;

    const triggerEl = el.parentElement;
    if (!triggerEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { yPercent: -4, scale: 1.08 },
        {
          yPercent: 4,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [parallax]);

  const backdropClass = STAGE_BACKDROPS[tone] || STAGE_BACKDROPS.dawn;
  const scrimClass = SCRIM_STYLES[scrim] || SCRIM_STYLES.darkBottom;
  const pillClass =
    labelTone === 'dark'
      ? 'text-violet-ink/65 border-amarklor-violet/20 bg-[#fffdf9]/70'
      : 'text-gold/75 border-gold/20 bg-[#120220]/45';

  return (
    <>
      {/* Video-ready cover layer */}
      <div
        ref={layerRef}
        data-video-slot={slot}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full will-change-transform ${backdropClass}`}
      >
        {/* Future HTML5 <video className="h-full w-full object-cover" muted playsInline /> mounts here */}
      </div>

      {/* Contrast scrim for legible overlay typography */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${scrimClass}`}
      />

      {/* Subtle stage identifier */}
      {showLabel && (
        <div className="pointer-events-none absolute bottom-6 right-6 z-10 hidden sm:block">
          <span
            className={`inline-block border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] backdrop-blur-xs ${pillClass}`}
          >
            {label}
          </span>
        </div>
      )}
    </>
  );
}

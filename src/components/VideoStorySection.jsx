import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import StoryVideo from './StoryVideo';

export default function VideoStorySection({
  id,
  eyebrow,
  headline,
  supportingCopy,
  asset,
  motionStyle,
}) {
  const root = useRef(null);

  useGSAP(
    () => {
      const section = root.current;
      const media = section.querySelector('.film-panel__media');
      const frame = section.querySelector('[data-film-frame]');
      const copy = section.querySelector('.film-panel__copy');
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: '(min-width: 960px) and (min-height: 600px) and (pointer: fine)',
          motion: '(prefers-reduced-motion: no-preference)',
        },
        ({ conditions }) => {
          if (!conditions.motion) return;
          const tracking = motionStyle === 'tracking';
          const large = conditions.desktop;

          const mask = tracking ? 'inset(0% 14% 0% 0%)' : 'inset(6% 3% 0% 3%)';
          gsap
            .timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: large ? 'top 15%' : 'top 50%',
                scrub: 0.25,
              },
            })
            .fromTo(frame, { clipPath: mask }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.65 }, 0)
            .fromTo(
              copy.children,
              { y: large ? 28 : 14, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.45, stagger: 0.08 },
              0.3
            );

          gsap.fromTo(
            media,
            {
              scale: large ? 1.09 : 1.03,
              xPercent: tracking && large ? -2.5 : 0,
              yPercent: tracking ? 0 : -2.5,
            },
            {
              scale: large ? 1.02 : 1.0,
              xPercent: tracking && large ? 2.5 : 0,
              yPercent: tracking ? 0 : 2.5,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: large ? 'top -70%' : 'bottom top',
                scrub: 0.35,
              },
            }
          );

          if (large) {
            gsap.fromTo(
              copy,
              { yPercent: 12 },
              {
                yPercent: -10,
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.35,
                },
              }
            );
          }
        }
      );

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id={id}
      data-film-scene
      aria-labelledby={`${id}-title`}
      className="film-panel relative bg-[#120d16] text-[#fffaf0]"
    >
      <div className="film-panel__stage relative min-h-[82svh] overflow-hidden lg:min-h-[100svh]">
        <div data-film-frame className="film-panel__frame absolute inset-0">
          <div className="film-panel__media absolute inset-0 will-change-transform">
            <StoryVideo asset={asset} />
          </div>
          {/* Bottom-left negative space scrim keeping main video subject unobstructed */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(12deg, rgba(16, 11, 20, 0.78) 0%, rgba(16, 11, 20, 0.42) 38%, rgba(16, 11, 20, 0.05) 75%)',
            }}
          />
        </div>

        <div className="film-panel__copy relative z-10 mx-auto flex min-h-[82svh] w-full max-w-[1600px] flex-col justify-end px-6 py-12 sm:px-10 sm:py-16 lg:min-h-[100svh] lg:px-16 lg:py-20">
          <p className="story-eyebrow text-[#ff8c4a]">{eyebrow}</p>
          <h2
            id={`${id}-title`}
            className="mt-3 max-w-2xl font-display text-[clamp(2.35rem,4.8vw,4.6rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#fffaf0]"
          >
            {headline}
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#fff1d6]/90 sm:text-lg">
            {supportingCopy}
          </p>
        </div>
      </div>
    </section>
  );
}

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function FamilySection() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);
  const copyRef = useRef(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      const photo = photoRef.current;
      const copy = copyRef.current;
      if (!root || !photo || !copy) return;

      const mm = gsap.matchMedia(root);

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          photo,
          { scale: 1.09, yPercent: -4 },
          {
            scale: 1.01,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.35,
            },
          }
        );

        gsap.fromTo(
          copy,
          { yPercent: 10 },
          {
            yPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.35,
            },
          }
        );

        gsap.fromTo(
          copy.querySelectorAll('[data-family-reveal]'),
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: copy,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="story"
      ref={sectionRef}
      aria-labelledby="story-title"
      className="relative overflow-hidden bg-[#fff1d6] text-[#19042c]"
    >
      <div className="mx-auto grid w-full max-w-[1680px] grid-cols-1 items-stretch lg:grid-cols-12">
        <div
          ref={copyRef}
          className="order-2 flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-16 lg:order-1 lg:col-span-5 lg:py-24 lg:pl-16 lg:pr-8 xl:pl-24"
        >
          <p
            data-family-reveal
            className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-[#b33d00]"
          >
            EVERYDAY ARANYA
          </p>

          <h2
            id="story-title"
            data-family-reveal
            className="font-display text-[clamp(2.25rem,4.2vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#19042c]"
          >
            Made for{' '}
            <em className="block not-italic text-[#b33d00]">Everyday Moments.</em>
          </h2>

          <p
            data-family-reveal
            className="mt-5 max-w-md text-base leading-relaxed text-[#4b3a5a] sm:text-lg"
          >
            From wholesome breakfasts to everyday family moments, Aranya is part of the journey.
          </p>
        </div>

        <div className="relative order-1 min-h-[280px] overflow-hidden sm:min-h-[360px] lg:order-2 lg:col-span-7 lg:min-h-[540px]">
          <img
            ref={photoRef}
            src="/home/everyday.webp"
            srcSet="/home/everyday-small.webp 768w, /home/everyday.webp 1280w"
            sizes="(max-width: 1023px) 100vw, 58vw"
            width={1280}
            height={853}
            loading="lazy"
            decoding="async"
            alt="A family enjoying breakfast together at home with milk and curd on the table"
            className="h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-[-1px] hidden w-28 lg:block"
            style={{
              background: 'linear-gradient(to right, #fff1d6 12%, transparent 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-16 lg:hidden"
            style={{
              background: 'linear-gradient(to top, #fff1d6 14%, transparent 100%)',
            }}
          />
        </div>
      </div>

    </section>
  );
}

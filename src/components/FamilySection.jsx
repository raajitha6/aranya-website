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
          { scale: 1.1, yPercent: -5 },
          {
            scale: 1.0,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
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
              scrub: 0.6,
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

  const everydayCards = [
    {
      title: 'For Growing Families',
      src: '/home/everyday-small.webp',
      alt: 'Family sharing fresh milk at breakfast',
      objectPosition: 'object-center',
    },
    {
      title: 'For Healthier Routines',
      src: '/home/cow.webp',
      alt: 'Aranya A2 Cow Milk in everyday morning routines',
      objectPosition: 'object-center',
    },
    {
      title: 'For a Happier Home',
      src: '/home/everyday.webp',
      alt: 'Family enjoying wholesome meals together with Aranya dairy',
      objectPosition: 'object-right',
    },
  ];

  return (
    <section
      id="story"
      ref={sectionRef}
      aria-labelledby="story-title"
      className="relative overflow-hidden bg-[#fffbf4] pt-10 pb-20 text-[#19042c] sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto grid w-full max-w-[1520px] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-14">
        {/* Left: Editorial Copy */}
        <div
          ref={copyRef}
          className="flex flex-col justify-center lg:col-span-4"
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
            className="font-display text-[clamp(2.1rem,3.6vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#19042c]"
          >
            A Part of Your{' '}
            <em className="block not-italic text-[#540d91]">Everyday Goodness.</em>
          </h2>

          <p
            data-family-reveal
            className="mt-4 max-w-md text-sm leading-relaxed text-[#4b3a5a] sm:text-base"
          >
            From your morning cup to your family&apos;s favourite recipes, Aranya is crafted to bring wholesome goodness to your table.
          </p>
        </div>

        {/* Right: 3 Rounded Photo Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8 lg:gap-5">
          {everydayCards.map((card, index) => (
            <div
              key={card.title}
              data-family-reveal
              className="group relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#19042c] shadow-[0_14px_34px_rgba(25,4,44,0.12)] sm:aspect-[4/4.4]"
            >
              <img
                ref={index === 0 ? photoRef : undefined}
                src={card.src}
                width={640}
                height={704}
                loading="lazy"
                decoding="async"
                alt={card.alt}
                className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${card.objectPosition}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(25,4,44,0.86) 0%, rgba(25,4,44,0.22) 48%, transparent 100%)',
                }}
              />
              <p className="absolute inset-x-0 bottom-0 p-4 font-display text-lg font-bold leading-snug text-[#fffaf0] sm:p-5 sm:text-xl">
                {card.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

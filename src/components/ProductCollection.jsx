import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AranyaMilkShowcase from './ui/aranya-milk-showcase';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export default function ProductCollection() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia(root);

      mm.add(
        {
          desktop: '(min-width: 960px) and (prefers-reduced-motion: no-preference)',
          motion: '(prefers-reduced-motion: no-preference)',
        },
        ({ conditions }) => {
          if (!conditions.motion) return;

          // Stage 1: Editorial entrance
          gsap.fromTo(
            root.querySelectorAll('[data-products-reveal]'),
            { y: 24, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.72,
              stagger: 0.08,
              ease: 'power2.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: root,
                start: 'top 78%',
                once: true,
              },
            }
          );

          if (conditions.desktop) {
            // Layer 1: Authentic product packaging depth
            gsap.fromTo(
              root.querySelector('[data-parallax-product]'),
              { yPercent: 8, scale: 0.96 },
              {
                yPercent: -8,
                scale: 1.03,
                ease: 'none',
                scrollTrigger: {
                  trigger: root,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.4,
                },
              }
            );

            // Layer 2: Animated vessel & liquid (distinct speed for 3D separation)
            gsap.fromTo(
              root.querySelector('[data-parallax-vessel]'),
              { yPercent: 14 },
              {
                yPercent: -14,
                ease: 'none',
                scrollTrigger: {
                  trigger: root,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.4,
                },
              }
            );

            // Layer 3: Editorial copy & selector column
            gsap.fromTo(
              root.querySelector('[data-parallax-copy]'),
              { yPercent: 6 },
              {
                yPercent: -6,
                ease: 'none',
                scrollTrigger: {
                  trigger: root,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.4,
                },
              }
            );

            // Layer 4: Subtle Amarklor Violet atmospheric glow
            gsap.fromTo(
              root.querySelector('[data-parallax-atmosphere]'),
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: 'none',
                scrollTrigger: {
                  trigger: root,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.5,
                },
              }
            );
          }
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="products"
      ref={sectionRef}
      aria-labelledby="products-title"
      className="relative overflow-hidden bg-[#2a0749] text-[#fff1d6]"
    >
      {/* Layer 4: Subtle Amarklor Violet atmospheric radial lighting */}
      <div
        data-parallax-atmosphere
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-10%] will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse at 68% 45%, rgba(84, 13, 145, 0.92) 0%, rgba(42, 7, 73, 0.72) 55%, rgba(25, 4, 44, 0.95) 100%)',
        }}
      />

      <AranyaMilkShowcase />
    </section>
  );
}

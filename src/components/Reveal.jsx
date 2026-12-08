import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Lightweight editorial reveal that animates in on scroll down
 * and reverses cleanly on scroll up, simplifying on mobile and
 * disabling automatically when prefers-reduced-motion is active.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  scale = 1,
  className = '',
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { mobile } = context.conditions;

        gsap.fromTo(
          el,
          {
            opacity: 0,
            y: mobile ? Math.min(y, 14) : y,
            scale: mobile ? 1 : scale,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: mobile ? 0.55 : 0.75,
            delay: mobile ? 0 : delay,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, [delay, y, scale]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

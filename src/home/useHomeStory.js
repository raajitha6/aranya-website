import { useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function useHomeStory(root) {
  const [active, setActive] = useState('home');

  useGSAP(() => {
    const sections = [...root.current.querySelectorAll('[data-chapter]')];
    const updateChapter = () => {
      const readingLine = window.innerHeight * 0.42;
      const atEnd = ScrollTrigger.maxScroll(window) - window.scrollY < 2;
      const current = atEnd ? sections.at(-1) : sections.findLast((section) => section.getBoundingClientRect().top <= readingLine);
      setActive(current?.id ?? sections[0].id);
    };
    const media = gsap.matchMedia(root.current);
    media.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 1050px)' }, ({ conditions }) => {
      const { motion, desktop } = conditions;
      if (!motion) return;

      gsap.from('[data-hero-image]', { scale: 1.065, duration: 1.65, ease: 'power2.out', clearProps: 'transform' });
      gsap.from('[data-hero-line]', { y: 14, duration: 0.85, stagger: 0.08, ease: 'power3.out' });

      root.current.querySelectorAll('[data-copy]').forEach((copy) => {
        gsap.from(copy, {
          y: desktop ? 30 : 12, opacity: 0.83, duration: 0.72, ease: 'power2.out',
          scrollTrigger: { trigger: copy, start: 'top 88%', once: true },
        });
      });
      root.current.querySelectorAll('[data-scene]').forEach((scene) => {
        const frame = scene.querySelector('[data-image-frame]');
        const image = frame.querySelector('img');
        gsap.fromTo(image, { scale: desktop ? 1.16 : 1.05, yPercent: desktop ? -5 : 0 }, {
          scale: desktop ? 1.06 : 1.02, yPercent: desktop ? 3 : 0, ease: 'none',
          scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        });
        gsap.from(frame, {
          clipPath: 'inset(0 0 9% 0)', duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: scene, start: 'top 85%', once: true },
        });
      });
      if (desktop) {
        const process = root.current.querySelector('#process');
        gsap.timeline({
          scrollTrigger: {
            trigger: process, start: 'top top', end: '+=190', scrub: true,
            pin: true, invalidateOnRefresh: true,
          },
        })
          .fromTo(process.querySelector('[data-image-frame]'), { xPercent: 0 }, { xPercent: -3, ease: 'none' }, 0)
          .fromTo(process.querySelector('[data-process-label]'), { y: 10 }, { y: 0, ease: 'none' }, 0);
      }
    });

    ScrollTrigger.create({
      start: 0, end: 'max', onUpdate: updateChapter, onRefresh: updateChapter,
    });
    updateChapter();
    return () => media.revert();
  }, { scope: root });

  return active;
}

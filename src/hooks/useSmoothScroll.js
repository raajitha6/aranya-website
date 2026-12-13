import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { registerLenisInstance } from '../utils/scrollNavigation';

export function useSmoothScroll(enabled) {
  useEffect(() => {
    if (!enabled) return;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let disconnect;

    const sync = () => {
      disconnect?.();
      disconnect = undefined;
      if (!motion.matches) return;

      const lenis = new Lenis({
        smoothWheel: true,
        lerp: 0.085,
        wheelMultiplier: 0.95,
      });
      const tick = (time) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      registerLenisInstance(lenis);

      disconnect = () => {
        registerLenisInstance(null);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    };

    motion.addEventListener('change', sync);
    sync();
    return () => {
      motion.removeEventListener('change', sync);
      disconnect?.();
    };
  }, [enabled]);
}


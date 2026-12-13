import 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type LenisInstance = {
  scrollTo: (
    target: number,
    options: { duration?: number; immediate?: boolean; onComplete?: () => void }
  ) => void;
};

let activeLenis: LenisInstance | null = null;

export function registerLenisInstance(instance: LenisInstance | null): void {
  activeLenis = instance;
}

export function compensateIntroCollapse(deltaPx: number): void {
  const nextY = Math.max(0, window.scrollY - deltaPx);
  window.scrollTo({ top: nextY, behavior: 'instant' as ScrollBehavior });
  if (activeLenis) {
    activeLenis.scrollTo(nextY, { immediate: true });
  }
  ScrollTrigger.refresh();
}

export function scrollToSection(
  href: string,
  { immediate = false, focus = true }: { immediate?: boolean; focus?: boolean } = {}
): void {
  const id = href.slice(1);
  const introIndices: Record<string, number> = {
    hero: 0,
    farm: 1,
    transport: 2,
    receiving: 3,
    process: 4,
  };

  const tiltTrack = document.querySelector<HTMLElement>('[data-tilt-track]');
  const track = document.querySelector<HTMLElement>('.video-intro-track');
  const resolvedId = id in introIndices && !track && !tiltTrack ? 'hero' : id;
  const finalTarget = document.getElementById(resolvedId);
  if (!finalTarget) return;

  const tiltIndexAttr = finalTarget.dataset.tiltIndex;
  const beatProgress = finalTarget.dataset.beatProgress;
  const stage = finalTarget.closest<HTMLElement>('.factory__stage');
  const anchor = stage ?? finalTarget;
  const factory = ScrollTrigger.getById('factory-tour');
  const pinned = beatProgress !== undefined && factory && factory.end > factory.start;
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let destination: number;
  if (tiltTrack && tiltIndexAttr !== undefined) {
    const tiltCards = tiltTrack.querySelectorAll('[data-tilt-index]').length;
    const tiltTop = tiltTrack.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(0, tiltTrack.offsetHeight - window.innerHeight);
    destination = tiltTop + (tiltCards > 1 ? (Number(tiltIndexAttr) / (tiltCards - 1)) * travel : 0);
  } else if (id in introIndices && track && !isReduced) {
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(0, track.offsetHeight - window.innerHeight);
    destination = trackTop + (introIndices[id] / 4) * travel;
  } else if (pinned) {
    destination = factory.start + Number(beatProgress) * (factory.end - factory.start);
  } else {
    destination = resolvedId === 'hero' ? 0 : Math.max(0, anchor.getBoundingClientRect().top + window.scrollY - 80);
  }

  const moveFocus = () => {
    if (stage && beatProgress !== undefined) {
      stage.dispatchEvent(new CustomEvent('factory-navigate', { detail: Number(finalTarget.dataset.factoryBeat) }));
    }
    if (!focus) return;
    requestAnimationFrame(() => {
      const heading = finalTarget.matches('article')
        ? finalTarget.querySelector<HTMLElement>('h3')
        : finalTarget.querySelector<HTMLElement>('h1, h2');
      const element = heading ?? finalTarget;
      element.tabIndex = -1;
      element.focus({ preventScroll: true });
    });
  };

  const hash = `#${id}`;
  if (window.location.hash !== hash) window.history.pushState(null, '', hash);
  if (activeLenis && !immediate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    activeLenis.scrollTo(destination, { duration: 0.95, onComplete: moveFocus });
  } else {
    window.scrollTo({ top: destination, behavior: 'instant' });
    ScrollTrigger.update();
    moveFocus();
  }
}


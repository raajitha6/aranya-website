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

  const track = document.querySelector<HTMLElement>('.video-intro-track');
  const resolvedId = id in introIndices && !track ? 'hero' : id;
  const target = document.getElementById(resolvedId);
  if (!target) return;

  const beatProgress = target.dataset.beatProgress;
  const stage = target.closest<HTMLElement>('.factory__stage');
  const anchor = stage ?? target;
  const factory = ScrollTrigger.getById('factory-tour');
  const pinned = beatProgress !== undefined && factory && factory.end > factory.start;
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let destination: number;
  if (id in introIndices && track && !isReduced) {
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
      stage.dispatchEvent(new CustomEvent('factory-navigate', { detail: Number(target.dataset.factoryBeat) }));
    }
    if (!focus) return;
    requestAnimationFrame(() => {
      const heading = target.matches('article')
        ? target.querySelector<HTMLElement>('h3')
        : target.querySelector<HTMLElement>('h1, h2');
      const element = heading ?? target;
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


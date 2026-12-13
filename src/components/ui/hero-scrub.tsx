'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 300;

export interface HeroScrubProps {
  onComplete: () => void;
}

export function HeroScrub({ onComplete }: HeroScrubProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const logoOverlayRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const targetFrameRef = useRef(0);
  const drawnFrameRef = useRef(-1);
  const completedOnceRef = useRef(false);
  const logoDismissedRef = useRef(false);

  const [isReducedMotion, setIsReducedMotion] = useState(false);

  const frameUrl = useCallback(
    (index: number) => `/story/hero-frames/frame-${String(index + 1).padStart(4, '0')}.webp`,
    []
  );

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setIsReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Draw cover-fitted frame to Canvas without blank flashes
  const drawFrame = useCallback((index: number, force = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const images = imagesRef.current;
    let img = images[index];

    // Fallback to nearest loaded frame so canvas is never blank
    if (!img || !img.complete || img.naturalWidth === 0) {
      let fallback: HTMLImageElement | null = null;
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        const left = index - d;
        const right = index + d;
        if (left >= 0) {
          const cand = images[left];
          if (cand && cand.complete && cand.naturalWidth > 0) {
            fallback = cand;
            break;
          }
        }
        if (right < TOTAL_FRAMES) {
          const cand = images[right];
          if (cand && cand.complete && cand.naturalWidth > 0) {
            fallback = cand;
            break;
          }
        }
      }
      if (!fallback) return;
      img = fallback;
    }

    if (!force && drawnFrameRef.current === index && img === images[index]) return;

    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;

    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) * 0.5;
    const dy = (ch - dh) * 0.5;

    ctx.drawImage(img, dx, dy, dw, dh);
    drawnFrameRef.current = index;
  }, []);

  // Keep canvas DPR-sharp on resize
  useEffect(() => {
    const canvas = canvasRef.current;
    const card = cardRef.current;
    if (!canvas || !card) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = card.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        drawFrame(targetFrameRef.current, true);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(card);
    window.addEventListener('resize', resize, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [drawFrame]);

  // Progressive image preloading (keyframes + opening burst first, then batched background load)
  useEffect(() => {
    let cancelled = false;
    const images = imagesRef.current;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;

    const loadIndex = (idx: number): Promise<void> => {
      if (cancelled || idx < 0 || idx >= TOTAL_FRAMES || images[idx]) {
        return Promise.resolve();
      }
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (cancelled) return;
          if (idx === 0 || idx === targetFrameRef.current) {
            drawFrame(targetFrameRef.current, true);
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = frameUrl(idx);
        images[idx] = img;
      });
    };

    const preloadSequence = async () => {
      // 1. Immediate frame 0 + keyframes every 15 frames + opening burst (0..18)
      const priority: number[] = [0];
      for (let i = 1; i <= 18; i++) priority.push(i);
      for (let i = 15; i < TOTAL_FRAMES; i += 15) {
        if (!priority.includes(i)) priority.push(i);
      }
      await Promise.all(priority.map(loadIndex));
      if (cancelled) return;

      // 2. Remaining frames in small non-blocking batches (even frames first on mobile)
      const remaining: number[] = [];
      const stride = isMobile ? 2 : 1;
      for (let i = 0; i < TOTAL_FRAMES; i += stride) {
        if (!images[i]) remaining.push(i);
      }
      if (isMobile) {
        for (let i = 1; i < TOTAL_FRAMES; i += 2) {
          if (!images[i]) remaining.push(i);
        }
      }

      const batchSize = isMobile ? 6 : 10;
      for (let i = 0; i < remaining.length; i += batchSize) {
        if (cancelled) return;
        await Promise.all(remaining.slice(i, i + batchSize).map(loadIndex));
      }
    };

    preloadSequence();

    return () => {
      cancelled = true;
    };
  }, [drawFrame, frameUrl]);

  // Animation loop: render only when target frame changes
  useEffect(() => {
    if (isReducedMotion) {
      drawFrame(0, true);
      return;
    }

    let rafId = 0;
    const tick = () => {
      if (drawnFrameRef.current !== targetFrameRef.current) {
        drawFrame(targetFrameRef.current);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [drawFrame, isReducedMotion]);

  // GSAP intro logo reveal + ScrollTrigger 300-frame scrub & card expansion
  useGSAP(
    () => {
      if (isReducedMotion) return;
      const track = trackRef.current;
      const card = cardRef.current;
      const copy = copyRef.current;
      if (!track || !card || !copy) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Initial centered compact composition while logo plays
        gsap.set(card, { scale: 0.78, borderRadius: '24px' });
        gsap.set(copy, { opacity: 0, y: 24 });

        const introTl = gsap.timeline({
          onComplete: () => {
            logoDismissedRef.current = true;
          },
        });

        if (logoOverlayRef.current) {
          introTl
            .fromTo(
              logoOverlayRef.current,
              { opacity: 0, scale: 0.95 },
              { opacity: 1, scale: 1, duration: 1.0, ease: 'power2.out' }
            )
            .to(logoOverlayRef.current, { opacity: 1, duration: 1.1 })
            .to(logoOverlayRef.current, { opacity: 0, scale: 1.04, duration: 0.85, ease: 'power2.inOut' });
        }

        introTl.to(copy, { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' }, '-=0.2');
        if (scrollCueRef.current) {
          introTl.fromTo(
            scrollCueRef.current,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
            '<'
          );
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: track,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              const nextFrame = Math.min(
                TOTAL_FRAMES - 1,
                Math.max(0, Math.round(p * (TOTAL_FRAMES - 1)))
              );
              targetFrameRef.current = nextFrame;

              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
              }

              if (p > 0.015 && !logoDismissedRef.current) {
                logoDismissedRef.current = true;
                introTl.kill();
                if (logoOverlayRef.current) {
                  gsap.to(logoOverlayRef.current, { opacity: 0, duration: 0.2 });
                }
                if (p < 0.12) {
                  gsap.to(copy, { opacity: 1, y: 0, duration: 0.25 });
                }
              }
              if (scrollCueRef.current) {
                scrollCueRef.current.style.opacity = p > 0.06 ? '0' : '';
              }
            },
            onLeave: (self) => {
              if (
                completedOnceRef.current ||
                self.scroll() < 100 ||
                track.offsetHeight < window.innerHeight * 2
              ) {
                return;
              }
              completedOnceRef.current = true;
              onComplete();
            },
          },
        });

        // Expand compact factory canvas card -> full-screen immersive view
        tl.to(card, { scale: 1, borderRadius: '0px', ease: 'power2.out', duration: 0.28 }, 0);
        // Move opening typography away smoothly as factory enters
        tl.to(copy, { y: -90, opacity: 0, ease: 'power1.in', duration: 0.22 }, 0.04);
        // Scrub room for remaining frames + gentle fade into permanent homepage
        tl.to({}, { duration: 0.65 }, 0.28);
        tl.to(card, { opacity: 0.15, ease: 'none', duration: 0.07 }, 0.93);
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [isReducedMotion, onComplete] }
  );

  // Reduced-motion fallback: static Frame 0 + clear button to continue to homepage
  if (isReducedMotion) {
    return (
      <section
        aria-label="Aranya Dairy opening"
        className="relative flex min-h-[100dvh] w-full flex-col justify-end overflow-hidden bg-[#0b100c]"
      >
        <div ref={cardRef} className="absolute inset-0 h-full w-full">
          <canvas ref={canvasRef} className="h-full w-full block" />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.28) 55%, rgba(0, 0, 0, 0.2) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-16 sm:px-10 lg:px-16">
          <img src="/home/aranya-logo.webp" alt="Aranya" className="mb-6 h-12 w-auto sm:h-14" />
          <h1 className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-bold leading-[1.04] text-[#fffaf0]">
            A Journey Begins Here.
          </h1>
          <p className="mt-4 max-w-xl text-base text-[#fffaf0]/88 sm:text-lg">
            Discover the care, people and process behind every drop of Aranya.
          </p>
          <button
            type="button"
            onClick={onComplete}
            className="mt-7 inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-[#ff5700] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#e14d00]"
          >
            <span>Enter Aranya</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full bg-[#0b100c]">
      <section
        ref={trackRef}
        aria-label="Aranya factory scroll-controlled cinematic opening"
        className="hero-scrub-track relative h-[320dvh] w-full bg-[#0b100c] md:h-[420dvh]"
      >
        <div className="sticky top-0 flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#0b100c]">
          {/* Centered Aranya Logo Reveal */}
          <div
            ref={logoOverlayRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center opacity-0"
          >
            <img
              src="/home/aranya-logo.webp"
              alt="Aranya"
              className="h-16 w-auto drop-shadow-[0_12px_40px_rgba(0,0,0,0.75)] sm:h-24"
            />
          </div>

          {/* Dynamic Scaling Canvas Stage */}
          <div
            ref={cardRef}
            className="relative h-full w-full overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.65)] will-change-transform"
          >
            <canvas ref={canvasRef} className="block h-full w-full" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(0, 0, 0, 0.62) 0%, rgba(0, 0, 0, 0.16) 46%, transparent 72%)',
              }}
            />
          </div>

          {/* Opening Editorial Typography */}
          <div
            ref={copyRef}
            className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1600px] flex-col justify-end px-6 pb-16 opacity-0 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24 will-change-transform"
          >
            <div className="max-w-2xl">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#ff8c4a]">
                THE ARANYA JOURNEY
              </p>
              <h1 className="font-display text-[clamp(2.35rem,5.2vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.025em] text-[#fffaf0] drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)]">
                A Journey Begins Here.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#fffaf0]/88 sm:text-lg">
                Discover the care, people and process behind every drop of Aranya.
              </p>
            </div>
          </div>

          {/* Subtle Scroll Cue + Progress Line */}
          <div
            ref={scrollCueRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 opacity-0"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#fffaf0]/80">
              Scroll to enter
            </span>
            <ChevronDown className="h-4 w-4 animate-bounce text-[#ff8c4a]" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[3px] bg-white/10"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[#ff5700]"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </section>

      {/* Extra 100dvh scroll runway so onLeave triggers cleanly after Frame 300 */}
      <div aria-hidden="true" className="h-[100dvh] w-full bg-[#0b100c]" />
    </div>
  );
}

export default HeroScrub;

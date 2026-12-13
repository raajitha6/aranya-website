'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 25;

type DecodedFrame = ImageBitmap | HTMLImageElement;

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

  const framesRef = useRef<(DecodedFrame | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const targetFloatRef = useRef(0);
  const renderFloatRef = useRef(-1);
  const completedOnceRef = useRef(false);
  const logoDismissedRef = useRef(false);

  const [isReducedMotion, setIsReducedMotion] = useState(false);

  const frameUrl = useCallback(
    (index: number) => `/story/to-frames/frame-${String(index + 1).padStart(3, '0')}.webp`,
    []
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setIsReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const isFrameReady = (frame: DecodedFrame | null): frame is DecodedFrame => {
    if (!frame) return false;
    if (typeof ImageBitmap !== 'undefined' && frame instanceof ImageBitmap) {
      return frame.width > 0;
    }
    return (frame as HTMLImageElement).complete && (frame as HTMLImageElement).naturalWidth > 0;
  };

  const getNearestReady = useCallback((index: number): DecodedFrame | null => {
    const frames = framesRef.current;
    const direct = frames[index];
    if (isFrameReady(direct)) return direct;
    for (let d = 1; d < TOTAL_FRAMES; d++) {
      const left = index - d;
      if (left >= 0 && isFrameReady(frames[left])) return frames[left];
      const right = index + d;
      if (right < TOTAL_FRAMES && isFrameReady(frames[right])) return frames[right];
    }
    return null;
  }, []);

  // Draw sub-frame interpolated blend between floor(floatIdx) and ceil(floatIdx)
  const drawBlendedFrame = useCallback(
    (floatIdx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const cw = canvas.width;
      const ch = canvas.height;
      if (cw === 0 || ch === 0) return;

      const clamped = Math.min(TOTAL_FRAMES - 1, Math.max(0, floatIdx));
      const baseIdx = Math.floor(clamped);
      const nextIdx = Math.min(TOTAL_FRAMES - 1, baseIdx + 1);
      const blend = clamped - baseIdx;

      const baseFrame = getNearestReady(baseIdx);
      if (!baseFrame) return;

      const drawCover = (frame: DecodedFrame, alpha: number) => {
        const iw =
          typeof ImageBitmap !== 'undefined' && frame instanceof ImageBitmap
            ? frame.width
            : (frame as HTMLImageElement).naturalWidth;
        const ih =
          typeof ImageBitmap !== 'undefined' && frame instanceof ImageBitmap
            ? frame.height
            : (frame as HTMLImageElement).naturalHeight;
        if (!iw || !ih) return;

        const scale = Math.max(cw / iw, ch / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        const dx = (cw - dw) * 0.5;
        const dy = (ch - dh) * 0.5;

        ctx.globalAlpha = alpha;
        ctx.drawImage(frame, dx, dy, dw, dh);
      };

      drawCover(baseFrame, 1);

      if (blend > 0.01 && nextIdx !== baseIdx) {
        const nextFrame = framesRef.current[nextIdx];
        if (isFrameReady(nextFrame)) {
          drawCover(nextFrame, blend);
        }
      }

      ctx.globalAlpha = 1;
    },
    [getNearestReady]
  );

  // Keep canvas DPR-sharp without over-allocating GPU fill rate
  useEffect(() => {
    const canvas = canvasRef.current;
    const card = cardRef.current;
    if (!canvas || !card) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = card.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        drawBlendedFrame(Math.max(0, targetFloatRef.current));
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
  }, [drawBlendedFrame]);

  // Pre-decode all 25 frames into ImageBitmaps for zero-hitch GPU blitting
  useEffect(() => {
    let cancelled = false;
    const frames = framesRef.current;

    const loadIndex = async (idx: number) => {
      if (cancelled || idx < 0 || idx >= TOTAL_FRAMES || frames[idx]) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = frameUrl(idx);

      try {
        await img.decode();
      } catch {
        if (!img.complete || img.naturalWidth === 0) return;
      }
      if (cancelled) return;

      if (typeof createImageBitmap === 'function') {
        try {
          const bitmap = await createImageBitmap(img);
          if (cancelled) {
            bitmap.close();
            return;
          }
          frames[idx] = bitmap;
        } catch {
          frames[idx] = img;
        }
      } else {
        frames[idx] = img;
      }

      if (idx === 0 || Math.abs(idx - targetFloatRef.current) < 1.5) {
        drawBlendedFrame(Math.max(0, targetFloatRef.current));
      }
    };

    const preloadSequence = async () => {
      const priority = [0, 1, 2, 3, 4, 5, 10, 15, 20, TOTAL_FRAMES - 1];
      await Promise.all(priority.map(loadIndex));
      if (cancelled) return;

      const remaining: number[] = [];
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        if (!frames[i]) remaining.push(i);
      }

      const batchSize = 5;
      for (let i = 0; i < remaining.length; i += batchSize) {
        if (cancelled) return;
        await Promise.all(remaining.slice(i, i + batchSize).map(loadIndex));
      }
    };

    preloadSequence();

    return () => {
      cancelled = true;
      frames.forEach((f, idx) => {
        if (typeof ImageBitmap !== 'undefined' && f instanceof ImageBitmap) {
          f.close();
        }
        frames[idx] = null;
      });
    };
  }, [drawBlendedFrame, frameUrl]);

  // Silky time-based frame smoothing + sub-frame blending loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const target = targetFloatRef.current;
      if (renderFloatRef.current < 0) {
        renderFloatRef.current = target;
        drawBlendedFrame(renderFloatRef.current);
      } else {
        const diff = target - renderFloatRef.current;
        if (Math.abs(diff) > 0.002) {
          const alpha = isReducedMotion ? 1 : 1 - Math.exp(-16 * dt);
          renderFloatRef.current += diff * alpha;
          if (Math.abs(target - renderFloatRef.current) <= 0.002) {
            renderFloatRef.current = target;
          }
          drawBlendedFrame(renderFloatRef.current);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [drawBlendedFrame, isReducedMotion]);

  // GSAP intro logo reveal + ScrollTrigger 25-frame scrub
  useGSAP(
    () => {
      const track = trackRef.current;
      const card = cardRef.current;
      const copy = copyRef.current;
      if (!track || !card || !copy) return;

      const ctx = gsap.context(() => {
        if (!isReducedMotion) {
          gsap.set(card, { scale: 0.84, borderRadius: '20px' });
          gsap.set(copy, { opacity: 0, y: 20 });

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
                { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' }
              )
              .to(logoOverlayRef.current, { opacity: 1, duration: 0.95 })
              .to(logoOverlayRef.current, { opacity: 0, scale: 1.03, duration: 0.75, ease: 'power2.inOut' });
          }

          introTl.to(copy, { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' }, '-=0.2');
          if (scrollCueRef.current) {
            introTl.fromTo(
              scrollCueRef.current,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
              '<'
            );
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: track,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                targetFloatRef.current = p * (TOTAL_FRAMES - 1);

                if (progressBarRef.current) {
                  progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
                }

                if (p > 0.015 && !logoDismissedRef.current) {
                  logoDismissedRef.current = true;
                  introTl.kill();
                  if (logoOverlayRef.current) {
                    gsap.to(logoOverlayRef.current, { opacity: 0, duration: 0.18 });
                  }
                  if (p < 0.12) {
                    gsap.to(copy, { opacity: 1, y: 0, duration: 0.2 });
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
                  track.offsetHeight < window.innerHeight * 1.5
                ) {
                  return;
                }
                completedOnceRef.current = true;
                onComplete();
              },
            },
          });

          tl.to(card, { scale: 1, borderRadius: '0px', ease: 'power2.out', duration: 0.25 }, 0);
          tl.to(copy, { y: -80, opacity: 0, ease: 'power1.in', duration: 0.2 }, 0.03);
          tl.to({}, { duration: 0.7 }, 0.25);
          tl.to(card, { opacity: 0.15, ease: 'none', duration: 0.05 }, 0.95);
        } else {
          gsap.set(card, { scale: 1, borderRadius: '0px', opacity: 1 });
          gsap.set(copy, { opacity: 1, y: 0 });
          if (scrollCueRef.current) {
            gsap.set(scrollCueRef.current, { opacity: 1, y: 0 });
          }

          ScrollTrigger.create({
            trigger: track,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              targetFloatRef.current = p * (TOTAL_FRAMES - 1);
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
              }
              copy.style.opacity = p > 0.12 ? '0' : '1';
              if (scrollCueRef.current) {
                scrollCueRef.current.style.opacity = p > 0.06 ? '0' : '1';
              }
            },
            onLeave: (self) => {
              if (
                completedOnceRef.current ||
                self.scroll() < 100 ||
                track.offsetHeight < window.innerHeight * 1.5
              ) {
                return;
              }
              completedOnceRef.current = true;
              onComplete();
            },
          });
        }
      });

      return () => ctx.revert();
    },
    { scope: containerRef, dependencies: [isReducedMotion, onComplete] }
  );

  return (
    <div ref={containerRef} className="relative w-full bg-[#0b100c]">
      <section
        ref={trackRef}
        aria-label="Aranya factory scroll-controlled cinematic opening"
        className="hero-scrub-track relative h-[200dvh] w-full bg-[#0b100c] md:h-[240dvh]"
      >
        <div className="sticky top-0 flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#0b100c]">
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

          <div
            ref={scrollCueRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 opacity-0"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#fffaf0]/80">
              Scroll to enter
            </span>
            <ChevronDown className={`h-4 w-4 text-[#ff8c4a] ${isReducedMotion ? '' : 'animate-bounce'}`} />
          </div>

          <button
            type="button"
            onClick={() => {
              if (completedOnceRef.current) return;
              completedOnceRef.current = true;
              onComplete();
            }}
            className="absolute bottom-5 right-5 z-30 inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#fffaf0]/30 bg-[#0b100c]/60 px-4 py-1.5 text-xs font-semibold text-[#fffaf0]/90 backdrop-blur-sm transition-colors hover:border-[#ff5700] hover:bg-[#ff5700] hover:text-white"
          >
            <span>Skip Intro</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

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

      <div aria-hidden="true" className="h-[100dvh] w-full bg-[#0b100c]" />
    </div>
  );
}

export default HeroScrub;

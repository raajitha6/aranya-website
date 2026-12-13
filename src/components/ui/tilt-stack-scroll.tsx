'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

export type TiltStackCard = {
  id?: string;
  title: string;
  /** Small line above/beside the number, e.g. "01 · THE SOURCE". */
  kicker?: string;
  description: string;
  image?: string;
  videoSrc?: string;
  poster?: string;
  objectPosition?: string;
  alt?: string;
  tags?: string[];
  cta?: string;
  href?: string;
  onCtaClick?: () => void;
  /** Tint for chip dots and CTA button. */
  accent?: string;
};

export type TiltStackScrollProps = {
  cards: TiltStackCard[];
  eyebrow?: string;
  heading?: string;
  height?: string;
  snap?: boolean;
  className?: string;
  onActiveChange?: (index: number, card: TiltStackCard) => void;
};

export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export type Pose = {
  y: number;
  scale: number;
  rx: number;
  rz: number;
  shade: number;
  opacity: number;
};

export function pose(p: number, i: number): Pose {
  const enter = i === 0 ? 1 : clamp(p - (i - 1), 0, 1);
  const depth = clamp(p - i, 0, 3);
  const e = easeOut(enter);
  return {
    y: (1 - e) * 118 - depth * 4.5,
    scale: (1 - depth * 0.065) * (0.88 + 0.12 * e),
    rx: (1 - e) * 28 - depth * 11,
    rz: (1 - e) * (i % 2 ? 6 : -6),
    shade: Math.min(depth, 2) * 0.3,
    opacity: depth > 2.6 ? clamp((3 - depth) / 0.4, 0, 1) : 1,
  };
}

export const toTransform = (q: Pose) =>
  `translate3d(0,${q.y.toFixed(3)}%,0) perspective(1400px) rotateX(${q.rx.toFixed(3)}deg) rotateZ(${q.rz.toFixed(3)}deg) scale(${q.scale.toFixed(4)})`;

export const pad2 = (n: number) => (n < 10 ? '0' : '') + n;

const SERIF = 'var(--font-display, "Playfair Display", Georgia, serif)';
const SANS = 'var(--font-sans, "Source Sans Pro", system-ui, sans-serif)';
const MONO = 'ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace';

const CSS =
  `.tss-track{position:relative;width:100%}` +
  `.tss-stage{position:sticky;top:0;display:flex;flex-direction:column;overflow:hidden;background:#19042c;color:#fffaf0;box-sizing:border-box;padding:clamp(78px,9vh,96px) 20px clamp(24px,4vh,44px)}` +
  `.tss-head{position:relative;z-index:5;width:100%;max-width:1160px;margin:0 auto 18px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px}` +
  `.tss-eyebrow{font:700 11px/1 ${SANS};letter-spacing:.24em;text-transform:uppercase;color:#ff8c4a;margin:0 0 10px}` +
  `.tss-h{font:700 clamp(28px,4.4vw,52px)/1.02 ${SERIF};letter-spacing:-.02em;margin:0;max-width:18ch;color:#fffaf0}` +
  `.tss-h span{display:inline-block}` +
  `.tss-count{flex:none;font:600 12px/1 ${MONO};letter-spacing:.12em;color:rgba(255,241,214,.68);display:flex;align-items:center;gap:12px}` +
  `.tss-count b{font-weight:700;color:#ff5700;font-size:22px;letter-spacing:0}` +
  `.tss-rail{width:90px;height:2px;border-radius:2px;background:rgba(255,241,214,.2);overflow:hidden}` +
  `.tss-rail i{display:block;height:100%;width:100%;background:#ff5700;transform-origin:0 50%;transform:scaleX(0)}` +
  `.tss-deck{position:relative;flex:1;width:100%;max-width:1160px;margin:clamp(14px,3vh,34px) auto 0;min-height:0;perspective:1400px;transform-style:preserve-3d}` +
  `.tss-card{position:absolute;inset:0;border-radius:30px;overflow:hidden;transform-origin:50% 0;will-change:transform;backface-visibility:hidden;background:#0e0418;color:#fffaf0;` +
  `box-shadow:0 1px 0 rgba(255,255,255,.16) inset,0 0 0 1px rgba(255,241,214,.08),0 50px 90px -40px rgba(8,2,16,.65),0 18px 40px -20px rgba(8,2,16,.5)}` +
  `.tss-card>img,.tss-card>video{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;transform:scale(1.04)}` +
  `.tss-card::before{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(12,4,20,.82) 0%,rgba(12,4,20,.46) 42%,rgba(12,4,20,0) 72%),linear-gradient(0deg,rgba(12,4,20,.68),rgba(12,4,20,0) 48%)}` +
  `.tss-shade{position:absolute;inset:0;z-index:4;background:#080210;opacity:0;pointer-events:none}` +
  `.tss-body{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(22px,3.4vw,44px)}` +
  `.tss-top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}` +
  `.tss-num{font:700 clamp(52px,8vw,96px)/.82 ${SERIF};letter-spacing:-.04em;color:rgba(255,250,240,.92);font-feature-settings:'lnum'}` +
  `.tss-kick{font:700 11px/1 ${SANS};letter-spacing:.18em;text-transform:uppercase;padding:9px 14px;border-radius:999px;background:rgba(25,4,44,.52);border:1px solid rgba(255,241,214,.22);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);white-space:nowrap;color:#fff1d6}` +
  `.tss-bottom{display:flex;align-items:flex-end;justify-content:space-between;gap:28px}` +
  `.tss-copy{max-width:500px}` +
  `.tss-title{font:700 clamp(30px,4.2vw,54px)/1.02 ${SERIF};letter-spacing:-.02em;margin:0 0 12px;color:#fffaf0}` +
  `.tss-desc{font:400 clamp(15px,1.35vw,18px)/1.5 ${SANS};color:rgba(255,250,240,.84);margin:0 0 16px}` +
  `.tss-tags{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}` +
  `.tss-tags li{display:flex;align-items:center;gap:7px;font:600 12px/1 ${SANS};padding:8px 12px;border-radius:999px;background:rgba(16,4,28,.45);border:1px solid rgba(255,241,214,.18);color:#fff1d6}` +
  `.tss-tags li::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--tss-accent)}` +
  `.tss-cta{display:inline-flex;align-items:center;gap:10px;font:700 14px/1 ${SANS};color:#19042c;background:var(--tss-accent);padding:14px 20px;border-radius:999px;text-decoration:none;border:0;cursor:pointer;` +
  `transition:transform .3s ease,background-color .2s ease}` +
  `.tss-cta:hover{transform:translateY(-2px)}` +
  `.tss-cta:focus-visible{outline:2px solid #fff;outline-offset:3px}` +
  `@media (max-width:640px){.tss-bottom{flex-direction:column;align-items:flex-start;gap:16px}` +
  `.tss-card::before{background:linear-gradient(0deg,rgba(12,4,20,.9) 0%,rgba(12,4,20,.55) 55%,rgba(12,4,20,.1) 100%)}.tss-desc{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.tss-head{flex-direction:column;align-items:flex-start;gap:12px}.tss-card{border-radius:22px}}` +
  `@media (prefers-reduced-motion:reduce){.tss-cta{transition:none}}`;

export default function TiltStackScroll({
  cards,
  eyebrow = 'THE ARANYA JOURNEY',
  heading = 'From our farms to your home.',
  height = '100svh',
  snap = true,
  className = '',
  onActiveChange,
}: TiltStackScrollProps) {
  const track = useRef<HTMLDivElement | null>(null);
  const els = useRef<(HTMLElement | null)[]>([]);
  const shades = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const count = useRef<HTMLElement | null>(null);
  const rail = useRef<HTMLElement | null>(null);
  const headWords = useRef<HTMLHeadingElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const n = cards.length;

  // Notify parent when active card changes
  useEffect(() => {
    if (cards[activeIndex]) {
      onActiveChange?.(activeIndex, cards[activeIndex]);
    }
  }, [activeIndex, cards, onActiveChange]);

  // Play only the active card's video; pause inactive cards
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;

      if (idx === activeIndex) {
        if (video.paused) {
          video.play().catch(() => {});
        }
      } else if (!video.paused) {
        video.pause();
      }
    });
  }, [activeIndex]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = mq.matches;
    let last = -1;
    let targetP = 0;
    let renderP = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const paint = (pVal: number) => {
      for (let i = 0; i < n; i++) {
        const el = els.current[i];
        if (!el) continue;
        const q = pose(pVal, i);
        el.style.transform = toTransform(q);
        el.style.opacity = String(q.opacity);
        const sh = shades.current[i];
        if (sh) sh.style.opacity = String(q.shade);
      }
      const idx = clamp(Math.round(pVal), 0, Math.max(0, n - 1));
      if (idx !== last) {
        last = idx;
        setActiveIndex(idx);
        if (count.current) {
          count.current.textContent = pad2(idx + 1);
        }
      }
      if (rail.current) {
        rail.current.style.transform =
          'scaleX(' + (n > 1 ? pVal / (n - 1) : 1).toFixed(4) + ')';
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const diff = targetP - renderP;
      if (Math.abs(diff) > 0.0005) {
        const factor = 1 - Math.exp(-14 * dt);
        renderP += diff * factor;
        if (Math.abs(targetP - renderP) <= 0.0005) {
          renderP = targetP;
        }
        paint(renderP);
      }
      rafId = requestAnimationFrame(tick);
    };

    const trigger = ScrollTrigger.create({
      trigger: track.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        targetP = self.progress * Math.max(n - 1, 0);
      },
      snap:
        snap && !reduced && n > 1
          ? {
              snapTo: 1 / (n - 1),
              duration: { min: 0.25, max: 0.65 },
              delay: 0.08,
              ease: 'power2.inOut',
            }
          : undefined,
    });
    paint(0);
    rafId = requestAnimationFrame(tick);

    const ctx = gsap.context(() => {
      if (reduced) return;
      const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
      const words = headWords.current ? headWords.current.querySelectorAll('.tss-w') : [];
      intro.from(words, { yPercent: 110, opacity: 0, rotate: 4, duration: 1.0, stagger: 0.05 }, 0.08);
      if (els.current[0]) {
        intro.from(
          els.current[0],
          { yPercent: 16, rotateX: 18, scale: 0.92, opacity: 0, duration: 1.2, clearProps: 'rotateX' },
          0.18
        );
      }
      intro.eventCallback('onComplete', () => paint(renderP));
    });

    const onChange = () => {
      reduced = mq.matches;
      paint(renderP);
    };
    mq.addEventListener('change', onChange);

    return () => {
      mq.removeEventListener('change', onChange);
      cancelAnimationFrame(rafId);
      trigger.kill();
      ctx.revert();
    };
  }, [n, snap]);

  return (
    <div
      ref={track}
      data-tilt-track
      className={'tss-track ' + className}
      style={{ height: `calc(${height} * ${Math.max(n, 1)})` }}
    >
      <style>{CSS}</style>

      {/* Section anchor targets for Navbar & StoryProgress */}
      {cards.map((c, i) =>
        c.id ? (
          <div
            key={c.id}
            id={c.id}
            data-tilt-index={i}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 h-px w-px"
            style={{ top: `${n > 1 ? (i / n) * 100 : 0}%` }}
          />
        ) : null
      )}

      <section
        className="tss-stage"
        style={{ height }}
        aria-roledescription="carousel"
        aria-label={heading}
      >
        <header className="tss-head">
          <div>
            <p className="tss-eyebrow">{eyebrow}</p>
            <h2 className="tss-h" ref={headWords}>
              {heading.split(' ').map((w, i) => (
                <span key={i} style={{ overflow: 'hidden', paddingBottom: 4 }}>
                  <span className="tss-w">{w}</span>
                  {'\u00a0'}
                </span>
              ))}
            </h2>
          </div>
          <div className="tss-count" aria-hidden="true">
            <b ref={count}>01</b> / {pad2(n)}
            <span className="tss-rail">
              <i ref={rail} />
            </span>
          </div>
        </header>

        <div className="tss-deck">
          {cards.map((c, i) => {
            const shouldPreloadAuto = i <= activeIndex + 1;
            return (
              <article
                key={c.title + i}
                className="tss-card"
                ref={(el) => {
                  els.current[i] = el;
                }}
                style={{ zIndex: i + 1, ['--tss-accent' as string]: c.accent ?? '#ff5700' }}
                aria-roledescription="slide"
                aria-label={`${pad2(i + 1)} of ${pad2(n)}: ${c.title}`}
              >
                {c.videoSrc ? (
                  <video
                    ref={(el) => {
                      videoRefs.current[i] = el;
                    }}
                    muted
                    loop
                    playsInline
                    preload={shouldPreloadAuto ? 'auto' : 'metadata'}
                    poster={c.poster}
                    aria-label={c.alt ?? c.title}
                    style={{ objectPosition: c.objectPosition ?? '50% 50%' }}
                  >
                    <source src={c.videoSrc} type="video/mp4" />
                  </video>
                ) : (
                  c.image && (
                    <img
                      src={c.image}
                      alt={c.alt ?? ''}
                      draggable={false}
                      loading={i < 2 ? 'eager' : 'lazy'}
                    />
                  )
                )}

                <div className="tss-body">
                  <div className="tss-top">
                    <span className="tss-num">{pad2(i + 1)}</span>
                    {c.kicker && <span className="tss-kick">{c.kicker}</span>}
                  </div>

                  <div className="tss-bottom">
                    <div className="tss-copy">
                      <h3 className="tss-title">{c.title}</h3>
                      <p className="tss-desc">{c.description}</p>
                      {c.tags && c.tags.length > 0 && (
                        <ul className="tss-tags">
                          {c.tags.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {c.cta && (
                      <button
                        type="button"
                        className="tss-cta"
                        onClick={c.onCtaClick}
                      >
                        <span>{c.cta}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <div
                  className="tss-shade"
                  ref={(el) => {
                    shades.current[i] = el;
                  }}
                />
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

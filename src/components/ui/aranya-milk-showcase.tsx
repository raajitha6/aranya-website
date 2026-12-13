import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Clock, Droplets, Leaf, MessageCircle, ShieldCheck } from 'lucide-react';
import { enquiryUrl } from '../../config/site';
import { ARANYA_PRODUCTS, type AranyaProductSpec } from '../../data/aranyaProducts';
import { scrollToSection } from '../../utils/scrollNavigation';

interface SplashParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
}

const CRAFT_PILLARS = [
  { icon: Droplets, label: 'Farm-Sourced Milk' },
  { icon: ShieldCheck, label: 'Careful Handling' },
  { icon: Leaf, label: 'Enclosed Processing' },
  { icon: Clock, label: 'Everyday Freshness' },
];

const WAVE_COUNT = 18;
const PARTICLE_COUNT = 8;

function AnimatedDairyVessel({
  product,
  isVisible,
}: {
  product: AranyaProductSpec;
  isVisible: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const reducedMotion = useReducedMotion();

  const surfacePathRef = useRef<SVGPathElement | null>(null);
  const streamPathRef = useRef<SVGPathElement | null>(null);
  const spoonRef = useRef<SVGGElement | null>(null);
  const splashRefs = useRef<(SVGCircleElement | null)[]>([]);

  const isBowl = product.vessel === 'ceramic-bowl';
  const isGhee = product.liquidType === 'ghee';
  const isBuffalo = product.liquidType === 'buffalo-milk';
  const isCurd = product.animation === 'creamy-settle';

  // Vessel geometry inside 260x320 SVG viewBox
  const bounds = isBowl
    ? { left: 42, right: 218, top: 162, bottom: 268, targetFill: 0.72 }
    : product.vessel === 'brass-jar'
      ? { left: 66, right: 194, top: 110, bottom: 268, targetFill: 0.68 }
      : { left: 72, right: 188, top: 94, bottom: 268, targetFill: 0.74 };

  useEffect(() => {
    const surfaceEl = surfacePathRef.current;
    const streamEl = streamPathRef.current;
    if (!surfaceEl) return undefined;

    const width = bounds.right - bounds.left;
    const height = bounds.bottom - bounds.top;

    // Static settled state for reduced motion or paused off-screen
    const drawStatic = () => {
      const y = bounds.bottom - height * bounds.targetFill;
      surfaceEl.setAttribute(
        'd',
        `M ${bounds.left} ${y} L ${bounds.right} ${y} L ${bounds.right} ${bounds.bottom + 8} L ${bounds.left} ${bounds.bottom + 8} Z`
      );
      if (streamEl) streamEl.setAttribute('d', '');
      splashRefs.current.forEach((el) => el?.setAttribute('opacity', '0'));
    };

    if (reducedMotion || !isVisible) {
      drawStatic();
      return undefined;
    }

    const waveY = new Float32Array(WAVE_COUNT);
    const waveV = new Float32Array(WAVE_COUNT);
    const particles: SplashParticle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: 130,
      y: 180,
      vx: 0,
      vy: 0,
      r: 2.2,
      life: 0,
      maxLife: 0.5,
    }));

    let fillLevel = isCurd ? bounds.targetFill : 0.04;
    let elapsed = 0;
    let lastTime = performance.now();
    let rafId = 0;

    // Seed subtle curd undulation on mount
    if (isCurd) {
      for (let i = 0; i < WAVE_COUNT; i++) {
        waveY[i] = Math.sin((i / (WAVE_COUNT - 1)) * Math.PI) * -4.5;
      }
    }

    const tension = isGhee ? 0.015 : isCurd ? 0.014 : isBuffalo ? 0.025 : 0.036;
    const damping = isGhee ? 0.89 : isCurd ? 0.9 : isBuffalo ? 0.93 : 0.948;
    const spread = isGhee ? 0.12 : isBuffalo ? 0.19 : 0.24;
    const pourDuration = isGhee ? 2.45 : isCurd ? 0 : isBuffalo ? 2.1 : 1.9;
    let streamOpacity = 0;

    const spawnSplash = (surfaceY: number) => {
      const slot = particles.find((p) => p.life <= 0);
      if (!slot) return;
      const dir = Math.random() > 0.5 ? 1 : -1;
      slot.x = 130 + (Math.random() - 0.5) * 10;
      slot.y = surfaceY - 2;
      slot.vx = dir * (22 + Math.random() * 34);
      slot.vy = -(48 + Math.random() * 48);
      slot.r = isBuffalo ? 2.6 : 2.1;
      slot.maxLife = 0.42 + Math.random() * 0.22;
      slot.life = slot.maxLife;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000));
      const step = dt * 60;
      lastTime = now;
      elapsed += dt;

      const isPouring = !isCurd && elapsed < pourDuration && fillLevel < bounds.targetFill;

      if (isPouring) {
        const rate = isGhee ? 0.26 : isBuffalo ? 0.34 : 0.41;
        fillLevel = Math.min(bounds.targetFill, fillLevel + rate * dt);
        streamOpacity = Math.min(isGhee ? 0.92 : 0.96, streamOpacity + dt * 5.5);

        // Excite center nodes while stream hits liquid
        const center = Math.floor(WAVE_COUNT / 2);
        const impulse = (isGhee ? 0.95 : isBuffalo ? 1.95 : 1.65) * step;
        waveV[center] += Math.sin(elapsed * 18) * impulse;
        waveV[center - 1] -= Math.cos(elapsed * 15) * (impulse * 0.58);
        waveV[center + 1] -= Math.cos(elapsed * 15) * (impulse * 0.58);

        if (!isGhee && Math.random() < 0.26 * step) {
          const curY = bounds.bottom - height * fillLevel;
          spawnSplash(curY);
        }
      } else {
        streamOpacity = Math.max(0, streamOpacity - dt * 4.2);
        if (isCurd && elapsed < 2.2) {
          // Gentle spoon-press surface wave for Curd
          const center = Math.floor(WAVE_COUNT / 2);
          waveV[center] += Math.sin(elapsed * 4.2) * 0.28 * step;
        }
      }

      // Frame-rate independent 1D spring-coupled surface wave integration
      const dampPow = Math.pow(damping, step);
      for (let i = 0; i < WAVE_COUNT; i++) {
        const force = -tension * waveY[i];
        waveV[i] = (waveV[i] + force * step) * dampPow;
        waveY[i] += waveV[i] * step;
      }
      const spreadStep = spread * Math.min(1.4, step);
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < WAVE_COUNT; i++) {
          if (i > 0) {
            waveV[i - 1] += spreadStep * (waveY[i] - waveY[i - 1]);
          }
          if (i < WAVE_COUNT - 1) {
            waveV[i + 1] += spreadStep * (waveY[i] - waveY[i + 1]);
          }
        }
      }

      const surfaceY = bounds.bottom - height * fillLevel;
      let d = `M ${bounds.left} ${surfaceY + waveY[0]}`;
      for (let i = 1; i < WAVE_COUNT; i++) {
        const x = bounds.left + (i / (WAVE_COUNT - 1)) * width;
        const prevX = bounds.left + ((i - 1) / (WAVE_COUNT - 1)) * width;
        const midX = (prevX + x) * 0.5;
        const y = surfaceY + waveY[i];
        const prevY = surfaceY + waveY[i - 1];
        d += ` Q ${prevX} ${prevY} ${midX} ${(prevY + y) * 0.5}`;
      }
      d += ` L ${bounds.right} ${surfaceY + waveY[WAVE_COUNT - 1]}`;
      d += ` L ${bounds.right} ${bounds.bottom + 8} L ${bounds.left} ${bounds.bottom + 8} Z`;
      surfaceEl.setAttribute('d', d);

      // Pouring stream path with smooth taper-out
      if (streamEl) {
        if (streamOpacity > 0.01) {
          const streamHalfW = (isGhee ? 3.0 : isBuffalo ? 5.6 : 4.6) * (0.4 + 0.6 * streamOpacity);
          const taper = Math.max(1.8, streamHalfW * 0.72);
          const wobble = Math.sin(elapsed * 14) * (isGhee ? 0.55 : 1.35);
          streamEl.setAttribute(
            'd',
            `M ${130 - streamHalfW} 14 L ${130 + streamHalfW} 14 Q ${130 + wobble + taper} ${(14 + surfaceY) * 0.5} ${130 + taper} ${surfaceY + 4} L ${130 - taper} ${surfaceY + 4} Q ${130 + wobble - taper} ${(14 + surfaceY) * 0.5} ${130 - streamHalfW} 14 Z`
          );
          streamEl.setAttribute('opacity', streamOpacity.toFixed(2));
        } else {
          streamEl.setAttribute('opacity', '0');
          streamEl.setAttribute('d', '');
        }
      }

      // Subtle spoon motion for Curd
      if (spoonRef.current && isCurd) {
        const dip = Math.sin(Math.min(Math.PI, elapsed * 1.4)) * 10;
        const tilt = Math.sin(Math.min(Math.PI, elapsed * 1.4)) * -5;
        spoonRef.current.setAttribute('transform', `translate(0, ${dip.toFixed(2)}) rotate(${tilt.toFixed(2)} 155 150)`);
      }

      // Gravity-based splash droplets
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        const el = splashRefs.current[i];
        if (!el) continue;
        if (p.life > 0) {
          p.vy += 260 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.life -= dt;
          const alpha = Math.max(0, p.life / p.maxLife);
          el.setAttribute('cx', p.x.toFixed(1));
          el.setAttribute('cy', p.y.toFixed(1));
          el.setAttribute('r', p.r.toFixed(1));
          el.setAttribute('opacity', alpha.toFixed(2));
        } else {
          el.setAttribute('opacity', '0');
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [product, isVisible, reducedMotion, bounds, isBuffalo, isCurd, isGhee]);

  const clipId = `vessel-clip-${uid}`;
  const gradId = `liquid-grad-${uid}`;
  const glassId = `glass-grad-${uid}`;

  const vesselClipPath = isBowl
    ? 'M 44 166 C 44 238, 86 266, 130 266 C 174 266, 216 238, 216 166 Z'
    : product.vessel === 'brass-jar'
      ? 'M 68 114 L 192 114 L 186 248 C 185 258, 174 266, 162 266 L 98 266 C 86 266, 75 258, 74 248 Z'
      : product.vessel === 'tumbler-glass'
        ? 'M 72 96 C 68 158, 74 218, 84 256 C 86 262, 94 266, 102 266 L 158 266 C 166 266, 174 262, 176 256 C 186 218, 192 158, 188 96 Z'
        : 'M 74 96 L 186 96 L 178 256 C 177 262, 170 266, 162 266 L 98 266 C 90 266, 83 262, 82 256 Z';

  return (
    <svg
      viewBox="0 0 260 300"
      aria-hidden="true"
      className="h-[185px] w-[155px] overflow-visible sm:h-[275px] sm:w-[238px]"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={vesselClipPath} />
        </clipPath>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={product.liquidTopColor} />
          <stop offset="100%" stopColor={product.liquidBottomColor} />
        </linearGradient>
        <linearGradient id={glassId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0.34)" />
          <stop offset="28%" stopColor="rgba(255,255,255,0.06)" />
          <stop offset="82%" stopColor="rgba(255,255,255,0.04)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.24)" />
        </linearGradient>
      </defs>

      {/* Soft grounded shadow */}
      <ellipse
        cx="130"
        cy="272"
        rx={isBowl ? 72 : 52}
        ry="10"
        fill="rgba(25, 4, 44, 0.14)"
      />

      {/* Vessel Back Wall */}
      <path
        d={vesselClipPath}
        fill={isBowl ? 'rgba(255, 241, 214, 0.55)' : 'rgba(255, 255, 255, 0.52)'}
        stroke={
          product.vessel === 'brass-jar'
            ? 'rgba(180, 128, 42, 0.65)'
            : 'rgba(84, 13, 145, 0.26)'
        }
        strokeWidth="2"
      />

      {/* Clipped Dynamic Liquid */}
      <g clipPath={`url(#${clipId})`}>
        <path ref={surfacePathRef} fill={`url(#${gradId})`} />
        {isCurd && (
          <g ref={spoonRef}>
            <path
              d="M 150 132 C 142 152, 134 176, 126 190 C 122 197, 130 202, 136 196 C 144 186, 152 162, 162 138 Z"
              fill="rgba(240, 232, 218, 0.92)"
            />
          </g>
        )}
      </g>

      {/* Active Pouring Stream (clipped cleanly above vessel floor) */}
      <path ref={streamPathRef} fill={product.streamColor} opacity="0" />

      {/* Splash Particles */}
      <g>
        {Array.from({ length: PARTICLE_COUNT }).map((_, idx) => (
          <circle
            key={idx}
            ref={(el) => {
              splashRefs.current[idx] = el;
            }}
            cx="130"
            cy="180"
            r="2"
            fill={product.streamColor}
            opacity="0"
          />
        ))}
      </g>

      {/* Glass / Ceramic Specular Overlay */}
      <path d={vesselClipPath} fill={`url(#${glassId})`} pointerEvents="none" />
      <ellipse
        cx="130"
        cy={isBowl ? 166 : product.vessel === 'brass-jar' ? 114 : 96}
        rx={isBowl ? 86 : product.vessel === 'brass-jar' ? 62 : 57}
        ry={isBowl ? 10 : 6.5}
        fill="none"
        stroke={
          product.vessel === 'brass-jar'
            ? 'rgba(180, 128, 42, 0.72)'
            : 'rgba(255, 250, 240, 0.56)'
        }
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function AranyaMilkShowcase() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerStartRef = useRef<{ id: number; x: number; y: number } | null>(null);
  const reducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const count = ARANYA_PRODUCTS.length;
  const activeProduct = ARANYA_PRODUCTS[activeIndex];
  const whatsappHref = enquiryUrl(activeProduct.name);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const step = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + count) % count);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      step(-1);
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      step(1);
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.15) return;
    step(dx < 0 ? 1 : -1);
  };

  const springTransition = reducedMotion
    ? { duration: 0.01 }
    : { type: 'spring' as const, stiffness: 220, damping: 24, mass: 0.9 };

  return (
    <div
      ref={containerRef}
      onKeyDown={handleKeyDown}
      className="relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:py-20"
    >
      {/* Left Column: Editorial Heading, Selector, Active Product & CTA */}
      <div
        data-parallax-copy
        className="order-2 flex flex-col justify-center will-change-transform lg:order-1 lg:col-span-4"
      >
        <p
          data-products-reveal
          className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#b33d00]"
        >
          THE COLLECTION
        </p>

        <h2
          id="products-title"
          data-products-reveal
          className="font-display text-[clamp(2.2rem,3.6vw,3.7rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#19042c]"
        >
          Goodness, Ready{' '}
          <em className="block not-italic text-[#540d91]">for Every Home.</em>
        </h2>

        {/* Interactive Product Selector */}
        <div
          role="tablist"
          aria-label="Aranya product selection"
          data-products-reveal
          className="mt-6 grid grid-cols-2 gap-2"
        >
          {ARANYA_PRODUCTS.map((product, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={product.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(index)}
                className={`flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-left transition-all ${
                  isSelected
                    ? 'border-[#ff5700] bg-[#ff5700]/12 text-[#19042c] shadow-[0_6px_18px_rgba(255,87,0,0.12)]'
                    : 'border-[#540d91]/16 bg-white/75 text-[#4b3a5a] hover:border-[#540d91]/40 hover:text-[#19042c]'
                }`}
              >
                <span className="text-xs font-bold sm:text-sm">{product.shortLabel}</span>
                <span
                  className={`text-xs font-bold tabular-nums ${
                    isSelected ? 'text-[#b33d00]' : 'text-[#4b3a5a]/50'
                  }`}
                >
                  {product.number}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Product Copy */}
        <div
          aria-live="polite"
          aria-atomic="true"
          data-products-reveal
          className="mt-6 min-h-[112px]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
            >
              <h3 className="font-display text-2xl font-bold text-[#19042c] sm:text-3xl">
                {activeProduct.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#540d91]">
                {activeProduct.subtitle}
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4b3a5a] sm:text-base">
                {activeProduct.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation + Primary CTA */}
        <div
          data-products-reveal
          className="mt-5 flex flex-wrap items-center gap-3"
        >
          <a
            href={whatsappHref || activeProduct.ctaAnchor}
            target={whatsappHref ? '_blank' : undefined}
            rel={whatsappHref ? 'noopener noreferrer' : undefined}
            onClick={(e) => {
              if (!whatsappHref) {
                e.preventDefault();
                scrollToSection(activeProduct.ctaAnchor);
              }
            }}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#ff5700] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(255,87,0,0.28)] transition-colors hover:bg-[#e04c00]"
          >
            {whatsappHref && <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />}
            <span>{whatsappHref ? `Enquire · ${activeProduct.shortLabel}` : activeProduct.ctaLabel}</span>
            {!whatsappHref && <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous product"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#540d91]/25 bg-white text-[#19042c] transition-colors hover:border-[#540d91] hover:bg-[#540d91] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next product"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#540d91]/25 bg-white text-[#19042c] transition-colors hover:border-[#540d91] hover:bg-[#540d91] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Center Column: Large 3D Product Visual + Live Liquid Vessel Stage */}
      <div
        className="order-1 lg:order-2 lg:col-span-5"
        onPointerDown={(e) => {
          if (e.isPrimary && e.button === 0) {
            pointerStartRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
          }
        }}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartRef.current = null;
        }}
        style={{ touchAction: 'pan-y pinch-zoom' }}
      >
        <div className="relative mx-auto flex min-h-[290px] max-w-[600px] items-center justify-center gap-3 sm:min-h-[410px] sm:gap-6">
          {/* Soft cream milk-splash glow behind product & vessel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(255,241,214,0.45)_55%,transparent_75%)] blur-xl"
          />

          {/* Layer 1: Authentic Product Packaging / Serving Asset with 3D Perspective */}
          <div
            data-parallax-product
            style={{ perspective: '1000px' }}
            className="relative z-10 w-[46%] min-w-[132px] max-w-[250px] will-change-transform sm:w-[50%]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={reducedMotion ? false : { opacity: 0, y: 28, rotateY: -10, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, rotateY: 4, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -22, rotateY: 12, scale: 0.94 }}
                transition={springTransition}
                className="overflow-hidden rounded-2xl border border-[#540d91]/15 bg-white shadow-[0_24px_50px_rgba(25,4,44,0.16)]"
              >
                <img
                  src={activeProduct.productImage}
                  alt={activeProduct.imageAlt}
                  width={480}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="aspect-[2/3] w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Layer 2: Animated Glass / Ceramic Vessel + Real-Time Liquid Simulation */}
          <div
            data-parallax-vessel
            className="relative z-20 flex shrink-0 items-end justify-center will-change-transform"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={reducedMotion ? false : { opacity: 0, x: 26, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: -24, scale: 0.92 }}
                transition={springTransition}
              >
                <AnimatedDairyVessel product={activeProduct} isVisible={isVisible} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Right Column: 4 Honest Aranya Craft Pillars */}
      <div
        data-products-reveal
        className="order-3 grid grid-cols-2 gap-4 lg:col-span-3 lg:grid-cols-1 lg:gap-5 lg:pl-4"
      >
        {CRAFT_PILLARS.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-3.5 rounded-2xl border border-[#540d91]/10 bg-white/70 px-4 py-3.5 shadow-[0_6px_20px_rgba(25,4,44,0.04)]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#540d91]/20 bg-[#fffbf4] text-[#540d91]">
              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold text-[#19042c]">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Reveal from '../components/Reveal';
import VideoStage from '../components/VideoStage';
import { PRODUCTS_DATA } from '../data/sections';

export default function ProductShowcaseSection() {
  const [activeId, setActiveId] = useState(PRODUCTS_DATA.variants[0].id);
  const panelRef = useRef(null);
  const hasMountedRef = useRef(false);

  const activeVariant =
    PRODUCTS_DATA.variants.find((item) => item.id === activeId) ||
    PRODUCTS_DATA.variants[0];

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return undefined;
    }

    const panel = panelRef.current;
    if (!panel) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panel,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform' }
      );
    }, panel);

    return () => ctx.revert();
  }, [activeId]);

  return (
    <section
      id="products"
      className="relative flex min-h-[90svh] lg:min-h-[100svh] items-center overflow-hidden bg-amarklor-violet text-gold"
    >
      {/* Full-bleed stage ready for Video 4 (Product Reveal) */}
      <VideoStage
        slot={PRODUCTS_DATA.videoSlot}
        label={PRODUCTS_DATA.mediaLabel}
        tone="violet"
        scrim="violetRight"
        labelTone="light"
      />

      {/* Asymmetric overlay leaving left/center open for product reveal footage */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-12">
        <div className="grid lg:grid-cols-12">
          <Reveal className="lg:col-span-6 lg:col-start-7 space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-blue">
                {PRODUCTS_DATA.eyebrow}
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-medium leading-tight text-gold">
                {PRODUCTS_DATA.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gold/80">
                {PRODUCTS_DATA.subtitle}
              </p>
            </div>

            {/* Minimal hairline tab selector */}
            <div
              role="tablist"
              aria-label="Placeholder product items"
              className="flex flex-wrap gap-6 border-b border-gold/20 pb-3"
            >
              {PRODUCTS_DATA.variants.map((variant) => {
                const isSelected = variant.id === activeVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(variant.id)}
                    className={`relative pb-2 text-xs font-semibold uppercase tracking-[0.2em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-molten-core ${
                      isSelected
                        ? 'text-molten-core'
                        : 'text-gold/65 hover:text-gold'
                    }`}
                  >
                    {variant.label}
                    {isSelected && (
                      <span className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-molten-core" />
                    )}
                  </button>
                );
              })}
            </div>

            <div ref={panelRef} role="tabpanel" className="space-y-3 pt-1">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-blue/90">
                {activeVariant.format}
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl text-gold">
                {activeVariant.name}
              </h3>
              <p className="max-w-lg text-base leading-relaxed text-gold/80">
                {activeVariant.description}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

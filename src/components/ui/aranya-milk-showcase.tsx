import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Clock, Droplets, Leaf, MessageCircle, ShieldCheck } from 'lucide-react';
import { enquiryUrl } from '../../config/site';
import { ARANYA_PRODUCTS } from '../../data/aranyaProducts';
import { scrollToSection } from '../../utils/scrollNavigation';
import { CardFan, type FanItem } from './card-fan';

const CRAFT_PILLARS = [
  { icon: Droplets, label: 'Farm-Sourced Milk' },
  { icon: ShieldCheck, label: 'Careful Handling' },
  { icon: Leaf, label: 'Enclosed Processing' },
  { icon: Clock, label: 'Everyday Freshness' },
];

export default function AranyaMilkShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const activeProduct = ARANYA_PRODUCTS[activeIndex] ?? ARANYA_PRODUCTS[0];
  const whatsappHref = enquiryUrl(`ordering ${activeProduct.name}`);

  const fanItems = useMemo<FanItem[]>(
    () =>
      ARANYA_PRODUCTS.map((product) => ({
        id: product.id,
        note: product.shortLabel,
        label: `${product.name} — ${product.subtitle}`,
        image: product.productImage,
      })),
    []
  );

  return (
    <div
      ref={containerRef}
      className="relative z-10 mx-auto w-full max-w-[1520px] px-4 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20"
    >
      {/* Top Editorial Header + 4 Craft Pillars */}
      <div
        data-parallax-copy
        className="grid grid-cols-1 items-end gap-8 will-change-transform lg:grid-cols-12"
      >
        <div className="lg:col-span-6">
          <p
            data-products-reveal
            className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#b33d00]"
          >
            THE COLLECTION
          </p>

          <h2
            id="products-title"
            data-products-reveal
            className="font-display text-[clamp(2.2rem,3.8vw,3.9rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#19042c]"
          >
            Goodness, Ready{' '}
            <em className="not-italic text-[#540d91]">for Every Home.</em>
          </h2>
        </div>

        <div
          data-products-reveal
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-6"
        >
          {CRAFT_PILLARS.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 rounded-2xl border border-[#540d91]/12 bg-white/80 px-3 py-3 shadow-[0_6px_20px_rgba(25,4,44,0.04)]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#540d91]/20 bg-[#fffbf4] text-[#540d91]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold leading-tight text-[#19042c]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3D Interactive Product Card Fan */}
      <div
        data-parallax-product
        data-products-reveal
        className="mt-8 will-change-transform sm:mt-10"
      >
        <CardFan
          items={fanItems}
          initialIndex={0}
          autoplay={true}
          interval={3800}
          showLikes={false}
          showDots={true}
          watermark={false}
          background="aurora"
          onChange={(index) => setActiveIndex(index)}
          className="mx-auto max-w-[1320px] border border-[#540d91]/10 shadow-[0_24px_60px_rgba(25,4,44,0.08)]"
          style={
            {
              '--bg': '#fffaf0',
              '--grid': 'rgba(84,13,145,0.05)',
              '--bezel': '#ffffff',
              '--bezel-bd': 'rgba(84,13,145,0.14)',
              '--ink': '#540d91',
              '--tx': '#19042c',
              '--tx3': 'rgba(25,4,44,0.45)',
              '--glass': 'rgba(255,255,255,0.82)',
              '--glass-bd': 'rgba(84,13,145,0.12)',
              '--b1': 'rgba(255,87,0,0.16)',
              '--b2': 'rgba(84,13,145,0.16)',
              '--b3': 'rgba(197,236,255,0.45)',
              '--b4': 'rgba(255,241,214,0.65)',
              '--spot': 'rgba(255,241,214,0.75)',
            } as React.CSSProperties
          }
        />
      </div>

      {/* Synchronized Active Product Details & Primary CTA */}
      <div
        aria-live="polite"
        aria-atomic="true"
        data-products-reveal
        className="mx-auto mt-8 flex max-w-[1320px] flex-col items-start justify-between gap-6 rounded-[24px] border border-[#540d91]/10 bg-white/85 px-6 py-6 shadow-[0_12px_36px_rgba(25,4,44,0.05)] sm:flex-row sm:items-center sm:px-8"
      >
        <div className="min-w-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-xs font-bold tabular-nums tracking-[0.2em] text-[#b33d00]">
                  {activeProduct.number} / 0{ARANYA_PRODUCTS.length}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#19042c] sm:text-3xl">
                  {activeProduct.name}
                </h3>
                <span className="text-sm font-semibold text-[#540d91]">
                  {activeProduct.subtitle}
                </span>
              </div>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4b3a5a] sm:text-base">
                {activeProduct.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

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
          className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-[#ff5700] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(255,87,0,0.28)] transition-colors hover:bg-[#e04c00]"
        >
          {whatsappHref && <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />}
          <span>{whatsappHref ? `Enquire · ${activeProduct.shortLabel}` : activeProduct.ctaLabel}</span>
          {!whatsappHref && <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
        </a>
      </div>
    </div>
  );
}

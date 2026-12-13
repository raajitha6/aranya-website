import { useRef } from 'react';
import { MessageCircle, Smartphone } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { enquiryUrl, site } from '../config/site';
import { NAV_ITEMS } from '../data/homepageData';
import { scrollToSection } from '../utils/scrollNavigation';
import BrandLogo from './BrandLogo';
import CurvedDivider from './CurvedDivider';

export default function FinalCTA() {
  const footerRef = useRef(null);
  const innerRef = useRef(null);
  const whatsappHref = enquiryUrl();

  useGSAP(
    () => {
      const root = footerRef.current;
      const inner = innerRef.current;
      if (!root || !inner) return;

      const mm = gsap.matchMedia(root);
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          inner,
          { yPercent: 12, opacity: 0.55 },
          {
            yPercent: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'top 62%',
              scrub: 0.6,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: footerRef }
  );

  const handleAnchor = (event, href) => {
    if (!href.startsWith('#')) return;
    event.preventDefault();
    scrollToSection(href);
  };

  return (
    <footer
      id="final-cta"
      ref={footerRef}
      className="relative overflow-hidden bg-[#19042c] pt-14 text-[#fffaf0] sm:pt-20"
    >
      <CurvedDivider position="top" fill="#19042c" variant="wave-up" />

      <div
        ref={innerRef}
        className="mx-auto max-w-[1520px] px-6 py-12 will-change-transform sm:px-10 sm:py-16 lg:px-14"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: Brand Logo + Tagline */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              aria-label="Back to top of Aranya homepage"
              onClick={(e) => handleAnchor(e, '#hero')}
              className="inline-flex shrink-0 items-center"
            >
              <BrandLogo className="h-11 sm:h-12" />
            </a>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#fff1d6]/75">
              Nature&apos;s goodness in every drop. From our farms to your Hyderabad home.
            </p>
          </div>

          {/* Center: Clean Editorial Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8c4a]">
                Products
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#fff1d6]/80">
                <li>
                  <a href="#products" onClick={(e) => handleAnchor(e, '#products')} className="transition-colors hover:text-[#fffaf0]">
                    A2 Cow Milk
                  </a>
                </li>
                <li>
                  <a href="#products" onClick={(e) => handleAnchor(e, '#products')} className="transition-colors hover:text-[#fffaf0]">
                    Buffalo Milk
                  </a>
                </li>
                <li>
                  <a href="#products" onClick={(e) => handleAnchor(e, '#products')} className="transition-colors hover:text-[#fffaf0]">
                    Aranya Curd
                  </a>
                </li>
                <li>
                  <a href="#products" onClick={(e) => handleAnchor(e, '#products')} className="transition-colors hover:text-[#fffaf0]">
                    Aranya Ghee
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8c4a]">
                Explore
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#fff1d6]/80">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleAnchor(e, item.href)}
                      className="transition-colors hover:text-[#fffaf0]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8c4a]">
                Serving
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#fff1d6]/80">
                Hyderabad, Telangana
              </p>
            </div>
          </div>

          {/* Right: Connect & App CTAs */}
          <div className="flex flex-col items-start gap-3 lg:col-span-3 lg:items-end">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8c4a]">
              Bring Home Aranya
            </h3>
            <div className="mt-1 flex flex-wrap gap-2.5 lg:justify-end">
              <a
                href={whatsappHref}
                target={whatsappHref ? '_blank' : undefined}
                rel={whatsappHref ? 'noopener noreferrer' : undefined}
                aria-disabled={!whatsappHref || undefined}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#ff5700] px-5 py-2.5 text-sm font-bold text-white transition-colors [&[href]]:hover:bg-[#e04c00]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{whatsappHref ? 'Order on WhatsApp' : 'WhatsApp (unavailable)'}</span>
              </a>

              <a
                href={site.app}
                target={site.app ? '_blank' : undefined}
                rel={site.app ? 'noopener noreferrer' : undefined}
                aria-disabled={!site.app || undefined}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#fff1d6]/25 bg-white/10 px-5 py-2.5 text-sm font-bold text-[#fffaf0] transition-colors [&[href]]:hover:bg-white/20"
              >
                <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{site.app ? 'Get the App' : 'App (unavailable)'}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#fff1d6]/12 pt-6 text-xs text-[#fff1d6]/65 sm:flex-row sm:items-center">
          <p>
            © 2026 Aranya Dairy · Hyderabad, Telangana
          </p>
          <p>
            Nature&apos;s goodness in every drop.
          </p>
        </div>
      </div>
    </footer>
  );
}

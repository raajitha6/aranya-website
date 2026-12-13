import { useRef } from 'react';
import { MessageCircle, Smartphone } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { enquiryUrl, site } from '../config/site';
import { NAV_ITEMS } from '../data/homepageData';
import { scrollToSection } from '../utils/scrollNavigation';
import BrandLogo from './BrandLogo';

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
              scrub: 0.35,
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
      className="relative overflow-hidden bg-[#320857] text-[#fffaf0]"
    >
      <div
        ref={innerRef}
        className="mx-auto max-w-[1600px] px-6 py-14 will-change-transform sm:px-10 sm:py-16 lg:px-16"
      >
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
            <a
              href="#hero"
              aria-label="Back to top of Aranya homepage"
              onClick={(e) => handleAnchor(e, '#hero')}
              className="inline-flex shrink-0 items-center"
            >
              <BrandLogo className="h-11 sm:h-12" />
            </a>

            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#fffaf0] sm:text-3xl lg:text-4xl">
                Bring Home the Goodness.
              </h2>
              <p className="mt-1.5 text-base text-[#fff1d6]/80">
                Make Aranya part of your everyday.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target={whatsappHref ? '_blank' : undefined}
              rel={whatsappHref ? 'noopener noreferrer' : undefined}
              aria-disabled={!whatsappHref || undefined}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#ff5700] px-6 py-3 text-sm font-bold text-[#19042c] transition-colors [&[href]]:hover:bg-[#ff8c4a]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{whatsappHref ? 'Order on WhatsApp' : 'Order on WhatsApp (unavailable)'}</span>
            </a>

            <a
              href={site.app}
              target={site.app ? '_blank' : undefined}
              rel={site.app ? 'noopener noreferrer' : undefined}
              aria-disabled={!site.app || undefined}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#fffaf0] px-6 py-3 text-sm font-bold text-[#19042c] transition-colors [&[href]]:hover:bg-[#fff1d6]"
            >
              <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{site.app ? 'Explore the Aranya App' : 'Explore the Aranya App (unavailable)'}</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#fff1d6]/14 pt-6 text-xs text-[#fff1d6]/70 sm:flex-row sm:items-center">
          <nav aria-label="Footer section links" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchor(e, item.href)}
                className="transition-colors hover:text-[#ff8c4a]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="shrink-0">
            © 2026 Aranya Dairy · Hyderabad, Telangana
          </p>
        </div>
      </div>
    </footer>
  );
}

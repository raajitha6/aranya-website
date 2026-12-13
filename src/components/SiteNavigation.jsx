import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { Menu, MessageCircle, Smartphone, X } from 'lucide-react';
import { enquiryUrl, site } from '../config/site';
import { NAV_ITEMS } from '../data/homepageData';
import { scrollToSection } from '../utils/scrollNavigation';
import BrandLogo from './BrandLogo';

const PERMANENT_NAV_HREFS = new Set(['#hero', '#products', '#delivery', '#story']);

export default function SiteNavigation({ activeSectionId }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef(null);
  const visibleNavItems = NAV_ITEMS.filter((item) => PERMANENT_NAV_HREFS.has(item.href));

  const whatsappHref = enquiryUrl();
  const headerRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(headerRef.current.firstElementChild, {
        opacity: 0, y: -8, duration: 0.58, ease: 'power2.out', clearProps: 'transform,opacity',
      });
    });
    return () => mm.revert();
  }, { scope: headerRef });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchor = (event, href) => {
    if (!href.startsWith('#')) return;
    event.preventDefault();
    setMenuOpen(false);
    scrollToSection(href);
  };

  const navActiveMap = {
    hero: '#hero',
    farm: '#farm',
    transport: '#farm',
    receiving: '#process',
    'factory-receiving': '#process',
    process: '#process',
    quality: '#quality',
    packaging: '#process',
    dispatch: '#process',
    delivery: '#delivery',
    story: '#story',
    products: '#products',
    'final-cta': '#story',
  };
  const currentNavHref = navActiveMap[activeSectionId] ?? '#hero';

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-[#540d91]/12 bg-[#fffaf0] text-[#19042c] shadow-[0_8px_28px_rgba(25,4,44,0.08)]'
          : 'bg-gradient-to-b from-[#0b130ce0] via-[#0b130c82] to-transparent text-[#fffaf0]'
      }`}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          toggleBtnRef.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex min-h-[76px] w-full max-w-[1600px] items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-6 xl:px-12">
        <a
          href="#hero"
          aria-label="Aranya homepage"
          onClick={(e) => handleAnchor(e, '#hero')}
          className="inline-flex shrink-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5700]"
        >
          <BrandLogo className="h-9 sm:h-11" priority />
        </a>

        <nav
          aria-label="Homepage navigation"
          className="hidden items-center gap-3 xl:gap-7 lg:flex"
        >
          {visibleNavItems.map((item) => {
            const isActive = currentNavHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleAnchor(e, item.href)}
                className={`relative whitespace-nowrap py-2 text-[14px] font-semibold tracking-[0.01em] transition-colors ${
                  isActive
                    ? scrolled
                      ? 'text-[#b33d00]'
                      : 'text-[#ff8c4a]'
                    : scrolled
                      ? 'text-[#19042c]/85 hover:text-[#b33d00]'
                      : 'text-[#fffaf0]/92 hover:text-[#ff8c4a]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {site.app && <a
            href={site.app}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-semibold transition-all hover:-translate-y-0.5 ${
              scrolled
                ? 'border-[#19042c]/30 bg-white/70 text-[#19042c] hover:border-[#540d91] hover:bg-[#fff1d6]'
                : 'border-[#fffaf0]/55 bg-[#111912]/45 text-[#fffaf0] hover:bg-[#fffaf0] hover:text-[#19042c]'
            }`}
          >
            <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Get the App</span>
          </a>}

          {whatsappHref && <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-full bg-[#ff5700] px-4 py-2 text-[13px] font-bold text-[#19042c] shadow-[0_6px_18px_rgba(255,87,0,0.32)] transition-all hover:-translate-y-0.5 hover:bg-[#ff8c4a]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </a>}
        </div>

        <button
          ref={toggleBtnRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-home-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
            scrolled || menuOpen
              ? 'border-[#19042c]/25 bg-[#fff1d6] text-[#19042c]'
              : 'border-[#fffaf0]/50 bg-[#121a13]/55 text-[#fffaf0]'
          }`}
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-home-nav"
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-[#540d91]/12 bg-[#fffaf0] px-6 py-5 text-[#19042c] lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {visibleNavItems.map((item) => {
              const isActive = currentNavHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleAnchor(e, item.href)}
                    className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#fff1d6] text-[#b33d00]'
                        : 'text-[#19042c]/85 hover:bg-[#fff1d6]/60'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          {(site.app || whatsappHref) && (<div className="mt-4 flex flex-wrap gap-2.5 border-t border-[#540d91]/12 pt-4">
            {site.app && <a
              href={site.app}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#19042c]/25 bg-white px-4 text-sm font-semibold text-[#19042c]"
            >
              <Smartphone className="h-4 w-4" aria-hidden="true" />
              <span>Get the App</span>
            </a>}
            {whatsappHref && <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#ff5700] px-4 text-sm font-bold text-[#19042c]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>}
          </div>)}
        </nav>
      )}
    </header>
  );
}

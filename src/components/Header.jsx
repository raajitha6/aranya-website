import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BRAND, NAV_LINKS } from '../data/brand';

export default function Header({ onNavigate, activeSection = '#hero' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    if (href.startsWith('/')) {
      setMenuOpen(false);
      return;
    }
    e.preventDefault();
    setMenuOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#fffdf9]/92 backdrop-blur-md border-b border-amarklor-violet/10 shadow-xs'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          aria-label={`${BRAND.name} home`}
          className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-molten-core rounded-sm"
        >
          <BrandLogo className="h-8 sm:h-9" priority />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative py-1 text-sm font-semibold tracking-wide transition-colors hover:text-molten-core focus:outline-none focus-visible:text-molten-core ${
                  isActive
                    ? 'text-molten-core'
                    : scrolled
                      ? 'text-violet-ink/85'
                      : 'text-gold/90'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-molten-core"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`inline-flex md:hidden items-center justify-center rounded-full p-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-molten-core ${
            scrolled || menuOpen
              ? 'text-violet-ink hover:bg-gold'
              : 'text-gold hover:bg-gold/10'
          }`}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-amarklor-violet/10 bg-[#fffdf9] px-6 py-6"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`block border-l-2 py-1.5 pl-3 text-base font-semibold transition-colors hover:text-molten-core ${
                      isActive
                        ? 'border-molten-core text-molten-core'
                        : 'border-transparent text-violet-ink'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}

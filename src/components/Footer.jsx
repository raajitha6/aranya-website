import BrandLogo from './BrandLogo';
import { BRAND, NAV_LINKS } from '../data/brand';

export default function Footer({ onNavigate }) {
  const handleLinkClick = (e, href) => {
    if (href.startsWith('/')) return;
    e.preventDefault();
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-violet-deep text-gold border-t border-amarklor-violet/30">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand lockup */}
          <div className="max-w-sm space-y-4">
            <BrandLogo className="h-10" />
            <p className="font-editorial text-lg italic text-gold/95">
              {BRAND.tagline}
            </p>
            <p className="text-sm text-gold/70">
              Official company address and contact details will be added here.
            </p>
          </div>

          {/* Section links */}
          <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-gold/80 transition-colors hover:text-sky-blue"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-gold/15 pt-8 text-xs text-gold/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>Static Editorial Preview — Placeholder Content</p>
        </div>
      </div>
    </footer>
  );
}

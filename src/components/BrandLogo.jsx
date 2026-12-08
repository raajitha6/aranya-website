import { BRAND } from '../data/brand';

/**
 * Renders the official Aranya logo PNG while strictly preserving
 * its original 3:1 aspect ratio and preventing distortion.
 */
export default function BrandLogo({ className = 'h-9', priority = false }) {
  return (
    <img
      src={BRAND.logoSrc}
      alt={BRAND.logoAlt}
      width={2172}
      height={724}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={`aspect-[3/1] w-auto object-contain select-none ${className}`}
    />
  );
}

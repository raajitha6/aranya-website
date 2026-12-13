import { site } from '../config/site';

/**
 * Renders the official supplied Aranya wordmark strictly preserving
 * its original 3:1 aspect ratio, orange lettering, and white outline.
 */
export default function BrandLogo({ className = 'h-9', priority = false }) {
  return (
    <picture className="inline-block shrink-0">
      <source srcSet="/home/aranya-logo.webp" type="image/webp" />
      <img
        src={site.logo}
        alt="Aranya"
        width={420}
        height={140}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`aspect-[3/1] w-auto object-contain select-none ${className}`}
      />
    </picture>
  );
}

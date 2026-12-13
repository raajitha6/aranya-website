import { site } from '../config/site';
import { homepage } from './data';

const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

export function homepageMetadata() {
  const canonical = site.origin && new URL('/', site.origin).href;
  const image = canonical ? new URL(homepage.image, canonical).href : homepage.image;
  const tags = [
    ['name', 'description', homepage.description],
    ['name', 'robots', canonical ? 'index, follow' : 'noindex, follow'],
    ['property', 'og:title', homepage.title],
    ['property', 'og:description', homepage.description],
    ['property', 'og:image', image],
    ['property', 'og:type', 'website'],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', homepage.title],
    ['name', 'twitter:description', homepage.description],
    ['name', 'twitter:image', image],
  ];

  if (canonical) tags.push(['property', 'og:url', canonical]);
  const metadata = [
    `<title>${escape(homepage.title)}</title>`,
    ...tags.map(([type, name, value]) => `<meta ${type}="${escape(name)}" content="${escape(value)}" />`),
    ...(canonical ? [`<link rel="canonical" href="${escape(canonical)}" />`] : []),
  ].join('\n');
  return {
    metadata,
    sitemap: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${canonical ? `<url><loc>${escape(canonical)}</loc></url>` : ''}</urlset>\n`,
    robots: canonical ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', canonical)}\n` : 'User-agent: *\nDisallow: /\n',
  };
}

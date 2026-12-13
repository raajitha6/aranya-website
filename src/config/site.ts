function publicUrl(value?: string): string | undefined {
  if (!value) return;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
  } catch {
    return;
  }
}

const configuredOrigin = publicUrl(import.meta.env.VITE_SITE_URL);
const number = import.meta.env.VITE_WHATSAPP_NUMBER?.trim().replace(/^\+/, '');

export const site = {
  name: 'Aranya Milk',
  tagline: 'Nature’s goodness in every drop.',
  city: 'Hyderabad, Telangana',
  origin: configuredOrigin && new URL(configuredOrigin).origin,
  whatsapp: /^\d{8,15}$/.test(number ?? '') ? number : undefined,
  app: publicUrl(import.meta.env.VITE_ARANYA_APP_URL),
  logo: '/brand/aranya-logo.png',
};

export function enquiryUrl(subject?: string) {
  if (!site.whatsapp) return;
  const text = subject
    ? `Hello Aranya Milk, I’d like to enquire about ${subject} in Hyderabad.`
    : 'Hello Aranya Milk, I’d like to enquire about products and delivery in Hyderabad.';
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}


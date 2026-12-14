export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface ChapterIndexItem {
  id: string;
  number: string;
  label: string;
  theme: 'dark' | 'light' | 'violet';
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Our Farm', href: '#farm' },
  { label: 'Our Process', href: '#process' },
  { label: 'Products', href: '#products' },
  { label: 'Hyderabad Delivery', href: '#delivery' },
  { label: 'Our Story', href: '#story' },
];

export const STORY_CHAPTERS: readonly ChapterIndexItem[] = [
  { id: 'hero', number: '01', label: 'A Journey Begins Here', theme: 'dark' },
  { id: 'farm', number: '02', label: 'The Source', theme: 'dark' },
  { id: 'transport', number: '03', label: 'The Journey', theme: 'dark' },
  { id: 'receiving', number: '04', label: 'The Arrival', theme: 'dark' },
  { id: 'process', number: '05', label: 'The Process', theme: 'dark' },
  { id: 'products', number: '06', label: 'The Product Reveal', theme: 'violet' },
  { id: 'delivery', number: '07', label: 'Hyderabad Delivery', theme: 'light' },
  { id: 'story', number: '08', label: 'Everyday Aranya', theme: 'light' },
  { id: 'final-cta', number: '09', label: 'Bring Home the Goodness', theme: 'dark' },
];

export const DELIVERY_CONFIG: { confirmed: boolean; pincodes: readonly string[] } = {
  confirmed: false,
  pincodes: [],
};

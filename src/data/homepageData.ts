export interface NavItem {
  label: string;
  href: string;
}

export interface ChapterIndexItem {
  id: string;
  number: string;
  label: string;
  theme: 'dark' | 'light' | 'violet';
}

export interface FactoryBeat {
  id: string;
  label: string;
  caption: string;
  start: number;
}

export interface ProductItem {
  id: string;
  name: string;
  image: string;
  alt: string;
  description: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Our Farm', href: '/our-farm' },
  { label: 'Our Process', href: '/our-process' },
  { label: 'Products', href: '/products' },
  { label: 'Hyderabad Delivery', href: '/delivery-areas' },
  { label: 'Our Story', href: '/our-story' },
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

export const FACTORY_BEATS: readonly FactoryBeat[] = [
  { id: 'factory-receiving', label: '01 · Arrival', caption: 'Fresh milk enters the facility.', start: 0 },
  { id: 'factory-pipes', label: '02 · Processing', caption: 'Stainless-steel vessels and enclosed lines.', start: 2.5 },
  { id: 'factory-people', label: '03 · Care & Control', caption: 'People and processes working in sync.', start: 4.5 },
  { id: 'factory-packing', label: '04 · Packaging', caption: 'Filled and sealed into Aranya milk pouches.', start: 6.5 },
  { id: 'factory-dispatch', label: '05 · Ready', caption: 'Inspected and arranged for the next stage.', start: 8.4 },
];

export const PRODUCTS_COLLECTION: readonly ProductItem[] = [
  {
    id: 'a2-cow-milk',
    name: 'A2 Cow Milk',
    image: '/home/cow.webp',
    alt: 'A glass of Aranya A2 Cow Milk on a muted green pedestal.',
    description: 'For a morning glass, a bowl of cereal, or an everyday cup of chai.',
  },
  {
    id: 'buffalo-milk',
    name: 'Buffalo Milk',
    image: '/home/buffalo.webp',
    alt: 'A glass of Aranya Buffalo Milk on a lilac pedestal.',
    description: 'Rich and creamy for filter coffee, tea, and homemade sweets.',
  },
  {
    id: 'curd',
    name: 'Curd',
    image: '/home/curd.webp',
    alt: 'Thick set Aranya Curd served in a ceramic bowl on a sky-blue pedestal.',
    description: 'Thick, smooth, and comforting for daily meals and fresh raita.',
  },
  {
    id: 'ghee',
    name: 'Ghee',
    image: '/home/ghee.webp',
    alt: 'Golden Aranya Ghee in a traditional brass bowl with spoon.',
    description: 'A golden spoonful for warm rotis, steamed rice, and family recipes.',
  },
];

export const DELIVERY_CONFIG: { confirmed: boolean; pincodes: readonly string[] } = {
  confirmed: false,
  pincodes: [],
};

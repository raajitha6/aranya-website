export type AranyaVesselType = 'tall-glass' | 'tumbler-glass' | 'ceramic-bowl' | 'brass-jar';

export type AranyaLiquidType = 'cow-milk' | 'buffalo-milk' | 'curd' | 'ghee';

export type AranyaAnimationType = 'milk-pour' | 'rich-pour' | 'creamy-settle' | 'golden-pour';

export interface AranyaProductSpec {
  id: 'a2-cow-milk' | 'buffalo-milk' | 'curd' | 'ghee';
  number: string;
  name: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  productImage: string;
  imageAlt: string;
  vessel: AranyaVesselType;
  liquidType: AranyaLiquidType;
  animation: AranyaAnimationType;
  liquidTopColor: string;
  liquidBottomColor: string;
  streamColor: string;
  ctaLabel: string;
  ctaAnchor: `#${string}`;
}

export const ARANYA_PRODUCTS: readonly AranyaProductSpec[] = [
  {
    id: 'a2-cow-milk',
    number: '01',
    name: 'A2 Cow Milk',
    shortLabel: 'A2 Cow Milk',
    subtitle: "Nature's goodness in every drop.",
    description: 'For a morning glass, a bowl of cereal, or an everyday cup of chai.',
    productImage: '/home/cow.webp',
    imageAlt: 'A glass of Aranya A2 Cow Milk served on a muted green pedestal.',
    vessel: 'tall-glass',
    liquidType: 'cow-milk',
    animation: 'milk-pour',
    liquidTopColor: '#ffffff',
    liquidBottomColor: '#f5ebd8',
    streamColor: '#fffdf8',
    ctaLabel: 'Explore Product',
    ctaAnchor: '#delivery',
  },
  {
    id: 'buffalo-milk',
    number: '02',
    name: 'Buffalo Milk',
    shortLabel: 'Buffalo Milk',
    subtitle: 'Rich goodness for everyday moments.',
    description: 'Rich and creamy for filter coffee, tea, and homemade sweets.',
    productImage: '/home/buffalo.webp',
    imageAlt: 'A glass of Aranya Buffalo Milk served on a lilac pedestal.',
    vessel: 'tumbler-glass',
    liquidType: 'buffalo-milk',
    animation: 'rich-pour',
    liquidTopColor: '#ffffff',
    liquidBottomColor: '#efe4d0',
    streamColor: '#fffcf5',
    ctaLabel: 'Explore Product',
    ctaAnchor: '#delivery',
  },
  {
    id: 'curd',
    number: '03',
    name: 'Aranya Curd',
    shortLabel: 'Curd',
    subtitle: 'Everyday goodness, made for your table.',
    description: 'Thick, smooth, and comforting for daily meals and fresh raita.',
    productImage: '/home/curd.webp',
    imageAlt: 'Thick set Aranya Curd served in a ceramic bowl on a sky-blue pedestal.',
    vessel: 'ceramic-bowl',
    liquidType: 'curd',
    animation: 'creamy-settle',
    liquidTopColor: '#fffef9',
    liquidBottomColor: '#ebe1cd',
    streamColor: '#fffdf7',
    ctaLabel: 'Explore Product',
    ctaAnchor: '#delivery',
  },
  {
    id: 'ghee',
    number: '04',
    name: 'Aranya Ghee',
    shortLabel: 'Ghee',
    subtitle: 'A golden touch of goodness.',
    description: 'A golden spoonful for warm rotis, steamed rice, and family recipes.',
    productImage: '/home/ghee.webp',
    imageAlt: 'Golden Aranya Ghee in a traditional brass bowl with spoon.',
    vessel: 'brass-jar',
    liquidType: 'ghee',
    animation: 'golden-pour',
    liquidTopColor: '#ffe073',
    liquidBottomColor: '#d98600',
    streamColor: '#ffd147',
    ctaLabel: 'Explore Product',
    ctaAnchor: '#delivery',
  },
];

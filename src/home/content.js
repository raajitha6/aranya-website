export const chapters = [
  ['home', 'Home'], ['source', 'Our Farm'], ['collection', 'The Collection'],
  ['quality', 'Quality'], ['process', 'Our Process'], ['products', 'Products'],
  ['delivery', 'Hyderabad Delivery'], ['everyday', 'Our Story'], ['contact', 'Aranya'],
];

// Set these from Aranya’s confirmed ordering channels.
export const ordering = { whatsapp: '', app: '' };

export function whatsappLink(message) {
  return ordering.whatsapp && `https://wa.me/${ordering.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Populate only with service areas confirmed by Aranya.
/** @type {{ confirmed: boolean, pincodes: readonly string[] }} */
export const delivery = { confirmed: false, pincodes: [] };

export const products = [
  { name: 'A2 Cow Milk', image: 'cow', alt: 'A glass of cow milk', description: 'For a morning glass, a bowl of cereal or a cup of chai.', href: '' },
  { name: 'Buffalo Milk', image: 'buffalo', alt: 'A tumbler of buffalo milk', description: 'A creamy pour for tea, coffee and homemade sweets.', href: '' },
  { name: 'Curd', image: 'curd', alt: 'A ceramic bowl of curd', description: 'Spoon into a bowl, stir into raita or serve with lunch.', href: '' },
  { name: 'Ghee', image: 'ghee', alt: 'Golden ghee in a brass bowl', description: 'A golden spoonful for hot rotis, dal and the recipes you grew up with.', href: '' },
];

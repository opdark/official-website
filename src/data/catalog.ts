/** Digital World platforms and Farms products, with their page slugs. */
export const platforms = [
  { key: 'agriErp', slug: 'agri-erp' },
  { key: 'pos', slug: 'pos' },
  { key: 'rentals', slug: 'rentals' },
  { key: 'savings', slug: 'savings' },
] as const;
export type PlatformKey = (typeof platforms)[number]['key'];

export const products = [
  { key: 'cabbage', slug: 'cabbage' },
  { key: 'ginger', slug: 'ginger' },
  { key: 'bellPepper', slug: 'bell-pepper' },
  { key: 'poultry', slug: 'poultry' },
] as const;
export type ProductKey = (typeof products)[number]['key'];

export const DIGITAL = '/arms/digital-world/';
export const FARMS = '/arms/farms/';

/* Gainsville product catalogue. Prices are in Nigerian naira (₦). */

export type Category = 'tees' | 'tanks' | 'bottoms' | 'caps';

export interface Variant {
  id: string;
  label: string;
  hex: string;
  front: string;
  back?: string;
}

export interface Product {
  id: string;
  name: string;
  code: string;
  category: Category;
  price: number;
  badge?: 'BEST SELLER' | 'NEW' | 'LIMITED';
  description: string;
  fit: string;
  fabric: string;
  sizes: string[];
  variants: Variant[];
  hasPrintToggle?: boolean;
  printOptions?: { id: string; label: string }[];
}

const APPAREL_SIZES = ['S', 'M', 'L', 'XL', '2XL'];
const ONE_SIZE = ['One Size'];

export const CATEGORIES: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'tees', label: 'Tees' },
  { id: 'tanks', label: 'Tanks' },
  { id: 'bottoms', label: 'Bottoms' },
  { id: 'caps', label: 'Caps' },
];

// Keep this list aligned with the current Gainsville collection and price list.
const catalogue: Array<[string, string, Category, number, string]> = [
  ['gainsville-original-tee', 'Gainsville Original T-shirt', 'tees', 40000, 'The original Gainsville tee, made for training days and everyday wear.'],
  ['gainsville-original-tank', 'Gainsville Original Tank', 'tanks', 35000, 'The classic Gainsville tank with an easy athletic fit.'],
  ['gainsville-sleeveless-tee', 'Gainsville Sleeveless T-shirt', 'tees', 36500, 'A sleeveless take on the Gainsville essential.'],
  ['athletic-club-net-tee', 'Athletic Club Net T-shirt', 'tees', 40000, 'Athletic Club graphic on a breathable net-style tee.'],
  ['gainsville-original-jogger-shorts', 'Gainsville Original Jogger Shorts', 'bottoms', 38500, 'Relaxed jogger shorts for lifting, moving and off-duty days.'],
  ['gainsville-original-retro-joggers', 'Gainsville Original Retro Joggers', 'bottoms', 57000, 'Retro-inspired Gainsville joggers with a relaxed silhouette.'],
  ['barrel-joggers', 'Barrel Joggers', 'bottoms', 67500, 'Statement barrel-leg joggers with a roomy, stacked fit.'],
  ['gainsville-original-female-shorts', 'Gainsville Original Female Shorts', 'bottoms', 34500, 'Gainsville original shorts designed for her.'],
  ['gainsville-original-female-tee', 'Gainsville Original Female T-shirt', 'tees', 36500, 'The original Gainsville tee, designed for her.'],
  ['gainsville-original-hat', 'Gainsville Original Hat (Logo)', 'caps', 32500, 'A classic Gainsville cap finished with the logo.'],
  ['sf-arm-cut-sleeveless', 'SF Arm-cut Sleeveless', 'tanks', 43500, 'An arm-cut sleeveless style from the Find Your Strength collection.'],
  ['fys-arm-cut-sleeveless', 'FYS Arm-cut Sleeveless', 'tanks', 40500, 'Find Your Strength arm-cut sleeveless for unrestricted movement.'],
  ['fys-socks', 'FYS Socks', 'bottoms', 8600, 'Find Your Strength everyday athletic socks.'],
  ['gainsville-athletic-club-hat', 'Gainsville Athletic Club Hat', 'caps', 32000, 'A Gainsville Athletic Club cap for training and beyond.'],
  ['sins-tee', 'SINS T-shirt', 'tees', 36500, 'Strong Is The New Sexy. A statement Gainsville tee.'],
  ['sins-tank-top', 'SINS Tank Top', 'tanks', 31500, 'Strong Is The New Sexy in an easy-wearing tank.'],
  ['sins-hat', 'SINS Hat', 'caps', 32500, 'Strong Is The New Sexy cap.'],
  ['gainsville-nw-tee', 'Gainsville NW T-shirt', 'tees', 42500, 'Not Weak: a confident Gainsville graphic tee.'],
  ['pain-tee', 'Pain T-shirt', 'tees', 47500, 'A Pain collection graphic tee built for the work.'],
  ['twin-tiger-tank', 'Twin-Tiger Tank', 'tanks', 37000, 'Twin Tiger graphic on a training-ready tank.'],
  ['ekun-tank', 'Ekun Tank', 'tanks', 31500, 'Ekun collection tank with an athletic cut.'],
];

export const PRODUCTS: Product[] = catalogue.map(([id, name, category, price, description], index) => {
  const slug = String(id);
  const isCap = category === 'caps';
  const isSocks = slug === 'fys-socks';
  const imageBySlug: Record<string, string> = {
    'barrel-joggers': '/products/jogger-brown.jpg',
    'gainsville-original-jogger-shorts': '/products/shorts-grey.jpg',
    'gainsville-original-tee': '/products/archtee-black.jpg',
    'gainsville-original-tank': '/products/muscletank-black.jpg',
    'gainsville-sleeveless-tee': '/products/muscletank-charcoal.jpg',
    'gainsville-original-hat': '/products/cap-black-logo.jpg',
    'gainsville-athletic-club-hat': '/products/cap-navy-logo.jpg',
    'fys-arm-cut-sleeveless': '/products/fys-grey-front.jpg',
    'sf-arm-cut-sleeveless': '/products/muscletank-silver.jpg',
    'sins-tee': '/products/sints-black.jpg',
    'sins-tank-top': '/products/ruche-black.jpg',
    'twin-tiger-tank': '/products/tigermuscle-charcoal.jpg',
    'fys-socks': '/products/fys-statement.jpg',
  };
  return {
    id: slug,
    name: String(name),
    code: `GN-${String(index + 1).padStart(3, '0')}`,
    category: category as Category,
    price: Number(price),
    description: String(description),
    fit: isCap ? 'One size — adjustable' : isSocks ? 'Athletic fit' : 'Relaxed athletic fit',
    fabric: isCap ? 'Cotton twill' : isSocks ? 'Cotton blend' : 'Cotton jersey',
    sizes: isCap ? ONE_SIZE : isSocks ? ['S/M', 'L/XL'] : APPAREL_SIZES,
    variants: [{
      id: 'black',
      label: 'Classic',
      hex: '#26262A',
      front: imageBySlug[slug] ?? (isCap ? '/products/cap-black-logo.jpg' : '/products/archtee-black.jpg'),
    }],
  };
});

export const SIZES = APPAREL_SIZES;

export function formatNaira(n: number): string {
  return '₦' + n.toLocaleString('en-NG');
}

/* Gainsville product catalogue. Prices are in Nigerian naira (₦). */

export type Category = 'tees' | 'tanks' | 'bottoms' | 'caps' | 'socks';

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
const SOCK_SIZES = ['S/M', 'L/XL'];

export const CATEGORIES: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'tees', label: 'Tees' },
  { id: 'tanks', label: 'Tanks' },
  { id: 'bottoms', label: 'Bottoms' },
  { id: 'caps', label: 'Caps' },
  { id: 'socks', label: 'Socks' },
];

/* ── Colour tokens ─────────────────────────────────────────────── */
const BLACK = { hex: '#26262A' };
const CHARCOAL = { hex: '#4B4B4E' };
const GREY = { hex: '#9E9C97' };
const LIGHT_GREY = { hex: '#D8D6D2' };
const WHITE = { hex: '#F1EEE7' };
const CREAM = { hex: '#E9DFC4' };
const NAVY = { hex: '#2C3247' };
const GREEN = { hex: '#3E5B45' };
const PINK = { hex: '#E8A9A5' };
const HOT_PINK = { hex: '#E93D86' };
const PURPLE = { hex: '#6A5B7E' };
const SAGE = { hex: '#CFD3C4' };
const BURGUNDY = { hex: '#6E3B46' };
const TAN = { hex: '#B99A7B' };
const ASH = { hex: '#B9B7B2' };

const v = (id: string, label: string, colour: { hex: string }, front: string, back?: string): Variant => ({
  id,
  label,
  hex: colour.hex,
  front,
  back,
});

interface Spec {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  fit: string;
  fabric: string;
  sizes?: string[];
  badge?: 'BEST SELLER' | 'NEW' | 'LIMITED';
  variants: Variant[];
}

// Keep this list aligned with the current Gainsville collection and price list.
const catalogue: Spec[] = [
  {
    id: 'gainsville-original-tee',
    name: 'Gainsville Original T-shirt',
    category: 'tees',
    price: 40000,
    description:
      'The original Gainsville tee — heavyweight cotton, boxy body and the arch logo across the chest. The one that started it all.',
    fit: 'Relaxed athletic fit',
    fabric: 'Heavyweight cotton jersey',
    variants: [
      v('black', 'Black', BLACK, '/products/archtee-black.jpg'),
      v('green', 'Forest Green', GREEN, '/products/archtee-green.jpg'),
      v('pink', 'Dusty Pink', PINK, '/products/archtee-pink.jpg'),
      v('white', 'Off White', WHITE, '/products/archtee-white.jpg'),
    ],
  },
  {
    id: 'gainsville-original-tank',
    name: 'Gainsville Original Tank',
    category: 'tanks',
    price: 35000,
    description:
      'The classic Gainsville tank in a washed cotton finish, cut wide at the shoulder for full range on pressing days.',
    fit: 'Relaxed athletic fit',
    fabric: 'Washed cotton jersey',
    variants: [
      v('charcoal', 'Washed Charcoal', CHARCOAL, '/products/tank-charcoal.jpg'),
      v('burgundy', 'Washed Burgundy', BURGUNDY, '/products/tank-burgundy.jpg'),
      v('navy', 'Washed Navy', NAVY, '/products/tank-navy.jpg'),
      v('tan', 'Washed Tan', TAN, '/products/tank-tan.jpg'),
    ],
  },
  {
    id: 'gainsville-sleeveless-tee',
    name: 'Gainsville Sleeveless T-shirt',
    category: 'tees',
    price: 36500,
    description:
      'A sleeveless take on the Gainsville essential. Ribbed neck, dropped armhole, arch logo front and centre.',
    fit: 'Relaxed athletic fit',
    fabric: 'Cotton jersey',
    variants: [
      v('black', 'Black', BLACK, '/products/sleeveless-black.jpg'),
      v('charcoal', 'Charcoal', CHARCOAL, '/products/sleeveless-charcoal.jpg'),
      v('silver', 'Silver', LIGHT_GREY, '/products/sleeveless-silver.jpg'),
    ],
  },
  {
    id: 'athletic-club-net-tee',
    name: 'Athletic Club Net T-shirt',
    category: 'tees',
    price: 40000,
    description:
      'Athletic Club net jersey with a mesh body, contrast yoke and MMXXII back scripture. Built for the pitch and the street.',
    fit: 'Boxy athletic fit',
    fabric: 'Breathable mesh polyester',
    badge: 'NEW',
    variants: [
      v('black', 'Black', BLACK, '/products/mesh-jersey-front.jpg', '/products/mesh-jersey-back.jpg'),
    ],
  },
  {
    id: 'gainsville-original-jogger-shorts',
    name: 'Gainsville Original Jogger Shorts',
    category: 'bottoms',
    price: 38500,
    description:
      'Relaxed jogger shorts in heavyweight fleece with a drawcord waist and side pockets. Lifting, moving and off-duty days.',
    fit: 'Relaxed fit — above the knee',
    fabric: 'Heavyweight cotton fleece',
    variants: [
      v('black', 'Washed Black', BLACK, '/products/shorts-black.jpg'),
      v('grey', 'Heather Grey', LIGHT_GREY, '/products/shorts-grey.jpg'),
      v('purple', 'Washed Purple', PURPLE, '/products/shorts-purple.jpg'),
    ],
  },
  {
    id: 'gainsville-original-retro-joggers',
    name: 'Gainsville Original Retro Joggers',
    category: 'bottoms',
    price: 57000,
    description:
      'Retro-inspired Gainsville joggers — soft washed fleece, elasticated cuff and a relaxed leg that stacks cleanly.',
    fit: 'Relaxed tapered fit',
    fabric: 'Washed cotton fleece',
    variants: [
      v('pink', 'Washed Pink', PINK, '/products/jogger-pink.jpg'),
      v('purple', 'Washed Purple', PURPLE, '/products/jogger-purple.jpg'),
    ],
  },
  {
    id: 'barrel-joggers',
    name: 'Barrel Joggers',
    category: 'bottoms',
    price: 67500,
    description:
      'Statement barrel-leg joggers with a roomy, stacked silhouette and deep pockets. The loudest leg in the line-up.',
    fit: 'Barrel fit — wide leg, stacked',
    fabric: 'Heavyweight cotton fleece',
    variants: [
      v('black', 'Washed Black', BLACK, '/products/jogger-black.jpg'),
      v('brown', 'Washed Brown', TAN, '/products/jogger-brown.jpg'),
      v('charcoal', 'Washed Charcoal', CHARCOAL, '/products/jogger-charcoal.jpg'),
      v('grey', 'Heather Grey', LIGHT_GREY, '/products/jogger-grey.jpg'),
    ],
  },
  {
    id: 'gainsville-original-female-shorts',
    name: 'Gainsville Original Female Shorts',
    category: 'bottoms',
    price: 34500,
    description:
      'Gainsville originals cut for her — soft fleece shorts with a drawcord waist and the logo printed front and back.',
    fit: 'Relaxed female fit — short leg',
    fabric: 'Cotton fleece',
    variants: [
      v('grey', 'Heather Grey', LIGHT_GREY, '/products/female-shorts-grey.jpg', '/products/female-shorts-grey-back.jpg'),
      v('black', 'Washed Black', BLACK, '/products/female-shorts-black.jpg', '/products/female-shorts-black-back.jpg'),
      v('navy', 'Navy', NAVY, '/products/female-shorts-navy.jpg', '/products/female-shorts-navy-back.jpg'),
      v('pink', 'Hot Pink', HOT_PINK, '/products/female-shorts-pink.jpg', '/products/female-shorts-pink-back.jpg'),
    ],
  },
  {
    id: 'gainsville-original-female-tee',
    name: 'Gainsville Original Female T-shirt',
    category: 'tees',
    price: 36500,
    description:
      'The original Gainsville tee, designed for her. Shorter body, softened shoulders and the arch logo across the chest.',
    fit: 'Relaxed female fit',
    fabric: 'Cotton jersey',
    variants: [
      v('black', 'Washed Black', BLACK, '/products/female-tee-black.jpg', '/products/female-tee-black-back.jpg'),
      v('light-grey', 'Light Grey', LIGHT_GREY, '/products/female-tee-light-grey.jpg', '/products/female-tee-light-grey-back.jpg'),
      v('pink', 'Dusty Pink', PINK, '/products/female-tee-pink.jpg', '/products/female-tee-pink-back.jpg'),
      v('green', 'Forest Green', GREEN, '/products/female-tee-green.jpg', '/products/female-tee-green-back.jpg'),
    ],
  },
  {
    id: 'gainsville-original-hat',
    name: 'Gainsville Original Hat (Logo)',
    category: 'caps',
    price: 32500,
    description: 'A classic cotton-twill cap finished with the embroidered Gainsville monogram.',
    fit: 'One size — adjustable',
    fabric: 'Cotton twill',
    sizes: ONE_SIZE,
    variants: [
      v('black', 'Black', BLACK, '/products/cap-black-logo.jpg'),
      v('grey', 'Grey', GREY, '/products/cap-grey-logo.jpg'),
      v('cream', 'Cream', CREAM, '/products/cap-cream-logo.jpg'),
      v('white', 'Off White', WHITE, '/products/cap-white-logo.jpg'),
      v('navy', 'Navy', NAVY, '/products/cap-navy-logo.jpg'),
    ],
  },
  {
    id: 'sf-arm-cut-sleeveless',
    name: 'SF Arm-cut Sleeveless',
    category: 'tanks',
    price: 43500,
    description:
      'An arm-cut sleeveless built for unrestricted movement — raw edges, deep armholes and a washed hand feel.',
    fit: 'Arm-cut athletic fit',
    fabric: 'Washed cotton jersey',
    variants: [
      v('silver', 'Silver', LIGHT_GREY, '/products/sleeveless-silver.jpg'),
    ],
  },
  {
    id: 'fys-arm-cut-sleeveless',
    name: 'FYS Arm-cut Sleeveless',
    category: 'tanks',
    price: 40500,
    description:
      'Find Your Strength. Arm-cut sleeveless with the full FYS graphic across the chest and the creed printed on the back.',
    fit: 'Arm-cut athletic fit',
    fabric: 'Washed cotton jersey',
    badge: 'NEW',
    variants: [
      v('grey', 'Washed Grey', GREY, '/products/fys-armcut-grey.jpg', '/products/fys-armcut-grey-back.jpg'),
      v('charcoal', 'Washed Charcoal', CHARCOAL, '/products/fys-armcut-charcoal.jpg', '/products/fys-armcut-charcoal-back.jpg'),
    ],
  },
  {
    id: 'fys-socks',
    name: 'FYS Socks',
    category: 'socks',
    price: 8600,
    description:
      'Find Your Strength crew socks — ribbed cuff, cushioned footbed and the wordmark at the ankle. Sold in black or white.',
    fit: 'Mid-calf crew — cushioned footbed',
    fabric: 'Cotton-blend knit',
    sizes: SOCK_SIZES,
    badge: 'NEW',
    variants: [
      v('black', 'Black', BLACK, '/products/fys-socks-black.jpg'),
      v('white', 'White', WHITE, '/products/fys-socks-white.jpg'),
    ],
  },
  {
    id: 'gainsville-athletic-club-hat',
    name: 'Gainsville Athletic Club Hat',
    category: 'caps',
    price: 32000,
    description:
      'The Gainsville Athletic Club cap — unstructured crown, curved brim and club branding. Training and everything after.',
    fit: 'One size — adjustable',
    fabric: 'Cotton twill',
    sizes: ONE_SIZE,
    variants: [
      v('navy', 'Navy', NAVY, '/products/cap-navy-logo.jpg'),
    ],
  },
  {
    id: 'sins-tee',
    name: 'SINS T-shirt',
    category: 'tees',
    price: 36500,
    description:
      'Strong Is The New Sexy. A statement Gainsville tee with a soft hand feel and the SINS wordmark across the chest.',
    fit: 'Relaxed athletic fit',
    fabric: 'Cotton jersey',
    variants: [
      v('black', 'Washed Black', BLACK, '/products/sints-black.jpg'),
      v('green', 'Forest Green', GREEN, '/products/sints-green.jpg'),
      v('pink', 'Dusty Pink', PINK, '/products/sints-pink.jpg'),
      v('white', 'Off White', WHITE, '/products/sints-white.jpg'),
    ],
  },
  {
    id: 'sins-tank-top',
    name: 'SINS Tank Top',
    category: 'tanks',
    price: 31500,
    description:
      'Strong Is The New Sexy in an easy-wearing tank — ruched side seams, scooped armhole and a soft washed finish.',
    fit: 'Relaxed athletic fit',
    fabric: 'Washed cotton jersey',
    variants: [
      v('black', 'Washed Black', BLACK, '/products/ruche-black.jpg'),
      v('purple', 'Washed Purple', PURPLE, '/products/ruche-purple.jpg'),
      v('pink', 'Dusty Pink', PINK, '/products/ruche-pink.jpg'),
      v('sage', 'Washed Sage', SAGE, '/products/ruche-sage.jpg'),
    ],
  },
  {
    id: 'sins-hat',
    name: 'SINS Hat',
    category: 'caps',
    price: 32500,
    description: 'The Strong Is The New Sexy cap — cotton twill, curved brim and the slogan stitched across the front.',
    fit: 'One size — adjustable',
    fabric: 'Cotton twill',
    sizes: ONE_SIZE,
    variants: [
      v('black', 'Black', BLACK, '/products/cap-black-text.jpg'),
      v('grey', 'Grey', GREY, '/products/cap-grey-text.jpg'),
      v('cream', 'Cream', CREAM, '/products/cap-cream-text.jpg'),
      v('white', 'Off White', WHITE, '/products/cap-white-text.jpg'),
      v('navy', 'Navy', NAVY, '/products/cap-navy-text.jpg'),
    ],
  },
  {
    id: 'gainsville-nw-tee',
    name: 'Gainsville NW T-shirt',
    category: 'tees',
    price: 42500,
    description:
      'Not Weak. Heavyweight tee with a club badge on the chest and the GAINSVILLE back print hitting across the shoulders.',
    fit: 'Boxy athletic fit',
    fabric: 'Heavyweight cotton jersey',
    variants: [
      v('black-black', 'Black / Black Print', BLACK, '/products/untrained-black-black-front.jpg', '/products/untrained-black-black-back.jpg'),
      v('black-grey', 'Black / Grey Print', BLACK, '/products/untrained-black-grey-front.jpg', '/products/untrained-black-grey-back.jpg'),
      v('black-red', 'Black / Red Print', BLACK, '/products/untrained-black-red-front.jpg', '/products/untrained-black-red-back.jpg'),
      v('grey-black', 'Grey / Black Print', LIGHT_GREY, '/products/untrained-grey-black-front.jpg', '/products/untrained-grey-black-back.jpg'),
      v('grey-red', 'Grey / Red Print', LIGHT_GREY, '/products/untrained-grey-red-front.jpg', '/products/untrained-grey-red-back.jpg'),
      v('navy-white', 'Navy / White Print', NAVY, '/products/untrained-navy-white-front.jpg', '/products/untrained-navy-white-back.jpg'),
      v('white-green', 'White / Green Print', WHITE, '/products/untrained-white-green-front.jpg', '/products/untrained-white-green-back.jpg'),
      v('white-red', 'White / Red Print', WHITE, '/products/untrained-white-red-front.jpg', '/products/untrained-white-red-back.jpg'),
    ],
  },
  {
    id: 'pain-tee',
    name: 'Pain T-shirt',
    category: 'tees',
    price: 47500,
    description:
      'A Pain collection graphic tee built for the work — cracked print at the chest, the full manifesto printed across the back.',
    fit: 'Relaxed athletic fit',
    fabric: 'Cotton jersey',
    variants: [
      v('black', 'Washed Black', BLACK, '/products/zeal-black-front.jpg', '/products/zeal-black-back.jpg'),
      v('navy', 'Washed Navy', NAVY, '/products/zeal-navy-front.jpg', '/products/zeal-navy-back.jpg'),
      v('grey', 'Washed Grey', CHARCOAL, '/products/zeal-grey-front.jpg', '/products/zeal-grey-back.jpg'),
      v('ash', 'Ash Grey', ASH, '/products/zeal-ash-front.jpg', '/products/zeal-ash-back.jpg'),
      v('pink', 'Hot Pink', HOT_PINK, '/products/zeal-pink-front.jpg', '/products/zeal-pink-back.jpg'),
    ],
  },
  {
    id: 'twin-tiger-tank',
    name: 'Twin-Tiger Tank',
    category: 'tanks',
    price: 37000,
    description:
      'Twin Tiger. Gainsville arch logo front, a mirrored pair of tigers across the back. Washed cotton, arm-cut shoulders.',
    fit: 'Arm-cut athletic fit',
    fabric: 'Washed cotton jersey',
    variants: [
      v('grey', 'Washed Grey', GREY, '/products/fys-grey-front.jpg', '/products/fys-grey-back.jpg'),
      v('charcoal', 'Washed Charcoal', CHARCOAL, '/products/twin-tiger-charcoal.jpg'),
      v('burgundy', 'Washed Burgundy', BURGUNDY, '/products/twin-tiger-burgundy.jpg'),
      v('navy', 'Washed Navy', NAVY, '/products/twin-tiger-navy.jpg'),
      v('tan', 'Washed Tan', TAN, '/products/twin-tiger-tan.jpg'),
    ],
  },
  {
    id: 'ekun-tank',
    name: 'Ekun Tank',
    category: 'tanks',
    price: 31500,
    description:
      'Ekun — the tiger. An arm-cut tank with an athletic line through the body and a washed, lived-in finish.',
    fit: 'Arm-cut athletic fit',
    fabric: 'Washed cotton jersey',
    variants: [
      v('charcoal', 'Washed Charcoal', CHARCOAL, '/products/tank-charcoal.jpg'),
    ],
  },
];

export const PRODUCTS: Product[] = catalogue.map((spec, index) => ({
  id: spec.id,
  name: spec.name,
  code: `GN-${String(index + 1).padStart(3, '0')}`,
  category: spec.category,
  price: spec.price,
  badge: spec.badge,
  description: spec.description,
  fit: spec.fit,
  fabric: spec.fabric,
  sizes: spec.sizes ?? APPAREL_SIZES,
  variants: spec.variants,
}));

export const SIZES = APPAREL_SIZES;

export function formatNaira(n: number): string {
  return '₦' + n.toLocaleString('en-NG');
}

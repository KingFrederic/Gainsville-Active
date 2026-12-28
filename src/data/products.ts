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
const OLIVE = { hex: '#565B3D' };
const PINK = { hex: '#E8A9A5' };
const HOT_PINK = { hex: '#E93D86' };
const PURPLE = { hex: '#6A5B7E' };
const SAGE = { hex: '#CFD3C4' };
const BURGUNDY = { hex: '#6E3B46' };
const TAN = { hex: '#B99A7B' };
const ASH = { hex: '#B9B7B2' };
const SKY = { hex: '#B9D5EE' };
const BLUE = { hex: '#4F608D' };
const ORANGE = { hex: '#E77826' };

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

// Synced to the supplied 2026 collection lookbook. Prices and size options are
// retained from the existing storefront because the lookbook contains no prices.
// Variants are ordered so a non-black colourway is the initial selection wherever
// the lookbook offers one; category-leading cards also start with a non-black look.
const catalogue: Spec[] = [
  {
    id: 'barrel-joggers',
    name: 'Barrel Joggers',
    category: 'bottoms',
    price: 68500,
    description: 'Statement barrel-leg joggers with a roomy, stacked silhouette and deep pockets.',
    fit: 'Barrel fit — wide leg, stacked',
    fabric: 'Heavyweight cotton fleece',
    variants: [
      v('brown', 'Washed Brown', TAN, '/products/jogger-brown.jpg'),
      v('grey', 'Heather Grey', LIGHT_GREY, '/products/jogger-grey.jpg'),
      v('charcoal', 'Washed Charcoal', CHARCOAL, '/products/jogger-charcoal.jpg'),
      v('purple', 'Washed Purple', PURPLE, '/products/jogger-purple.jpg'),
      v('black', 'Washed Black', BLACK, '/products/jogger-black.jpg'),
      v('pink', 'Washed Pink', PINK, '/products/jogger-pink.jpg'),
    ],
  },
  {
    id: 'gainsville-original-jogger-shorts',
    name: 'Gainsville Original Jogger Shorts',
    category: 'bottoms',
    price: 42500,
    description: 'Relaxed fleece shorts with a drawcord waist and side pockets.',
    fit: 'Relaxed fit — above the knee',
    fabric: 'Heavyweight cotton fleece',
    variants: [
      v('grey', 'Heather Grey', LIGHT_GREY, '/products/shorts-grey.jpg'),
      v('purple', 'Washed Purple', PURPLE, '/products/shorts-purple.jpg'),
      v('black', 'Washed Black', BLACK, '/products/shorts-black.jpg'),
    ],
  },
  {
    id: 'gainsville-original-female-tee',
    name: 'Gainsville Original Female T-shirt',
    category: 'tees',
    price: 36500,
    description: 'The Gainsville original tee for her, with a relaxed shape and arch print across the chest.',
    fit: 'Relaxed female fit',
    fabric: 'Cotton jersey',
    variants: [
      v('offwhite', 'Off White', WHITE, '/products/female-tee-light-grey.jpg'),
      v('pink', 'Dusty Pink', PINK, '/products/female-tee-pink.jpg'),
      v('green', 'Forest Green', GREEN, '/products/female-tee-green.jpg'),
      v('sky', 'Sky Blue', SKY, '/products/catalog-female-tee-sky.jpg'),
      v('navy', 'Navy', NAVY, '/products/catalog-female-tee-navy.jpg'),
      v('black', 'Washed Black', BLACK, '/products/female-tee-black.jpg'),
    ],
  },
  {
    id: 'sins-tee',
    name: 'Gainsville SINS T-shirt',
    category: 'tees',
    price: 36500,
    description: 'Strong Is The New Sexy. A statement tee with the SINS wordmark across the chest.',
    fit: 'Relaxed athletic fit',
    fabric: 'Cotton jersey',
    variants: [
      v('grey', 'Light Grey', LIGHT_GREY, '/products/catalog-sins-tee-grey.jpg'),
      v('pink', 'Pink', PINK, '/products/catalog-sins-tee-pink.jpg'),
      v('tan', 'Tan', TAN, '/products/catalog-sins-tee-tan.jpg'),
      v('black', 'Black', BLACK, '/products/catalog-sins-tee-black.jpg'),
    ],
  },
  {
    id: 'sins-tank-top',
    name: 'SINS Tank Top',
    category: 'tanks',
    price: 31500,
    description: 'A ruched SINS tank featuring the collection tiger graphic, with a matching back print.',
    fit: 'Relaxed athletic fit',
    fabric: 'Washed cotton jersey',
    variants: [
      v('purple', 'Washed Purple', PURPLE, '/products/ruche-purple.jpg', '/products/ruche-purple-back.jpg'),
      v('pink', 'Dusty Pink', PINK, '/products/ruche-pink.jpg', '/products/ruche-pink-back.jpg'),
      v('sage', 'Washed Sage', SAGE, '/products/ruche-sage.jpg', '/products/ruche-sage-back.jpg'),
      v('cream', 'Cream', CREAM, '/products/catalog-sins-tank-cream-front.jpg', '/products/catalog-sins-tank-cream-back.jpg'),
      v('black', 'Washed Black', BLACK, '/products/ruche-black.jpg', '/products/ruche-black-back.jpg'),
    ],
  },
  {
    id: 'gainsville-original-tee',
    name: 'Gainsville Original T-shirt',
    category: 'tees',
    price: 40000,
    description: 'The original Gainsville arch tee in heavyweight cotton.',
    fit: 'Relaxed athletic fit',
    fabric: 'Heavyweight cotton jersey',
    variants: [v('black', 'Black', BLACK, '/products/archtee-black-updated.jpg', '/products/archtee-black-back.jpg')],
  },
  {
    id: 'gainsville-nw-tee',
    name: 'Gainsville NW T-shirt',
    category: 'tees',
    price: 42500,
    description: 'Not Weak. A boxy Gainsville tee with a chest badge and large back print.',
    fit: 'Boxy athletic fit',
    fabric: 'Heavyweight cotton jersey',
    variants: [
      v('grey-black', 'Grey / Black Print', LIGHT_GREY, '/products/untrained-grey-black-front.jpg', '/products/untrained-grey-black-back.jpg'),
      v('grey-red', 'Grey / Red Print', LIGHT_GREY, '/products/untrained-grey-red-front.jpg', '/products/untrained-grey-red-back.jpg'),
      v('navy-white', 'Navy / White Print', NAVY, '/products/untrained-navy-white-front.jpg', '/products/untrained-navy-white-back.jpg'),
      v('white-green', 'White / Green Print', WHITE, '/products/untrained-white-green-front.jpg', '/products/untrained-white-green-back.jpg'),
      v('white-red', 'White / Red Print', WHITE, '/products/untrained-white-red-front.jpg', '/products/untrained-white-red-back.jpg'),
      v('purple-cyan', 'Purple / Teal Print', PURPLE, '/products/catalog-nw-purple-front.jpg', '/products/catalog-nw-purple-back.jpg'),
      v('black-grey', 'Black / Grey Print', BLACK, '/products/untrained-black-grey-front.jpg', '/products/untrained-black-grey-back.jpg'),
      v('black-red', 'Black / Red Print', BLACK, '/products/untrained-black-red-front.jpg', '/products/untrained-black-red-back.jpg'),
      v('black-black', 'Black / Black Print', BLACK, '/products/untrained-black-black-front.jpg', '/products/untrained-black-black-back.jpg'),
    ],
  },
  {
    id: 'athletic-club-net-tee',
    name: 'Athletic Club Net T-shirt',
    category: 'tees',
    price: 40000,
    description: 'Athletic Club mesh jersey with a contrast yoke and Gainsville Club detailing.',
    fit: 'Boxy athletic fit',
    fabric: 'Breathable mesh polyester',
    badge: 'NEW',
    variants: [v('black', 'Black', BLACK, '/products/mesh-jersey-front.jpg', '/products/mesh-jersey-back.jpg')],
  },
  {
    id: 'gainsville-sleeveless-tee',
    name: 'Gainsville Sleeveless T-shirt',
    category: 'tees',
    price: 36500,
    description: 'A sleeveless Gainsville essential with dropped armholes and a bold front arch.',
    fit: 'Relaxed athletic fit',
    fabric: 'Cotton jersey',
    variants: [
      v('silver', 'Silver', LIGHT_GREY, '/products/sleeveless-silver.jpg', '/products/sleeveless-silver-back.jpg'),
      v('charcoal', 'Charcoal', CHARCOAL, '/products/sleeveless-charcoal.jpg', '/products/sleeveless-charcoal-back.jpg'),
      v('black', 'Black', BLACK, '/products/sleeveless-black.jpg', '/products/sleeveless-black-back.jpg'),
    ],
  },
  {
    id: 'gainsville-original-tank',
    name: 'Gainsville Original Tank',
    category: 'tanks',
    price: 35000,
    description: 'The classic Gainsville tank in a washed cotton finish, cut wide at the shoulder for movement.',
    fit: 'Relaxed athletic fit',
    fabric: 'Washed cotton jersey',
    variants: [
      v('tan', 'Washed Tan', TAN, '/products/tank-tan.jpg'),
      v('grey', 'Washed Grey', GREY, '/products/tank-grey.jpg'),
      v('navy', 'Washed Navy', NAVY, '/products/tank-navy.jpg'),
      v('charcoal', 'Washed Charcoal', CHARCOAL, '/products/tank-charcoal.jpg'),
      v('burgundy', 'Washed Burgundy', BURGUNDY, '/products/tank-burgundy.jpg'),
    ],
  },
  {
    id: 'twin-tiger-tank',
    name: 'Gainsville Twin Tiger Tank',
    category: 'tanks',
    price: 37000,
    description: 'Gainsville arch logo on the front, mirrored tigers on the back, and a washed cotton finish.',
    fit: 'Arm-cut athletic fit',
    fabric: 'Washed cotton jersey',
    variants: [
      v('grey', 'Washed Grey', GREY, '/products/twin-tiger-grey-front.jpg', '/products/twin-tiger-grey-back.jpg'),
      v('tan', 'Washed Tan', TAN, '/products/twin-tiger-tan-front.jpg', '/products/twin-tiger-tan-back.jpg'),
      v('charcoal', 'Washed Charcoal', CHARCOAL, '/products/twin-tiger-charcoal-front.jpg', '/products/twin-tiger-charcoal-back.jpg'),
      v('burgundy', 'Washed Burgundy', BURGUNDY, '/products/twin-tiger-burgundy-front.jpg', '/products/twin-tiger-burgundy-back.jpg'),
      v('navy', 'Washed Navy', NAVY, '/products/twin-tiger-navy-front.jpg', '/products/twin-tiger-navy-back.jpg'),
    ],
  },
  {
    id: 'fys-arm-cut-sleeveless',
    name: 'SF Arm-cut Sleeveless',
    category: 'tanks',
    price: 40500,
    description: 'SF graphic arm-cut sleeveless with Find Your Strength artwork and a creed printed on the reverse.',
    fit: 'Arm-cut athletic fit',
    fabric: 'Washed cotton jersey',
    badge: 'NEW',
    variants: [
      v('grey', 'Washed Grey', GREY, '/products/fys-armcut-grey.jpg', '/products/fys-armcut-grey-back.jpg'),
      v('charcoal', 'Washed Charcoal', CHARCOAL, '/products/fys-armcut-charcoal.jpg', '/products/fys-armcut-charcoal-back.jpg'),
    ],
  },
  {
    id: 'sf-arm-cut-sleeveless',
    name: 'FYS Arm-cut Sleeveless',
    category: 'tanks',
    price: 43500,
    description: 'Find Your Strength arm-cut sleeveless styles in grey and charcoal, each shown with its matching back print.',
    fit: 'Arm-cut athletic fit',
    fabric: 'Washed cotton jersey',
    variants: [
      v('grey-strength', 'Grey · Strength Graphic', LIGHT_GREY, '/products/catalog-sf-armcut-fys-front.jpg', '/products/catalog-sf-armcut-fys-back.jpg'),
      v('charcoal-strength', 'Charcoal · Strength Graphic', CHARCOAL, '/products/catalog-sf-armcut-strength-front.jpg', '/products/catalog-sf-armcut-strength-back.jpg'),
    ],
  },
  {
    id: 'gainsville-original-hat',
    name: 'Gainsville Original Hat (Logotype)',
    category: 'caps',
    price: 32500,
    description: 'A cotton-twill cap finished with the embroidered Gainsville logotype.',
    fit: 'One size — adjustable',
    fabric: 'Cotton twill',
    sizes: ONE_SIZE,
    variants: [
      v('cream', 'Cream', CREAM, '/products/cap-cream-logo.jpg'),
      v('grey', 'Grey', GREY, '/products/logotype-hat-grey-2026.jpg'),
      v('navy', 'Navy', NAVY, '/products/logotype-hat-navy-2026.jpg'),
      v('olive', 'Olive', OLIVE, '/products/logotype-hat-olive-2026.jpg'),
      v('black', 'Black', BLACK, '/products/cap-black-logo.jpg'),
    ],
  },
  {
    id: 'sins-hat',
    name: 'SINS Hat',
    category: 'caps',
    price: 32500,
    description: 'The Strong Is The New Sexy cap in cotton twill with the slogan stitched on the front.',
    fit: 'One size — adjustable',
    fabric: 'Cotton twill',
    sizes: ONE_SIZE,
    variants: [
      v('black', 'Black', BLACK, '/products/cap-black-text.jpg'),
      v('navy', 'Navy', NAVY, '/products/sins-hat-navy-2026.jpg'),
      v('light-grey', 'Light Grey', LIGHT_GREY, '/products/sins-hat-grey-2026.jpg'),
      v('olive', 'Olive', OLIVE, '/products/sins-hat-olive.jpg'),
      v('charcoal', 'Charcoal', CHARCOAL, '/products/sins-hat-charcoal.jpg'),
      v('cream', 'Cream', CREAM, '/products/sins-hat-cream.jpg'),
    ],
  },
  {
    id: 'gainsville-athletic-club-hat',
    name: 'Gainsville Athletic Club Hat',
    category: 'caps',
    price: 32500,
    description: 'The Athletic Club cap with a curved brim and embroidered Gainsville club crest.',
    fit: 'One size — adjustable',
    fabric: 'Cotton twill',
    sizes: ONE_SIZE,
    variants: [
      v('green', 'Green', GREEN, '/products/catalog-athletic-cap-green.jpg'),
      v('navy', 'Blue', BLUE, '/products/catalog-athletic-cap-navy.jpg'),
      v('burgundy', 'Burgundy', BURGUNDY, '/products/catalog-athletic-cap-burgundy.jpg'),
      v('orange', 'Orange', ORANGE, '/products/catalog-athletic-cap-orange.jpg'),
      v('charcoal', 'Washed Charcoal', CHARCOAL, '/products/catalog-athletic-cap-charcoal.jpg'),
    ],
  },
  {
    id: 'pain-tee',
    name: 'Pain T-shirt',
    category: 'tees',
    price: 47500,
    description: 'A Pain collection graphic tee with a cracked chest print and manifesto on the back.',
    fit: 'Relaxed athletic fit',
    fabric: 'Cotton jersey',
    variants: [
      v('pink', 'Hot Pink', HOT_PINK, '/products/zeal-pink-front.jpg', '/products/zeal-pink-back.jpg'),
      v('navy', 'Washed Navy', NAVY, '/products/zeal-navy-front.jpg', '/products/zeal-navy-back.jpg'),
      v('charcoal', 'Washed Charcoal', CHARCOAL, '/products/zeal-grey-front.jpg', '/products/zeal-grey-back.jpg'),
      v('ash', 'Light Grey', ASH, '/products/zeal-ash-front.jpg', '/products/zeal-ash-back.jpg'),
      v('black', 'Black', BLACK, '/products/zeal-black-front.jpg', '/products/zeal-black-back.jpg'),
    ],
  },
  {
    id: 'gainsville-original-retro-joggers',
    name: 'Gainsville Original Retro Joggers',
    category: 'bottoms',
    price: 57000,
    description: 'Retro-inspired washed joggers with an elasticated cuff and a relaxed leg.',
    fit: 'Relaxed tapered fit',
    fabric: 'Washed cotton fleece',
    variants: [
      v('pink', 'Washed Pink', PINK, '/products/retro-joggers-2026-pink.jpg'),
      v('purple', 'Washed Purple', PURPLE, '/products/retro-joggers-2026-purple.jpg'),
      v('green', 'Washed Green', GREEN, '/products/retro-joggers-2026-green.jpg'),
      v('charcoal', 'Washed Charcoal', CHARCOAL, '/products/retro-joggers-2026-charcoal.jpg'),
      v('blue', 'Washed Blue', BLUE, '/products/retro-joggers-2026-blue.jpg'),
    ],
  },
  {
    id: 'gainsville-original-female-shorts',
    name: 'Gainsville Original Female Shorts',
    category: 'bottoms',
    price: 34500,
    description: 'Gainsville originals cut for her, with a drawcord waist and logo printed front and back.',
    fit: 'Relaxed female fit — short leg',
    fabric: 'Cotton fleece',
    variants: [
      v('grey', 'Heather Grey', LIGHT_GREY, '/products/female-shorts-grey.jpg', '/products/female-shorts-grey-back.jpg'),
      v('navy', 'Navy', NAVY, '/products/female-shorts-navy.jpg', '/products/female-shorts-navy-back.jpg'),
      v('pink', 'Hot Pink', HOT_PINK, '/products/female-shorts-pink.jpg', '/products/female-shorts-pink-back.jpg'),
      v('black', 'Washed Black', BLACK, '/products/female-shorts-black.jpg', '/products/female-shorts-black-back.jpg'),
    ],
  },
  {
    id: 'fys-socks',
    name: 'FYS Socks',
    category: 'socks',
    price: 8600,
    description: 'Find Your Strength crew socks with a ribbed cuff and cushioned footbed.',
    fit: 'Mid-calf crew — cushioned footbed',
    fabric: 'Cotton-blend knit',
    sizes: SOCK_SIZES,
    badge: 'NEW',
    variants: [
      v('white', 'White', WHITE, '/products/fys-socks-white.jpg'),
      v('black', 'Black', BLACK, '/products/fys-socks-black.jpg'),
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

/* ============================================================
   GAINSVILLE — PRODUCT CATALOGUE DATA
   Prices are PLACEHOLDERS (₦) in one place.
   Edit any price here and the whole store (cards, cart,
   checkout, WhatsApp order message) updates automatically.
   ============================================================ */

export type Category = 'tees' | 'tanks' | 'bottoms' | 'caps';

export interface Variant {
  id: string;
  label: string;        // colourway name
  hex: string;          // swatch colour
  front: string;        // main image
  back?: string;        // optional back view (hover / quick view)
}

export interface Product {
  id: string;
  name: string;
  code: string;         // short style code
  category: Category;
  price: number;        // ₦
  badge?: 'BEST SELLER' | 'NEW' | 'LIMITED';
  description: string;
  fit: string;
  fabric: string;
  sizes: string[];
  variants: Variant[];
  hasPrintToggle?: boolean;  // Camp Cap: monogram vs slogan print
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

export const PRODUCTS: Product[] = [
  {
    id: 'barrel-jogger',
    name: 'Barrel-Fit Jogger',
    code: 'GN-JG01',
    category: 'bottoms',
    price: 28000,
    badge: 'BEST SELLER',
    description: 'The signature Gainsville barrel-leg jogger. Heavyweight cotton-fleece, dropped crotch, stacked fit with the GAINSVILLE arch on the thigh.',
    fit: 'Barrel / relaxed — unisex',
    fabric: 'Heavyweight cotton fleece',
    sizes: APPAREL_SIZES,
    variants: [
      { id: 'brown',    label: 'Earth Brown',   hex: '#6E5138', front: '/products/jogger-brown.jpg' },
      { id: 'grey',     label: 'Stone Grey',    hex: '#B9B9BD', front: '/products/jogger-grey.jpg' },
      { id: 'charcoal', label: 'Charcoal',      hex: '#3A3A3E', front: '/products/jogger-charcoal.jpg' },
      { id: 'purple',   label: 'Vintage Purple',hex: '#55445E', front: '/products/jogger-purple.jpg' },
      { id: 'black',    label: 'Washed Black',  hex: '#26262A', front: '/products/jogger-black.jpg' },
      { id: 'pink',     label: 'Petal Pink',    hex: '#E3A6C3', front: '/products/jogger-pink.jpg' },
    ],
  },
  {
    id: 'essential-short',
    name: 'Essential Short',
    code: 'GN-ST02',
    category: 'bottoms',
    price: 18000,
    description: 'Washed-canvas training short with elasticated waist, drawcord and the GAINSVILLE arch print. Built for the gym, easy enough for everywhere.',
    fit: 'Relaxed — unisex',
    fabric: 'Washed cotton canvas',
    sizes: APPAREL_SIZES,
    variants: [
      { id: 'grey',   label: 'Stone Grey',     hex: '#B9B9BD', front: '/products/shorts-grey.jpg' },
      { id: 'purple', label: 'Vintage Purple', hex: '#4E3F5C', front: '/products/shorts-purple.jpg' },
      { id: 'black',  label: 'Washed Black',   hex: '#26262A', front: '/products/shorts-black.jpg' },
    ],
  },
  {
    id: 'arch-tee',
    name: 'Arch Logo Tee',
    code: 'GN-TS03',
    category: 'tees',
    price: 15000,
    badge: 'BEST SELLER',
    description: 'The everyday Game Changer. Drop-shoulder fit with the cracked GAINSVILLE arch print across the chest.',
    fit: 'Regular / slightly oversized — unisex',
    fabric: 'Soft cotton jersey',
    sizes: APPAREL_SIZES,
    variants: [
      { id: 'black', label: 'Washed Black',  hex: '#26262A', front: '/products/archtee-black.jpg' },
      { id: 'white', label: 'Vintage White', hex: '#EDEDE9', front: '/products/archtee-white.jpg' },
      { id: 'pink',  label: 'Heather Pink',  hex: '#D99A8E', front: '/products/archtee-pink.jpg' },
      { id: 'green', label: 'Army Green',    hex: '#33503C', front: '/products/archtee-green.jpg' },
    ],
  },
  {
    id: 'sints-tee',
    name: '“Strong Is The New Sexy” Tee',
    code: 'GN-TS04',
    category: 'tees',
    price: 15000,
    description: 'Low-key on the hanger, loud in the gym. Small front print with the Gainsville motto under the arch.',
    fit: 'Regular — unisex',
    fabric: 'Soft cotton jersey',
    sizes: APPAREL_SIZES,
    variants: [
      { id: 'black', label: 'Washed Black',  hex: '#26262A', front: '/products/sints-black.jpg' },
      { id: 'white', label: 'Vintage White', hex: '#EDEDE9', front: '/products/sints-white.jpg' },
      { id: 'pink',  label: 'Heather Pink',  hex: '#D99A8E', front: '/products/sints-pink.jpg' },
      { id: 'green', label: 'Army Green',    hex: '#33503C', front: '/products/sints-green.jpg' },
    ],
  },
  {
    id: 'tiger-ruched-tank',
    name: 'Tiger Ruched Tank',
    code: 'GN-TK05',
    category: 'tanks',
    price: 17000,
    badge: 'BEST SELLER',
    description: 'Washed muscle tank with deep ruching down both sides and the roaring Tiger graphic front and back. Made to be worn sized up.',
    fit: 'Fitted / ruched — unisex, true to size',
    fabric: 'Washed cotton jersey',
    sizes: APPAREL_SIZES,
    variants: [
      { id: 'black',  label: 'Washed Black',   hex: '#26262A', front: '/products/ruche-black.jpg' },
      { id: 'purple', label: 'Vintage Purple', hex: '#55445E', front: '/products/ruche-purple.jpg' },
      { id: 'pink',   label: 'Petal Pink',     hex: '#E3A6C3', front: '/products/ruche-pink.jpg' },
      { id: 'sage',   label: 'Vintage Sage',   hex: '#B9B7A4', front: '/products/ruche-sage.jpg' },
    ],
  },
  {
    id: 'varsity-oversized-tee',
    name: 'Varsity Oversized Tee',
    code: 'GN-TS06',
    category: 'tees',
    price: 18500,
    description: 'Boxy, heavyweight oversized tee with the varsity-outline GAINSVILLE arch. Sleeve-hem signature detail.',
    fit: 'Oversized / boxy — unisex',
    fabric: 'Heavyweight 240gsm cotton',
    sizes: APPAREL_SIZES,
    variants: [
      { id: 'black', label: 'Washed Black', hex: '#1F1F22', front: '/products/varsity-black.jpg' },
    ],
  },
  {
    id: 'untrained-stamp-tee',
    name: '“Not Weak, Just Untrained” Stamp Tee',
    code: 'GN-TS07',
    category: 'tees',
    price: 19000,
    badge: 'NEW',
    description: 'Oversized tee with the circular stamp print front and the full GAINSVILLE back hit. Pick your colourway and print.',
    fit: 'Oversized / boxy — unisex',
    fabric: 'Heavyweight 240gsm cotton',
    sizes: APPAREL_SIZES,
    variants: [
      { id: 'bk-gy', label: 'Black · Grey Print',      hex: '#26262A', front: '/products/untrained-black-grey-front.jpg', back: '/products/untrained-black-grey-back.jpg' },
      { id: 'bk-rd', label: 'Black · Red Print',       hex: '#3B2121', front: '/products/untrained-black-red-front.jpg',  back: '/products/untrained-black-red-back.jpg' },
      { id: 'bk-bk', label: 'Black · Stealth Print',   hex: '#17171A', front: '/products/untrained-black-black-front.jpg',back: '/products/untrained-black-black-back.jpg' },
      { id: 'wt-gn', label: 'Vintage White · Green Print', hex: '#EDEDE9', front: '/products/untrained-white-green-front.jpg', back: '/products/untrained-white-green-back.jpg' },
      { id: 'wt-rd', label: 'Vintage White · Red Print',   hex: '#E4E2DC', front: '/products/untrained-white-red-front.jpg',   back: '/products/untrained-white-red-back.jpg' },
      { id: 'gy-bk', label: 'Heather Grey · Black Print',  hex: '#B9B9BD', front: '/products/untrained-grey-black-front.jpg',  back: '/products/untrained-grey-black-back.jpg' },
      { id: 'gy-rd', label: 'Heather Grey · Red Print',    hex: '#C7C7C7', front: '/products/untrained-grey-red-front.jpg',    back: '/products/untrained-grey-red-back.jpg' },
      { id: 'nv-wt', label: 'Navy · White Print',          hex: '#2C3244', front: '/products/untrained-navy-white-front.jpg',  back: '/products/untrained-navy-white-back.jpg' },
    ],
  },
  {
    id: 'mmyxii-mesh-jersey',
    name: 'MMYXII Mesh Jersey',
    code: 'GN-TS08',
    category: 'tees',
    price: 24000,
    badge: 'LIMITED',
    description: 'Breathable black mesh football jersey. MMYXII (2022) at the hem, Gainsville Athletic Club script and EST. 2022 on the back.',
    fit: 'Oversized / athletic — unisex',
    fabric: 'Breathable sports mesh',
    sizes: APPAREL_SIZES,
    variants: [
      { id: 'black', label: 'Jet Black', hex: '#1B1B1D', front: '/products/mesh-jersey-front.jpg', back: '/products/mesh-jersey-back.jpg' },
    ],
  },
  {
    id: 'training-muscle-tank',
    name: 'Training Muscle Tank',
    code: 'GN-TK09',
    category: 'tanks',
    price: 14000,
    description: 'Cut-and-sew training tank with oversized armholes and the bold GAINSVILLE arch. The gym staple.',
    fit: 'Athletic — unisex',
    fabric: 'Cotton jersey',
    sizes: APPAREL_SIZES,
    variants: [
      { id: 'black',    label: 'Washed Black', hex: '#26262A', front: '/products/muscletank-black.jpg' },
      { id: 'silver',   label: 'Silver Grey',  hex: '#A8A8A8', front: '/products/muscletank-silver.jpg' },
      { id: 'charcoal', label: 'Charcoal',     hex: '#3F3F43', front: '/products/muscletank-charcoal.jpg' },
    ],
  },
  {
    id: 'vintage-tiger-muscle-tank',
    name: 'Vintage Tiger Muscle Tank',
    code: 'GN-TK10',
    category: 'tanks',
    price: 16000,
    badge: 'NEW',
    description: 'Washed-out muscle tank with the double Tiger print roaring across the shoulders — one on each side. Back hits tigers too.',
    fit: 'Athletic / drop arm — unisex',
    fabric: 'Washed cotton jersey',
    sizes: APPAREL_SIZES,
    variants: [
      { id: 'tan',      label: 'Dune Tan',     hex: '#A68A6F', front: '/products/tigermuscle-tan.jpg' },
      { id: 'charcoal', label: 'Washed Charcoal', hex: '#3F3F43', front: '/products/tigermuscle-charcoal.jpg' },
      { id: 'navy',     label: 'Washed Navy',  hex: '#2C3244', front: '/products/tigermuscle-navy.jpg' },
      { id: 'burgundy', label: 'Washed Burgundy', hex: '#6E3B47', front: '/products/tigermuscle-burgundy.jpg' },
    ],
  },
  {
    id: 'fys-muscle-tank',
    name: '“Find Your Strength” Muscle Tank',
    code: 'GN-TK11',
    category: 'tanks',
    price: 17000,
    description: 'Stonewashed grey classic. Cracked GAINSVILLE arch up front, twin Tiger print across the back.',
    fit: 'Athletic — unisex',
    fabric: 'Stonewashed cotton jersey',
    sizes: APPAREL_SIZES,
    variants: [
      { id: 'grey', label: 'Stonewashed Grey', hex: '#A9A9A4', front: '/products/fys-grey-front.jpg', back: '/products/fys-grey-back.jpg' },
    ],
  },
  {
    id: 'fys-statement-tank',
    name: 'Find Your Strength Statement Tank',
    code: 'GN-TK12',
    category: 'tanks',
    price: 21000,
    badge: 'LIMITED',
    description: 'The flagship. All-over FIND YOUR STRENGTH graphic built from our athletes, GAINSVILLE EST 2022 underneath. You will not get this twice.',
    fit: 'Relaxed — unisex',
    fabric: 'Heavyweight washed cotton',
    sizes: APPAREL_SIZES,
    variants: [
      { id: 'grey', label: 'Stonewashed Grey', hex: '#9C9C97', front: '/products/fys-statement.jpg' },
    ],
  },
  {
    id: 'camp-cap',
    name: 'Gainsville Camp Cap',
    code: 'GN-CP13',
    category: 'caps',
    price: 12000,
    description: '6-panel camp cap. Choose your colourway and your hit: the GT monogram or “STRONG IS THE NEW SEXY”.',
    fit: 'One size — adjustable',
    fabric: 'Washed cotton twill',
    sizes: ONE_SIZE,
    hasPrintToggle: true,
    printOptions: [
      { id: 'monogram', label: 'GT Monogram' },
      { id: 'slogan',   label: '“Strong Is The New Sexy”' },
    ],
    variants: [
      { id: 'black', label: 'Washed Black', hex: '#26262A', front: '/products/cap-black-logo.jpg', back: '/products/cap-black-text.jpg' },
      { id: 'cream', label: 'Vintage Cream',hex: '#D9CDB4', front: '/products/cap-cream-logo.jpg', back: '/products/cap-cream-text.jpg' },
      { id: 'white', label: 'Off-White',    hex: '#E8E6E0', front: '/products/cap-white-logo.jpg', back: '/products/cap-white-text.jpg' },
      { id: 'grey',  label: 'Stone Grey',   hex: '#A9A9A9', front: '/products/cap-grey-logo.jpg',  back: '/products/cap-grey-text.jpg' },
      { id: 'navy',  label: 'Navy',         hex: '#232B4A', front: '/products/cap-navy-logo.jpg',  back: '/products/cap-navy-text.jpg' },
    ],
  },
  {
    id: 'zeal-relic-tee',
    name: 'ZEAL × Gainsville — “Relic” Tee',
    code: 'GN-TS14',
    category: 'tees',
    price: 22000,
    badge: 'LIMITED',
    description: 'Limited collab with ZEAL. Baroque sigil front, scripture-back print over a washed vintage blank. Once it’s gone, it’s gone.',
    fit: 'Relaxed — unisex',
    fabric: 'Washed vintage cotton',
    sizes: APPAREL_SIZES,
    variants: [
      { id: 'pink',  label: 'Relic Pink',   hex: '#D64F77', front: '/products/zeal-pink-front.jpg',  back: '/products/zeal-pink-back.jpg' },
      { id: 'grey',  label: 'Washed Grey',  hex: '#6E6E6E', front: '/products/zeal-grey-front.jpg',  back: '/products/zeal-grey-back.jpg' },
      { id: 'ash',   label: 'Ash',          hex: '#A9A9A4', front: '/products/zeal-ash-front.jpg',   back: '/products/zeal-ash-back.jpg' },
      { id: 'navy',  label: 'Washed Navy',  hex: '#2E3444', front: '/products/zeal-navy-front.jpg',  back: '/products/zeal-navy-back.jpg' },
      { id: 'black', label: 'Washed Black', hex: '#2A2A2A', front: '/products/zeal-black-front.jpg', back: '/products/zeal-black-back.jpg' },
    ],
  },
];

export const SIZES = APPAREL_SIZES;

export function formatNaira(n: number): string {
  return '₦' + n.toLocaleString('en-NG');
}

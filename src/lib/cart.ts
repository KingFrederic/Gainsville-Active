import { PRODUCTS, formatNaira } from '../data/products';

export const WHATSAPP_NUMBER = '2349063463179';

export interface CartLine {
  key: string;         // productId|variantId|size|printId
  productId: string;
  variantId: string;
  size: string;
  printId?: string;    // caps only
  printLabel?: string;
  qty: number;
}

export interface ResolvedLine {
  line: CartLine;
  name: string;
  code: string;
  price: number;
  image: string;
  variantLabel: string;
}

const KEY = 'gainsville-cart-v1';

export function loadCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartLine[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCart(lines: CartLine[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    /* storage unavailable */
  }
}

export function makeKey(productId: string, variantId: string, size: string, printId?: string) {
  return [productId, variantId, size, printId ?? ''].join('|');
}

export function resolveLine(line: CartLine): ResolvedLine | null {
  const product = PRODUCTS.find((p) => p.id === line.productId);
  const variant = product?.variants.find((v) => v.id === line.variantId);
  if (!product || !variant) return null;
  let image = variant.front;
  if (product.hasPrintToggle && line.printId === 'slogan') {
    image = variant.back ?? variant.front;
  }
  return {
    line,
    name: product.name,
    code: product.code,
    price: product.price,
    image,
    variantLabel: variant.label,
  };
}

export function cartSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, l) => {
    const p = PRODUCTS.find((p) => p.id === l.productId);
    return sum + (p ? p.price * l.qty : 0);
  }, 0);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.qty, 0);
}

export interface OrderDetails {
  name: string;
  phone: string;
  address: string;
  source: string;
  note: string;
}

export function buildWhatsAppMessage(lines: CartLine[], details: OrderDetails): string {
  const subtotal = cartSubtotal(lines);
  const now = new Date();
  const date = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const time = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  const items = lines
    .map((l, i) => {
      const r = resolveLine(l);
      if (!r) return '';
      const print = l.printLabel ? ` · Print: ${l.printLabel}` : '';
      const lineTotal = r.price * l.qty;
      return [
        `${i + 1}. ${r.name} (${r.code})`,
        `   ${r.variantLabel} · Size ${l.size} · Qty ${l.qty}${print}`,
        `   ${formatNaira(r.price)} each — ${formatNaira(lineTotal)}`,
      ].join('\n');
    })
    .filter(Boolean)
    .join('\n');

  const lines2 = [
    '*GAINSVILLE — NEW ORDER*',
    `ACTIVEWEAR FOR AN ACTIVE LIFESTYLE · ${date}, ${time}`,
    '--------------------------------',
    items,
    '--------------------------------',
    `Subtotal: ${formatNaira(subtotal)}`,
    'Delivery: to be confirmed via WhatsApp',
    `*TOTAL: ${formatNaira(subtotal)}*`,
    '',
    '*CUSTOMER*',
    `Name: ${details.name || '—'}`,
    `Phone: ${details.phone || '—'}`,
    `Deliver to: ${details.address || '—'}`,
    `How I found Gainsville: ${details.source || '—'}`,
  ];
  if (details.note.trim()) {
    lines2.push(`Note: ${details.note.trim()}`);
  }
  lines2.push('', 'Please confirm availability and delivery fee. Thank you!');
  return lines2.join('\n');
}

export function buildWhatsAppLink(lines: CartLine[], details: OrderDetails): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage(lines, details))}`;
}

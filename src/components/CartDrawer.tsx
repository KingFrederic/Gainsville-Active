import { useEffect, useMemo, useState } from 'react';
import { resolveLine, buildWhatsAppLink, cartSubtotal, WHATSAPP_NUMBER } from '../lib/cart';
import type { CartLine, OrderDetails } from '../lib/cart';
import { formatNaira } from '../data/products';

interface Props {
  open: boolean;
  lines: CartLine[];
  onClose: () => void;
  onQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onCheckoutSuccess: () => void;
}

const SOURCE_OPTIONS = [
  'Instagram (organic)',
  'Instagram (ad)',
  'Basketball community',
  'Football community',
  'Running club',
  'Referral / a friend',
  'Existing customer',
  'Google / other',
];

export default function CartDrawer({ open, lines, onClose, onQty, onRemove, onCheckoutSuccess }: Props) {
  const [details, setDetails] = useState<OrderDetails>({ name: '', phone: '', address: '', source: '', note: '' });
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const subtotal = useMemo(() => cartSubtotal(lines), [lines]);
  const resolved = lines.map(resolveLine).filter((r): r is NonNullable<typeof r> => !!r);
  const canCheckout = details.name.trim().length >= 2 && details.phone.trim().length >= 7 && details.address.trim().length >= 4 && lines.length > 0;

  const handleCheckout = () => {
    setTouched(true);
    if (!canCheckout) return;
    const link = buildWhatsAppLink(lines, details);
    window.open(link, '_blank', 'noopener,noreferrer');
    setSent(true);
    onCheckoutSuccess();
  };

  if (!open) return null;

  const fieldClass = (ok: boolean) => `field${touched && !ok ? ' field-error' : ''}`;

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} aria-hidden="true" />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Shopping cart">
        <div className="drawer-head">
          <h2>Your Cart <span>({lines.reduce((a, l) => a + l.qty, 0)})</span></h2>
          <button className="drawer-close" onClick={onClose} aria-label="Close cart">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </div>

        <div className="drawer-scroll">
          {resolved.length === 0 ? (
            <div className="cart-empty">
              <div className="big">Empty cart.<br />Empty grind.</div>
              <p>No pieces yet. The rack won't clear itself — go find something that fits the work.</p>
              <button className="btn btn-primary" onClick={onClose}>Shop the line-up</button>
            </div>
          ) : (
            resolved.map((r) => (
              <div className="line" key={r.line.key}>
                <div className="line-img"><img src={r.image} alt={r.name} /></div>
                <div>
                  <div className="line-name">{r.name}</div>
                  <div className="line-meta">
                    {r.variantLabel} · Size {r.line.size}
                    {r.line.printLabel ? <> · {r.line.printLabel}</> : null}
                    <br />{r.code}
                  </div>
                  <div className="line-price">{formatNaira(r.price)} <span style={{ color: 'var(--muted)', fontSize: 10 }}>each</span></div>
                  <div className="qty" aria-label="Quantity">
                    <button onClick={() => onQty(r.line.key, -1)} aria-label="Decrease">−</button>
                    <span className="q">{r.line.qty}</span>
                    <button onClick={() => onQty(r.line.key, +1)} aria-label="Increase">+</button>
                  </div>
                </div>
                <button className="line-remove" onClick={() => onRemove(r.line.key)} aria-label={`Remove ${r.name}`}>
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1.5 14a2 2 0 0 0 2 1.8h5a2 2 0 0 0 2-1.8L18 6"/></svg>
                </button>
              </div>
            ))
          )}
        </div>

        {resolved.length > 0 && (
          <div className="drawer-foot">
            <div className="total-row">
              <span className="k">Subtotal</span>
              <span className="v">{formatNaira(subtotal)}</span>
            </div>
            <div className="delivery-note"><b>Delivery is arranged on WhatsApp</b> — nationwide (Lagos same/next-day). The fee is confirmed in chat before payment.</div>

            <div className="order-form">
              <input className={fieldClass(details.name.trim().length >= 2)} placeholder="Your name *" value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} autoComplete="name" />
              <input className={fieldClass(details.phone.trim().length >= 7)} placeholder="Phone / WhatsApp number *" value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value })} autoComplete="tel" inputMode="tel" />
              <input className={`field full ${touched && details.address.trim().length < 4 ? 'field-error' : ''}`} placeholder="Delivery address (area, city, state) *" value={details.address} onChange={(e) => setDetails({ ...details, address: e.target.value })} autoComplete="street-address" />
              <select className="field full" value={details.source} onChange={(e) => setDetails({ ...details, source: e.target.value })} aria-label="How did you find Gainsville?">
                <option value="">How did you find Gainsville?</option>
                {SOURCE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <textarea className="field full" placeholder="Note for the team (preferred colour, delivery time…)" value={details.note} onChange={(e) => setDetails({ ...details, note: e.target.value })} rows={2} />
            </div>

            <button className="wa-checkout" onClick={handleCheckout} disabled={!!touched && !canCheckout}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.23-.24-.59-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.51 0 1.48 1.08 2.92 1.23 3.12.15.2 2.12 3.23 5.13 4.53.72.31 1.27.5 1.71.64.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35m-4.9 4.81h-.01a9.3 9.3 0 0 1-4.88-1.4l-.35-.21-3.63.95.97-3.54-.23-.36a7.72 7.72 0 0 1-1.18-4.11 7.77 7.77 0 0 1 7.75-7.73 7.7 7.7 0 0 1 5.48 2.27 7.68 7.68 0 0 1 2.27 5.47 7.75 7.75 0 0 1-7.77 7.66m6.6-18.3A9.67 9.67 0 0 0 12.57 0C5.72 0 .2 5.52.2 12.38c0 2.18.57 4.31 1.65 6.19L.1 24l5.6-1.47a12.35 12.35 0 0 0 5.87 1.49h.01c6.85 0 12.37-5.52 12.37-12.37a12.3 12.3 0 0 0-3.77-8.83"/></svg>
              Checkout on WhatsApp · {formatNaira(subtotal)}
            </button>
            <div className="wa-note">{sent ? '✓ Order opened in WhatsApp — hit send to complete. ' : ''}Order goes straight to +{WHATSAPP_NUMBER.slice(0, 3)} {WHATSAPP_NUMBER.slice(3, 6)} {WHATSAPP_NUMBER.slice(6, 9)} {WHATSAPP_NUMBER.slice(9)}</div>
          </div>
        )}
      </aside>

      <style>{`.field-error { border-color: var(--accent) !important; }`}</style>
    </>
  );
}

import { useEffect, useState } from 'react';
import type { Product } from '../data/products';
import { formatNaira } from '../data/products';

interface Props {
  product: Product | null;
  onClose: () => void;
  onAdd: (product: Product, variantId: string, size: string, printId?: string, printLabel?: string) => void;
}

export default function QuickView({ product, onClose, onAdd }: Props) {
  const [variantIdx, setVariantIdx] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [printId, setPrintId] = useState<'monogram' | 'slogan'>('monogram');
  const [view, setView] = useState<'front' | 'back'>('front');
  const [sizeHint, setSizeHint] = useState(false);

  useEffect(() => {
    setVariantIdx(0);
    setSize(product && product.sizes.length === 1 ? product.sizes[0] : null);
    setPrintId('monogram');
    setView('front');
    setSizeHint(false);
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!product) return null;
  const variant = product.variants[variantIdx];
  const hasBack = !!variant.back;
  const shownImage = (() => {
    if (product.hasPrintToggle && printId === 'slogan') return view === 'front' ? variant.back ?? variant.front : variant.front;
    return view === 'front' ? variant.front : variant.back ?? variant.front;
  })();
  const activePrint = product.printOptions?.find((p) => p.id === printId);

  const handleAdd = () => {
    if (!size) {
      setSizeHint(true);
      window.setTimeout(() => setSizeHint(false), 1600);
      return;
    }
    onAdd(product, variant.id, size, product.hasPrintToggle ? printId : undefined, product.hasPrintToggle ? activePrint?.label : undefined);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={product.name}>
      <div className="modal" style={{ position: 'relative' }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>

        <div className="modal-media">
          <img src={shownImage} alt={`${product.name} — ${variant.label} — ${view}`} />
          {hasBack && (
            <div className="view-toggle" role="group" aria-label="View">
              <button className={view === 'front' ? 'active' : ''} onClick={() => setView('front')}>Front</button>
              <button className={view === 'back' ? 'active' : ''} onClick={() => setView('back')}>Back</button>
            </div>
          )}
        </div>

        <div className="modal-body">
          {product.badge && <span className={`badge ${product.badge}`} style={{ position: 'static', alignSelf: 'flex-start' }}>{product.badge}</span>}
          <h3 className="card-name">{product.name}</h3>
          <div className="modal-price">{formatNaira(product.price)}</div>
          <p className="modal-desc">{product.description}</p>

          <div className="card-code" style={{ color: '#8b8b84' }}>{product.code}</div>

          <div className="swatches" role="radiogroup" aria-label="Colourway">
            {product.variants.map((v, i) => (
              <button key={v.id} className={`swatch ${i === variantIdx ? 'active' : ''}`} style={{ background: v.hex }}
                      title={v.label} aria-label={v.label} role="radio" aria-checked={i === variantIdx}
                      onClick={() => setVariantIdx(i)} />
            ))}
          </div>
          <div className="variant-label" style={{ color: '#55554f' }}>{variant.label}</div>

          {product.hasPrintToggle && (
            <div className="print-toggle">
              <span className="k">Print</span>
              <div className="print-pills">
                {product.printOptions?.map((p) => (
                  <button key={p.id} className={printId === p.id ? 'active' : ''} onClick={() => setPrintId(p.id as 'monogram' | 'slogan')}>
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="print-toggle">
            <span className="sizes-label">{sizeHint ? '⚠ Pick a size first' : 'Size'}</span>
            <div className="sizes">
              {product.sizes.map((s) => (
                <button key={s} className={`size-pill ${size === s ? 'active' : ''}`} onClick={() => setSize(s)} aria-pressed={size === s}
                        style={sizeHint && !size ? { borderColor: 'var(--accent)', color: 'var(--accent-dark)' } : undefined}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="modal-facts">
            <div><div className="k">Fit</div><div className="v">{product.fit}</div></div>
            <div><div className="k">Fabric</div><div className="v">{product.fabric}</div></div>
          </div>

          <button className="add-btn" onClick={handleAdd} style={{ height: 52 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6L5 3H2"/><circle cx="9.5" cy="20" r="1.6"/><circle cx="17.5" cy="20" r="1.6"/></svg>
            ADD TO CART — {formatNaira(product.price)}
          </button>
        </div>
      </div>
    </div>
  );
}

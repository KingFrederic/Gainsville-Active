import { useState } from 'react';
import type { Product } from '../data/products';
import { formatNaira } from '../data/products';

interface Props {
  product: Product;
  onAdd: (product: Product, variantId: string, size: string, printId?: string, printLabel?: string) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onAdd, onQuickView }: Props) {
  const [variantIdx, setVariantIdx] = useState(0);
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [printId, setPrintId] = useState<'monogram' | 'slogan'>('monogram');
  const [sizeHint, setSizeHint] = useState(false);

  const variant = product.variants[variantIdx];
  const frontImage = product.hasPrintToggle && printId === 'slogan' ? variant.back ?? variant.front : variant.front;
  const hoverImage = product.hasPrintToggle
    ? (printId === 'slogan' ? variant.front : variant.back ?? variant.front)
    : variant.back;
  const activePrint = product.printOptions?.find((p) => p.id === printId);

  const handleAdd = () => {
    if (!size) {
      setSizeHint(true);
      window.setTimeout(() => setSizeHint(false), 1600);
      return;
    }
    onAdd(product, variant.id, size, product.hasPrintToggle ? printId : undefined, product.hasPrintToggle ? activePrint?.label : undefined);
  };

  return (
    <article className="card">
      <div className="card-media" onClick={() => onQuickView(product)} role="button" tabIndex={0}
           onKeyDown={(e) => e.key === 'Enter' && onQuickView(product)} aria-label={`Quick view ${product.name}`}>
        {product.badge && <span className={`badge ${product.badge}`}>{product.badge}</span>}
        <img className="front-img" src={frontImage} alt={`${product.name} — ${variant.label}`} loading="lazy" />
        {hoverImage && (
          <img className="back-img" src={hoverImage} alt={`${product.name} — back view`} loading="lazy" aria-hidden="true" />
        )}
      </div>

      <div className="card-body">
        <div className="card-top">
          <div>
            <h3 className="card-name">{product.name}</h3>
            <div className="card-code">{product.code} · {product.fit.split('—')[0].trim()}</div>
          </div>
          <div className="card-price">{formatNaira(product.price)}</div>
        </div>

        <div className="swatches" role="radiogroup" aria-label="Colourway">
          {product.variants.map((v, i) => (
            <button
              key={v.id}
              className={`swatch ${i === variantIdx ? 'active' : ''}`}
              style={{ background: v.hex }}
              title={v.label}
              aria-label={v.label}
              role="radio"
              aria-checked={i === variantIdx}
              onClick={() => setVariantIdx(i)}
            />
          ))}
        </div>
        <div className="variant-label">{variant.label}</div>

        {product.hasPrintToggle && (
          <div className="print-pills" style={{ marginTop: -2 }}>
            {product.printOptions?.map((p) => (
              <button key={p.id} className={printId === p.id ? 'active' : ''} onClick={() => setPrintId(p.id as 'monogram' | 'slogan')}>
                {p.label}
              </button>
            ))}
          </div>
        )}

        <div className="sizes" aria-label="Size">
          {product.sizes.map((s) => (
            <button key={s} className={`size-pill ${size === s ? 'active' : ''}`} onClick={() => setSize(s)} aria-pressed={size === s}>
              {s}
            </button>
          ))}
        </div>

        <button className="add-btn" onClick={handleAdd}>
          {sizeHint ? (
            <span style={{ color: 'var(--burgundy)' }}>Pick a size first</span>
          ) : (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6L5 3H2"/><circle cx="9.5" cy="20" r="1.6"/><circle cx="17.5" cy="20" r="1.6"/>
              </svg>
              ADD TO CART
            </>
          )}
        </button>
      </div>
    </article>
  );
}

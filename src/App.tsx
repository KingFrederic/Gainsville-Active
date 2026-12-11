import { useCallback, useEffect, useMemo, useState } from 'react';
import { PRODUCTS, CATEGORIES, formatNaira } from './data/products';
import type { Product, Category } from './data/products';
import { loadCart, saveCart, makeKey, cartCount, cartSubtotal, WHATSAPP_NUMBER } from './lib/cart';
import type { CartLine } from './lib/cart';
import ProductCard from './components/ProductCard';
import QuickView from './components/QuickView';
import CartDrawer from './components/CartDrawer';

const MARQUEE = ['FIND YOUR STRENGTH', 'EST. 2022', 'ACTIVEWEAR FOR AN ACTIVE LIFESTYLE', 'GAINSVILLE®'];

export default function App() {
  const [cart, setCart] = useState<CartLine[]>(() => loadCart());
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => { saveCart(cart); }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const showToast = useCallback((msg: string) => setToast(msg), []);

  const addToCart = useCallback((product: Product, variantId: string, size: string, printId?: string, printLabel?: string) => {
    const key = makeKey(product.id, variantId, size, printId);
    setCart((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(l.qty + 1, 99) } : l));
      }
      return [...prev, { key, productId: product.id, variantId, size, printId, printLabel, qty: 1 }];
    });
    showToast('Added to cart');
  }, [showToast]);

  const updateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev.flatMap((l) => {
        if (l.key !== key) return [l];
        const qty = l.qty + delta;
        return qty <= 0 ? [] : [{ ...l, qty }];
      })
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setCart((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const visible = useMemo(
    () => (filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter]
  );
  const count = cartCount(cart);
  const subtotal = cartSubtotal(cart);

  const waHello = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Gainsville! I would like to place an order.')}`;

  return (
    <div className="grain">
      {/* ── ANNOUNCEMENT ─────────────────────────────── */}
      <div className="announce">NATIONWIDE DELIVERY <b>◆</b> ORDER VIA WHATSAPP <b>◆</b> EST. 2022 <b>◆</b> <b>FIND YOUR STRENGTH</b></div>

      {/* ── NAV ──────────────────────────────────────── */}
      <header className="nav">
        <a className="nav-logo" href="#top" aria-label="Gainsville — home">
          <span className="word">GAINSVILLE<sup>®</sup></span>
          <span className="est">EST · 2022</span>
        </a>
        <nav aria-label="Sections">
          <ul className="nav-links">
            <li><a href="#shop">The Line-Up</a></li>
            <li><a href="#brand">The Brand</a></li>
            <li><a href="#order">How to Order</a></li>
            <li><button className="nav-action" onClick={() => setSizeGuideOpen(true)}>Size Guide</button></li>
          </ul>
        </nav>
        <button className="cart-btn" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${count} items`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 6h15l-1.5 9.5a2 2 0 0 1-2 1.5H9a2 2 0 0 1-2-1.6L5.4 4.4A1.5 1.5 0 0 0 3.9 3H2"/><circle cx="10.5" cy="20.4" r="1.4"/><circle cx="16" cy="20.4" r="1.4"/>
          </svg>
          CART
          <span className="count">{count}</span>
        </button>
      </header>

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="hero" id="top" aria-label="Gainsville hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-content">
          <span className="hero-eyebrow"><span className="pulse-dot" /> New drop — FYS Socks &amp; Arm-cut Sleeveless</span>
          <p className="hero-tag">Activewear for an Active Lifestyle — FIND YOUR STRENGTH</p>
          <h1>FIND<br />YOUR<br /><span className="outline">STR</span><span className="red">ENGTH</span></h1>
          <p className="hero-sub">
            <b>GAINSVILLE®</b> builds heavyweight tees, washed tanks, barrel joggers, caps and socks for people who train — and for everyone who lives like they do. <b>From the gym to the streets. EST. 2022.</b>
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#shop">
              Shop the Line-Up
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
            </a>
            <a className="btn btn-ghost" href={waHello} target="_blank" rel="noreferrer">
              Order on WhatsApp
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.23-.24-.59-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.51 0 1.48 1.08 2.92 1.23 3.12.15.2 2.12 3.23 5.13 4.53.72.31 1.27.5 1.71.64.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35m-4.9 4.81h-.01a9.3 9.3 0 0 1-4.88-1.4l-.35-.21-3.63.95.97-3.54-.23-.36a7.72 7.72 0 0 1-1.18-4.11 7.77 7.77 0 0 1 7.75-7.73 7.7 7.7 0 0 1 5.48 2.27 7.68 7.68 0 0 1 2.27 5.47 7.75 7.75 0 0 1-7.77 7.66m6.6-18.3A9.67 9.67 0 0 0 12.57 0C5.72 0 .2 5.52.2 12.38c0 2.18.57 4.31 1.65 6.19L.1 24l5.6-1.47a12.35 12.35 0 0 0 5.87 1.49h.01c6.85 0 12.37-5.52 12.37-12.37a12.3 12.3 0 0 0-3.77-8.83"/></svg>
            </a>
          </div>
          <div className="hero-meta" aria-hidden="true">
            <div><div className="num">{PRODUCTS.length}</div><div className="lbl">Styles in the Line-Up</div></div>
            <div><div className="num">EST<em>2022</em></div><div className="lbl">Lagos, Nigeria</div></div>
            <div><div className="num"><em>100</em>%</div><div className="lbl">Own Brand</div></div>
          </div>
        </div>
        <div className="hero-side" aria-hidden="true">Activewear for an Active Lifestyle</div>
      </section>

      {/* ── MARQUEE ──────────────────────────────────── */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i}>{t}<i>✦</i></span>
          ))}
        </div>
      </div>

      {/* ── SHOP / THE LINE-UP ───────────────────────── */}
      <section className="section-pad" id="shop" aria-label="Shop the Gainsville collection">
        <div className="container">
          <div className="shop-head">
            <div>
              <div className="eyebrow">01 — The Collection</div>
              <h2 className="h-display">THE<br /><span className="thin">LINE-UP</span></h2>
            </div>
            <p>Heavy on the fleece, light on the excuses. Every colourway, every print — straight from the Gainsville lookbook, priced to move. Tap <b style={{ color: 'var(--ink)' }}>Add to Cart</b>, then check out on WhatsApp.</p>
          </div>

          <div className="filters" role="tablist" aria-label="Filter products">
            {CATEGORIES.map((c) => {
              const n = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c.id).length;
              return (
                <button key={c.id} role="tab" aria-selected={filter === c.id}
                        className={`filter-btn ${filter === c.id ? 'active' : ''}`}
                        onClick={() => setFilter(c.id as Category | 'all')}>
                  {c.label}<span className="filter-count">{n}</span>
                </button>
              );
            })}
          </div>

          <div className="grid">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={addToCart} onQuickView={setQuickView} />
            ))}
          </div>
        </div>
      </section>

      {/* ── BRAND PILLARS ────────────────────────────── */}
      <section className="pillars" id="brand" aria-label="The Gainsville brand">
        <div className="pillars-grid">
          <div className="pillar" data-word="POWER">
            <div className="idx">01 / PERFORMANCE</div>
            <h3>Built to<br />Train</h3>
            <p>Heavyweight fleece, washed cotton, cut-sew muscle tanks and breathable mesh. Developed for the rack, the bar and the five-a-side — fabrics that survive the session and look better after it.</p>
          </div>
          <div className="pillar" data-word="LIFE">
            <div className="idx">02 / LIFESTYLE</div>
            <h3>Built to<br />Live</h3>
            <p>From the pitch to the café, the commute to the cold Saturday. Gainsville is activewear that carries you through the whole day — not just the hour you put in.</p>
          </div>
          <div className="pillar" data-word="TRIBE">
            <div className="idx">03 / COMMUNITY</div>
            <h3>Built to<br />Belong</h3>
            <p>Athletes, lifters, runners, five-a-side crews and streetball sets — Gainsville is a community you wear. Tag <b style={{ color: 'var(--ink)' }}>#GainsvilleInMotion</b> and move with us.</p>
          </div>
        </div>
      </section>

      {/* ── COMMUNITY BANNER ─────────────────────────── */}
      <section className="community" aria-label="The Gainsville community">
        <img src="/images/community.jpg" alt="Athletes and friends training outdoors in Gainsville gear" loading="lazy" />
        <div className="scrim" aria-hidden="true" />
        <div className="container inner">
          <div className="eyebrow">Different Ways To Move</div>
          <blockquote>ONE WAY<br />TO <em>LIVE.</em></blockquote>
          <p>Gym. Court. Streets. Work. Wherever the day takes you — Gainsville moves with you. Built for movement, styled for life.</p>
          <span className="hashtag">#GainsvilleInMotion</span>
        </div>
      </section>

      {/* ── HOW TO ORDER ─────────────────────────────── */}
      <section className="section-pad" id="order" aria-label="How to order">
        <div className="container">
          <div className="eyebrow">02 — How It Works</div>
          <h2 className="h-display">CART. WHATSAPP.<br /><span className="thin">DOORSTEP.</span></h2>

          <div className="steps">
            <div className="step">
              <div className="n">01</div>
              <h4>Pick your pieces</h4>
              <p>Browse The Line-Up, choose colourways and sizes, and add everything to your cart. Your bag keeps everything — even if you refresh.</p>
            </div>
            <div className="step">
              <div className="n">02</div>
              <h4>Checkout on WhatsApp</h4>
              <p>Tap “Checkout on WhatsApp”. Your order — every piece, size, colourway and the full total — lands in our chat automatically. Nothing gets lost in translation.</p>
            </div>
            <div className="step">
              <div className="n">03</div>
              <h4>We confirm &amp; deliver</h4>
              <p>We confirm availability, delivery fee and payment (transfer or pay-on-delivery where available). Nationwide delivery — Lagos same/next-day.</p>
            </div>
          </div>

          <div className="wa-strip">
            <div>
              <div className="k">Prefer to order the old-school way?</div>
              <div className="num">+234 906 346 3179</div>
              <div style={{ color: 'var(--muted)', fontSize: 11, marginTop: 6 }}>Chat us directly — we reply fast. 7 days a week.</div>
            </div>
            <a className="btn btn-primary" href={waHello} target="_blank" rel="noreferrer" style={{ background: 'var(--whatsapp)', color: '#062b16' }}>
              Chat on WhatsApp
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.23-.24-.59-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.51 0 1.48 1.08 2.92 1.23 3.12.15.2 2.12 3.23 5.13 4.53.72.31 1.27.5 1.71.64.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35m-4.9 4.81h-.01a9.3 9.3 0 0 1-4.88-1.4l-.35-.21-3.63.95.97-3.54-.23-.36a7.72 7.72 0 0 1-1.18-4.11 7.77 7.77 0 0 1 7.75-7.73 7.7 7.7 0 0 1 5.48 2.27 7.68 7.68 0 0 1 2.27 5.47 7.75 7.75 0 0 1-7.77 7.66m6.6-18.3A9.67 9.67 0 0 0 12.57 0C5.72 0 .2 5.52.2 12.38c0 2.18.57 4.31 1.65 6.19L.1 24l5.6-1.47a12.35 12.35 0 0 0 5.87 1.49h.01c6.85 0 12.37-5.52 12.37-12.37a12.3 12.3 0 0 0-3.77-8.83"/></svg>
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────── */}
      <footer className="footer" aria-label="Gainsville footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <div className="footer-logo">GAINSVILLE<sup>®</sup></div>
              <div className="footer-tag">Activewear for an Active Lifestyle</div>
              <p className="footer-blurb">FIND YOUR STRENGTH. Heavyweight tees, washed tanks, barrel joggers and camp caps — designed in Lagos, worn everywhere life happens. EST. 2022.</p>
            </div>
            <div>
              <h5>Shop</h5>
              <ul>
                <li><a href="#shop">The Line-Up</a></li>
                <li><a href="#shop">Tees</a></li>
                <li><a href="#shop">Tanks</a></li>
                <li><a href="#shop">Bottoms</a></li>
                <li><a href="#shop">Caps &amp; Socks</a></li>
                <li><button onClick={() => setSizeGuideOpen(true)} style={{ color: '#cfccc2', fontSize: 12, padding: 0 }}>Size Guide</button></li>
              </ul>
            </div>
            <div>
              <h5>Help</h5>
              <ul>
                <li><a href="#order">How to Order</a></li>
                <li><a href="#order">Delivery &amp; Payment</a></li>
                <li><a href="#order">Exchanges</a></li>
                <li><a href="#brand">About Gainsville</a></li>
              </ul>
            </div>
            <div>
              <h5>Talk to us</h5>
              <ul>
                <li><a className="footer-wa" href={waHello} target="_blank" rel="noreferrer">+234 906 346 3179 — WhatsApp</a></li>
                <li><span style={{ color: 'var(--muted)', fontSize: 12 }}>Nationwide delivery · Lagos same/next-day</span></li>
                <li><span style={{ color: 'var(--muted)', fontSize: 12 }}>Order online → confirm on WhatsApp</span></li>
              </ul>
            </div>
          </div>
          <div className="footer-watermark" aria-hidden="true">GAINSVILLE</div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Gainsville Active Wear</span>
            <span>EST. 2022 — Lagos, Nigeria</span>
            <span>Find Your Strength</span>
          </div>
        </div>
      </footer>

      {/* ── FLOATING WHATSAPP BUTTON ─────────────────── */}
      <a href={waHello} target="_blank" rel="noreferrer" aria-label="Chat with Gainsville on WhatsApp"
         style={{ position: 'fixed', right: 18, bottom: 22, zIndex: 850, width: 58, height: 58, borderRadius: '50%', background: 'var(--whatsapp)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 34px rgba(37,211,102,0.35)', transition: 'transform .25s' }}
         onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.12)')}
         onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}>
        <svg viewBox="0 0 24 24" width="28" height="28" fill="#062b16" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.23-.24-.59-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.51 0 1.48 1.08 2.92 1.23 3.12.15.2 2.12 3.23 5.13 4.53.72.31 1.27.5 1.71.64.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35m-4.9 4.81h-.01a9.3 9.3 0 0 1-4.88-1.4l-.35-.21-3.63.95.97-3.54-.23-.36a7.72 7.72 0 0 1-1.18-4.11 7.77 7.77 0 0 1 7.75-7.73 7.7 7.7 0 0 1 5.48 2.27 7.68 7.68 0 0 1 2.27 5.47 7.75 7.75 0 0 1-7.77 7.66m6.6-18.3A9.67 9.67 0 0 0 12.57 0C5.72 0 .2 5.52.2 12.38c0 2.18.57 4.31 1.65 6.19L.1 24l5.6-1.47a12.35 12.35 0 0 0 5.87 1.49h.01c6.85 0 12.37-5.52 12.37-12.37a12.3 12.3 0 0 0-3.77-8.83"/></svg>
      </a>

      {/* ── OVERLAYS ─────────────────────────────────── */}
      <CartDrawer open={cartOpen} lines={cart} onClose={() => setCartOpen(false)}
                  onQty={updateQty} onRemove={removeLine}
                  onCheckoutSuccess={() => showToast('Order sent to WhatsApp')} />
      <QuickView product={quickView} onClose={() => setQuickView(null)} onAdd={addToCart} />

      {sizeGuideOpen && (
        <div className="modal-overlay" onClick={() => setSizeGuideOpen(false)} role="dialog" aria-modal="true" aria-label="Size guide">
          <div className="size-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSizeGuideOpen(false)} aria-label="Close">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
            <h3>Size Guide</h3>
            <p style={{ marginTop: 2 }}>Unisex measurements in inches. Measure around the fullest part of your chest; between sizes? Size up for oversized pieces, stay true to size for tanks.</p>
            <table>
              <thead><tr><th>Size</th><th>Chest</th><th>Waist</th><th>Length</th></tr></thead>
              <tbody>
                <tr><td>S</td><td>36–38</td><td>28–30</td><td>27</td></tr>
                <tr><td>M</td><td>38–40</td><td>30–32</td><td>28</td></tr>
                <tr><td>L</td><td>40–43</td><td>32–35</td><td>29</td></tr>
                <tr><td>XL</td><td>43–46</td><td>35–38</td><td>30</td></tr>
                <tr><td>2XL</td><td>46–49</td><td>38–41</td><td>31</td></tr>
              </tbody>
            </table>
            <p>Caps are one size with an adjustable strap. FYS socks come in S/M (UK 5–8) and L/XL (UK 9–12). Joggers fit relaxed at the thigh with a tapered, barrel silhouette — take your usual waist size.</p>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast" role="status"><i>✓</i> {toast}{count > 0 && <span style={{ opacity: 0.65 }}>· {count} item{count === 1 ? '' : 's'} · {formatNaira(subtotal)}</span>}</div>
      )}
    </div>
  );
}

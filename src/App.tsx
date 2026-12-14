import { useCallback, useEffect, useMemo, useState } from 'react';
import { PRODUCTS, CATEGORIES, formatNaira } from './data/products';
import type { Product, Category } from './data/products';
import { loadCart, saveCart, makeKey, cartCount, cartSubtotal, WHATSAPP_NUMBER } from './lib/cart';
import type { CartLine } from './lib/cart';
import ProductCard from './components/ProductCard';
import QuickView from './components/QuickView';
import CartDrawer from './components/CartDrawer';

const MARQUEE = ['FIND YOUR STRENGTH', 'GYM', 'COURT', 'STREETS', 'EVERYWHERE', 'FROM TRAINING TO EVERYTHING AFTER'];

const WORLDS = [
  {
    id: 'city',
    tag: 'Everyday',
    idx: '01 — The City Athlete',
    title: 'The City Athlete',
    msg: 'Movement doesn’t stop when the workout ends.',
    img: '/images/city-athlete.jpg',
    alt: 'Two friends walking through a sunlit city district in Lagos wearing Gainsville tees, joggers and shorts',
  },
  {
    id: 'court',
    tag: 'Basketball',
    idx: '02 — Court Culture',
    title: 'Court Culture',
    msg: 'More than a game. It’s a way of life.',
    img: '/images/court-culture.jpg',
    alt: 'Streetball players talking on an outdoor court in Lagos at golden hour',
  },
  {
    id: 'football',
    tag: 'Football',
    idx: '03 — Sunday Football',
    title: 'Sunday Football',
    msg: 'Made for the moments around the game.',
    img: '/images/sunday-football.jpg',
    alt: 'A five-a-side group arriving at a Lagos pitch at sunset in tees, joggers and caps',
  },
  {
    id: 'run',
    tag: 'Running',
    idx: '04 — The Morning Run',
    title: 'The Morning Run',
    msg: 'Show up for yourself.',
    img: '/images/morning-run.jpg',
    alt: 'Two runners on a waterfront promenade at sunrise in Gainsville running kit',
  },
];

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

  /* soft reveal on scroll */
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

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
      <div className="announce">Nationwide delivery <b>✦</b> Order via WhatsApp <b>✦</b> Est. 2022, Lagos <b>✦</b> Find Your Strength</div>

      {/* ── NAV ──────────────────────────────────────── */}
      <header className="nav">
        <a className="nav-logo" href="#top" aria-label="Gainsville — home">
          <span className="word">GAINSVILLE<sup>®</sup></span>
          <span className="est">Active Lifestyle</span>
        </a>
        <nav aria-label="Sections">
          <ul className="nav-links">
            <li><a href="#move">How We Move</a></li>
            <li><a href="#shop">The Line-Up</a></li>
            <li><a href="#idea">The Idea</a></li>
            <li><a href="#community">Community</a></li>
            <li><a href="#order">How to Order</a></li>
            <li><button className="nav-action" onClick={() => setSizeGuideOpen(true)}>Size Guide</button></li>
          </ul>
        </nav>
        <button className="cart-btn" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${count} items`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 6h15l-1.5 9.5a2 2 0 0 1-2 1.5H9a2 2 0 0 1-2-1.6L5.4 4.4A1.5 1.5 0 0 0 3.9 3H2"/><circle cx="10.5" cy="20.4" r="1.4"/><circle cx="16" cy="20.4" r="1.4"/>
          </svg>
          Cart
          <span className="count">{count}</span>
        </button>
      </header>

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="hero" id="top" aria-label="Gainsville — athleisure for movement and everyday life">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="hero-eyebrow">Activewear for an active lifestyle</span>
            <h1>
              Movement doesn’t stop<br />
              when the <span className="accent">workout</span> ends.
            </h1>
            <p className="hero-serif">Gainsville is athleisure for movement and everyday life.</p>
            <p className="hero-sub">
              Heavyweight tees, washed tanks, barrel joggers and camp caps for the court, the pitch, the run — and
              everything after. <b>Designed in Lagos. Worn wherever the day takes you.</b>
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href="#shop">
                Shop the line-up
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a className="btn btn-ghost" href={waHello} target="_blank" rel="noreferrer">
                Order on WhatsApp
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.23-.24-.59-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.51 0 1.48 1.08 2.92 1.23 3.12.15.2 2.12 3.23 5.13 4.53.72.31 1.27.5 1.71.64.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35m-4.9 4.81h-.01a9.3 9.3 0 0 1-4.88-1.4l-.35-.21-3.63.95.97-3.54-.23-.36a7.72 7.72 0 0 1-1.18-4.11 7.77 7.77 0 0 1 7.75-7.73 7.7 7.7 0 0 1 5.48 2.27 7.68 7.68 0 0 1 2.27 5.47 7.75 7.75 0 0 1-7.77 7.66m6.6-18.3A9.67 9.67 0 0 0 12.57 0C5.72 0 .2 5.52.2 12.38c0 2.18.57 4.31 1.65 6.19L.1 24l5.6-1.47a12.35 12.35 0 0 0 5.87 1.49h.01c6.85 0 12.37-5.52 12.37-12.37a12.3 12.3 0 0 0-3.77-8.83"/></svg>
              </a>
            </div>
            <div className="hero-stats" aria-hidden="true">
              <div><div className="num">06</div><div className="lbl">Ways to move</div></div>
              <div><div className="num">Est <em>2022</em></div><div className="lbl">Lagos, Nigeria</div></div>
              <div><div className="num"><em>100</em>%</div><div className="lbl">Own brand</div></div>
            </div>
          </div>

          <div className="hero-media">
            <img src="/images/hero.jpg" alt="Two friends walking past a basketball court in Lagos at golden hour, wearing Gainsville tees, joggers and shorts" />
            <div className="hero-caption">
              <div className="k">Field notes — Lagos</div>
              <div className="v">The hours after the session count too.</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── RIBBON ───────────────────────────────────── */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i}>{t}<i>✦</i></span>
          ))}
        </div>
      </div>

      {/* ── HOW WE MOVE ──────────────────────────────── */}
      <section className="section-pad" id="move" aria-label="How Gainsville moves — the communities and everyday places">
        <div className="container">
          <div className="move-head">
            <div data-reveal>
              <div className="eyebrow">01 — How we move</div>
              <h2 className="h-display">
                Made for the moments<br />
                <span className="accent">around the game.</span>
              </h2>
            </div>
            <p className="lede" data-reveal>
              The gym is where Gainsville started — not where it ends. Four worlds, one wardrobe:
              court, pitch, promenade and the walk home.
            </p>
          </div>

          <div className="worlds">
            {WORLDS.map((w) => (
              <a className="world-card" href="#shop" key={w.id} data-reveal>
                <div className="world-media">
                  <span className="world-tag">{w.tag}</span>
                  <img src={w.img} alt={w.alt} loading="lazy" />
                </div>
                <div className="world-body">
                  <span className="world-idx">{w.idx}</span>
                  <h3 className="world-title">{w.title}</h3>
                  <p className="world-msg">{w.msg}</p>
                  <span className="world-link">Shop the look</span>
                </div>
              </a>
            ))}
          </div>

          <div className="world-wide" data-reveal>
            <div className="world-wide-media">
              <img src="/images/off-duty.jpg" alt="Two friends laughing over iced coffee at a sunlit café terrace in Lagos, wearing Gainsville tees with jeans and shorts" loading="lazy" />
            </div>
            <div className="world-wide-copy">
              <div className="eyebrow" style={{ marginBottom: 0 }}>05 — Off-duty</div>
              <p className="quote">Comfort for wherever the day takes you.</p>
              <p>
                A heavyweight tee with jeans, joggers with a cap, a relaxed layer for the evening.
                Off-duty is still Gainsville — just at a slower pace.
              </p>
              <a className="world-link" href="#shop">Shop the look</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE LINE-UP ──────────────────────────────── */}
      <section className="section-pad shop-band" id="shop" aria-label="Shop the Gainsville collection">
        <div className="container">
          <div className="shop-head">
            <div data-reveal>
              <div className="eyebrow">02 — The collection</div>
              <h2 className="h-display">The Line-Up</h2>
            </div>
            <p data-reveal>
              One tee, three ways. Every colourway and every print from the lookbook — heavyweight cotton,
              washed tanks, barrel joggers and caps. Pick your size, then <b>check out on WhatsApp</b>.
            </p>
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

      {/* ── THE IDEA / PILLARS ───────────────────────── */}
      <section className="section-pad" id="idea" aria-label="The Gainsville brand idea">
        <div className="container">
          <div className="idea-head" data-reveal>
            <div className="eyebrow">03 — The idea</div>
            <h2 className="h-display">
              Built to train. Built to <span className="accent">live</span>. Built to belong.
            </h2>
            <p className="lede">
              Strength isn’t only in the weight room. It’s the discipline to train, the determination to run
              another kilometre, the confidence to try a new sport — or to wear exactly what you like.
            </p>
          </div>

          <div className="idea-grid">
            <div className="idea-col" data-reveal>
              <div className="idea-num">01 / Performance</div>
              <h3>Built to train</h3>
              <p>
                Training, lifting, running and the five-a-side. The brand’s roots: heavyweight fleece, washed
                cotton, cut-and-sew tanks and breathable mesh that survive the session and look better after it.
              </p>
            </div>
            <div className="idea-col" data-reveal>
              <div className="idea-num">02 / Lifestyle</div>
              <h3>Built to live</h3>
              <p>
                Everyday styling, travel, cafés, relaxed weekends. A tee with jeans, joggers with a cap,
                a light layer for the commute — clothes that carry you through the whole day, not just the hour.
              </p>
            </div>
            <div className="idea-col" data-reveal>
              <div className="idea-num">03 / Community</div>
              <h3>Built to belong</h3>
              <p>
                Basketball courts, football pitches, running clubs and the people in them. Real members,
                real stories, together in one wardrobe — tag <b style={{ color: 'var(--ink)' }}>#GainsvilleInMotion</b>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMMUNITY BANNER ─────────────────────────── */}
      <section className="community" id="community" aria-label="The Gainsville community">
        <img src="/images/community.jpg" alt="Runners stretching and warming up together on a Lagos street at sunrise, wearing Gainsville gear" loading="lazy" />
        <div className="scrim" aria-hidden="true" />
        <div className="container inner">
          <div className="eyebrow">Different ways to move</div>
          <blockquote>
            Different ways to move.<br />
            One <em>way to live.</em>
          </blockquote>
          <p>
            Gym. Court. Streets. Work. Wherever the day takes you, Gainsville moves with you —
            styled for life, made for movement.
          </p>
          <span className="hashtag">#GainsvilleInMotion</span>
        </div>
      </section>

      {/* ── HOW TO ORDER ─────────────────────────────── */}
      <section className="section-pad order-band" id="order" aria-label="How to order">
        <div className="container">
          <div data-reveal>
            <div className="eyebrow">04 — How it works</div>
            <h2 className="h-display">Pick it. WhatsApp it.<br /><span className="accent">Doorstep.</span></h2>
          </div>

          <div className="steps">
            <div className="step" data-reveal>
              <div className="n">01</div>
              <h4>Pick your pieces</h4>
              <p>Browse The Line-Up, choose colourways and sizes, and add everything to your cart. Your bag keeps everything — even if you refresh.</p>
            </div>
            <div className="step" data-reveal>
              <div className="n">02</div>
              <h4>Checkout on WhatsApp</h4>
              <p>Tap “Checkout on WhatsApp”. Your order — every piece, size, colourway and the full total — lands in our chat automatically. Nothing gets lost in translation.</p>
            </div>
            <div className="step" data-reveal>
              <div className="n">03</div>
              <h4>We confirm &amp; deliver</h4>
              <p>We confirm availability, delivery fee and payment (transfer or pay-on-delivery where available). Nationwide delivery — Lagos same/next-day.</p>
            </div>
          </div>

          <div className="wa-strip" data-reveal>
            <div>
              <div className="k">Prefer to order the old-school way?</div>
              <div className="num">+234 906 346 3179</div>
              <div style={{ color: 'var(--stone)', fontSize: 11, marginTop: 6 }}>Chat us directly — we reply fast. 7 days a week.</div>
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
              <div className="footer-tag">Athleisure for movement &amp; everyday life</div>
              <p className="footer-blurb">
                FIND YOUR STRENGTH. Heavyweight tees, washed tanks, barrel joggers and camp caps —
                designed in Lagos, worn everywhere life happens. From training to everything after. EST. 2022.
              </p>
            </div>
            <div>
              <h5>Shop</h5>
              <ul>
                <li><a href="#shop">The Line-Up</a></li>
                <li><a href="#shop">Tees</a></li>
                <li><a href="#shop">Tanks</a></li>
                <li><a href="#shop">Bottoms</a></li>
                <li><a href="#shop">Caps &amp; Socks</a></li>
                <li><button onClick={() => setSizeGuideOpen(true)} style={{ color: 'var(--ink-soft)', fontSize: 11.5, padding: 0 }}>Size Guide</button></li>
              </ul>
            </div>
            <div>
              <h5>Help</h5>
              <ul>
                <li><a href="#order">How to Order</a></li>
                <li><a href="#order">Delivery &amp; Payment</a></li>
                <li><a href="#order">Exchanges</a></li>
                <li><a href="#idea">About Gainsville</a></li>
              </ul>
            </div>
            <div>
              <h5>Talk to us</h5>
              <ul>
                <li><a className="footer-wa" href={waHello} target="_blank" rel="noreferrer">+234 906 346 3179 — WhatsApp</a></li>
                <li><span style={{ color: 'var(--stone)', fontSize: 11.5 }}>Nationwide delivery · Lagos same/next-day</span></li>
                <li><span style={{ color: 'var(--stone)', fontSize: 11.5 }}>Order online → confirm on WhatsApp</span></li>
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
         style={{ position: 'fixed', right: 18, bottom: 22, zIndex: 850, width: 54, height: 54, borderRadius: '50%', background: 'var(--whatsapp)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 26px rgba(22,21,15,0.22)', transition: 'transform .25s' }}
         onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
         onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="#062b16" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.23-.24-.59-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.51 0 1.48 1.08 2.92 1.23 3.12.15.2 2.12 3.23 5.13 4.53.72.31 1.27.5 1.71.64.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35m-4.9 4.81h-.01a9.3 9.3 0 0 1-4.88-1.4l-.35-.21-3.63.95.97-3.54-.23-.36a7.72 7.72 0 0 1-1.18-4.11 7.77 7.77 0 0 1 7.75-7.73 7.7 7.7 0 0 1 5.48 2.27 7.68 7.68 0 0 1 2.27 5.47 7.75 7.75 0 0 1-7.77 7.66m6.6-18.3A9.67 9.67 0 0 0 12.57 0C5.72 0 .2 5.52.2 12.38c0 2.18.57 4.31 1.65 6.19L.1 24l5.6-1.47a12.35 12.35 0 0 0 5.87 1.49h.01c6.85 0 12.37-5.52 12.37-12.37a12.3 12.3 0 0 0-3.77-8.83"/></svg>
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

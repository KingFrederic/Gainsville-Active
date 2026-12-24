import { useCallback, useEffect, useMemo, useState } from 'react';
import { PRODUCTS, CATEGORIES, formatNaira } from './data/products';
import type { Product, Category } from './data/products';
import { loadCart, saveCart, makeKey, cartCount, cartSubtotal, WHATSAPP_NUMBER } from './lib/cart';
import type { CartLine } from './lib/cart';
import ProductCard from './components/ProductCard';
import QuickView from './components/QuickView';
import CartDrawer from './components/CartDrawer';

const MARQUEE = ['FIND YOUR STRENGTH', 'GYM', 'COURT', 'STREETS', 'EVERYWHERE', 'FROM TRAINING TO EVERYTHING AFTER'];

const PRODUCT_DISPLAY_GROUPS = [
  // Male Shirt
  ['gainsville-original-tee', 'gainsville-nw-tee', 'athletic-club-net-tee', 'gainsville-sleeveless-tee', 'pain-tee'],
  // Female Shirt
  ['gainsville-original-female-tee', 'sins-tee'],
  // Male Tank
  ['gainsville-original-tank', 'twin-tiger-tank', 'fys-arm-cut-sleeveless', 'sf-arm-cut-sleeveless'],
  // Female Tank
  ['sins-tank-top'],
  // Male Shorts
  ['gainsville-original-jogger-shorts'],
  // Female Shorts
  ['gainsville-original-female-shorts'],
  // Joggers
  ['barrel-joggers', 'gainsville-original-retro-joggers'],
  // Hats
  ['gainsville-original-hat', 'sins-hat', 'gainsville-athletic-club-hat'],
  // Socks
  ['fys-socks'],
] as const;

const PRODUCT_DISPLAY_RANK = new Map<string, number>(
  PRODUCT_DISPLAY_GROUPS.flatMap((group, rank) => group.map((id) => [id, rank] as [string, number]))
);

function colorDistanceSquared(first: string, second: string) {
  const rgb = (hex: string) => hex.match(/[\da-f]{2}/gi)?.map((part) => parseInt(part, 16)) ?? [0, 0, 0];
  const [r1, g1, b1] = rgb(first);
  const [r2, g2, b2] = rgb(second);
  return (r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2;
}

function orderProductsForColorVariety(products: Product[]) {
  if (products.length < 3) return products;

  const minColorDistanceSquared = 60 ** 2;
  let bestOrder = products;
  let bestSimilarPairs = Number.POSITIVE_INFINITY;
  let bestTotalDistance = Number.NEGATIVE_INFINITY;

  // Try each possible first card, then greedily choose the most contrasting
  // default color. This spreads similar colorways through the product grid.
  products.forEach((firstProduct) => {
    const remaining = products.filter((product) => product !== firstProduct);
    const ordered = [firstProduct];

    while (remaining.length) {
      const previousColor = ordered[ordered.length - 1].variants[0].hex;
      let bestIndex = 0;
      let farthestDistance = -1;

      remaining.forEach((product, index) => {
        const distance = colorDistanceSquared(previousColor, product.variants[0].hex);
        if (distance > farthestDistance) {
          farthestDistance = distance;
          bestIndex = index;
        }
      });
      ordered.push(remaining.splice(bestIndex, 1)[0]);
    }

    let similarPairs = 0;
    let totalDistance = 0;
    for (let index = 1; index < ordered.length; index += 1) {
      const distance = colorDistanceSquared(ordered[index - 1].variants[0].hex, ordered[index].variants[0].hex);
      if (distance < minColorDistanceSquared) similarPairs += 1;
      totalDistance += distance;
    }

    if (similarPairs < bestSimilarPairs || (similarPairs === bestSimilarPairs && totalDistance > bestTotalDistance)) {
      bestOrder = ordered;
      bestSimilarPairs = similarPairs;
      bestTotalDistance = totalDistance;
    }
  });

  return bestOrder;
}

function orderProductsByType(products: Product[]) {
  const groups = new Map<number, Product[]>();
  products.forEach((product) => {
    const rank = PRODUCT_DISPLAY_RANK.get(product.id) ?? PRODUCT_DISPLAY_GROUPS.length;
    groups.set(rank, [...(groups.get(rank) ?? []), product]);
  });

  return Array.from(groups.entries())
    .sort(([firstRank], [secondRank]) => firstRank - secondRank)
    .flatMap(([, group]) => orderProductsForColorVariety(group));
}

const IDEA_CARDS = [
  {
    id: 'originals',
    name: 'The Originals',
    title: 'Needs no further introduction.',
    image: '/products/archtee-black-updated.jpg',
    alt: 'Black Gainsville Originals tee with the arch logo, shown from the front',
    copy: 'An expression of confidence in oneself, an appreciation of identity, and the freedom to be unapologetically who you are.',
  },
  {
    id: 'sins',
    name: 'Strong Is the New Sexy',
    title: 'Strength, on her terms.',
    image: '/products/catalog-sins-tee-pink.jpg',
    alt: 'Single pink Strong Is the New Sexy tee shown from the front',
    copy: 'A timeless celebration of strength, femininity, and the beauty of a woman who embraces her power. Redefining beauty beyond appearance.'
  },
  {
    id: 'pain',
    name: 'Pain',
    title: 'Choose how you respond.',
    image: '/products/zeal-black-front.jpg',
    alt: 'Single black Pain collection tee with a white chest graphic, shown from the front',
    copy: 'Pain is inevitable, suffering may be unavoidable, but helplessness is never the answer. A reminder that while we cannot always choose what we experience, we can choose how we respond.'
  },
  {
    id: 'fys',
    name: 'Find Your Strength',
    title: 'Become useful to others.',
    image: '/products/catalog-sf-armcut-fys-front.jpg',
    alt: 'Single grey Find Your Strength arm-cut sleeveless top shown from the front',
    copy: 'The pursuit of our fullest potential. Not merely to become stronger for ourselves, but to become more useful to those around us, and to carry a little more of the burden for others.',
  },
  {
    id: 'not-weak',
    name: 'Not Weak',
    title: 'You may simply be untrained.',
    image: '/products/untrained-white-red-front.jpg',
    alt: 'Single white Not Weak tee with a red chest badge, shown from the front',
    copy: 'A reminder that we are often capable of far more than we believe. What is humanly possible is not beyond you simply because you have yet to achieve it.\n\nThe law of nature is: Do the thing, and you shall have the power, but they who do not the thing have not the power.\n\nYou are not weak. You may simply be untrained.',
  },
  {
    id: 'ekun',
    name: 'Ekun',
    title: 'Quiet confidence.',
    image: '/products/twin-tiger-navy.jpg',
    alt: 'Single navy Ekun tiger tank shown from the back with twin tiger graphics',
    copy: 'The tiger. A symbol of strength, power, and the quiet confidence of knowing what you are capable of. A reminder that strength does not always need to announce itself.'
  },
];

export default function App() {
  const [cart, setCart] = useState<CartLine[]>(() => loadCart());
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const [activeIdeaId, setActiveIdeaId] = useState('originals');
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
    () => orderProductsByType(filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter]
  );
  const count = cartCount(cart);
  const subtotal = cartSubtotal(cart);

  const waHello = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Gainsville! I would like to place an order.')}`;

  return (
    <div className="grain">
      {/* ── ANNOUNCEMENT ─────────────────────────────── */}
      <div className="announce">THE VILLE COLLECTION <b>✦</b> NEW COLLECTION NOW LIVE <b>✦</b> FIND YOUR STRENGTH</div>

      {/* ── NAV ──────────────────────────────────────── */}
      <header className="nav">
        <a className="nav-logo" href="#top" aria-label="Gainsville — home">
          <span className="word">GAINSVILLE<sup>®</sup></span>
          <span className="est">EST. 2022</span>
        </a>
        <nav aria-label="Sections">
          <ul className="nav-links">
            <li><a href="#shop">The Ville Collection</a></li>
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

      {/* ── VILLE COLLECTION HERO ─────────────────────── */}
      <section className="ville-hero" id="top" aria-label="Introducing The Ville Collection">
        <img className="ville-hero-photo" src="/images/ville-collection-caps.jpg" alt="Gainsville embroidered caps in charcoal, rust, forest green, burgundy, and navy arranged along a wooden shelf" />
        <div className="ville-hero-shade" aria-hidden="true" />
        <div className="ville-hero-copy">
          <div className="ville-kicker"><span>Introducing</span><i /></div>
          <h1 className="ville-title" aria-label="The Ville Collection">
            <span>The</span><span className="ville-word">Ville</span><span className="collection-word">Collection</span>
          </h1>
          <div className="ville-motto">Wear what speaks to you <i /></div>
          <p className="ville-deck">
            Every piece carries a thought. A philosophy. A statement. Some celebrate identity, others challenge
            convention, and some serve as reminders of what we’re capable of.
          </p>
          <a className="ville-cta" href="#shop">
            Shop The Ville Collection
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
          </a>
        </div>
      </section>

      <section className="benefit-strip" aria-label="The Ville Collection values">
        <div className="benefit-item">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true"><path d="m16 3 3.6 8.1 8.8.8-6.7 5.8 2 8.6-7.7-4.5-7.7 4.5 2-8.6-6.7-5.8 8.8-.8L16 3Z" /></svg>
          <span>Athleisure</span>
        </div>
        <div className="benefit-item">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="16" cy="16" r="12" /><path d="M4 16h24M16 4c3.2 3.3 4.8 7.3 4.8 12S19.2 24.7 16 28c-3.2-3.3-4.8-7.3-4.8-12S12.8 7.3 16 4Z" /></svg>
          <span>Lifestyle</span>
        </div>
        <div className="benefit-item">
          <svg viewBox="0 0 36 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M18 16c-4.2-6.5-7-8.5-10-8.5a6.5 6.5 0 0 0 0 13c3 0 5.8-2 10-8.5Zm0 0c4.2 6.5 7 8.5 10 8.5a6.5 6.5 0 0 0 0-13c-3 0-5.8 2-10 8.5Z" /></svg>
          <span>Community</span>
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

      {/* ── COMMUNITY / COLLECTION PROMO ──────────────── */}
      <section className="community-promo" id="community" aria-label="The Gainsville community">
        <img src="/images/community.jpg" alt="Two athletes wearing Gainsville hoodies against a dark studio backdrop" loading="lazy" />
        <div className="community-promo-shade" aria-hidden="true" />
        <div className="community-promo-content">
          <div className="eyebrow">The Ville Collection</div>
          <h2>Wear what<br /><em>speaks to you.</em></h2>
          <p>Created in Lagos. Inspired by life. Made to be lived in.<span>EST. 2022</span></p>
          <a className="community-promo-cta" href="#shop">
            Explore The Collection
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
          </a>
        </div>
      </section>

      {/* ── THE VILLE COLLECTION ─────────────────────── */}
      <section className="section-pad shop-band" id="shop" aria-label="Shop The Ville Collection">
        <div className="container">
          <div className="shop-head">
            <div data-reveal>
              <div className="eyebrow">01 — The collection</div>
              <h2 className="h-display">The Ville Collection</h2>
            </div>
            <p data-reveal>
              An evolving collection of ideas, identities and expressions. Each piece carries a meaning. Each design
              tells a story. Find what speaks to you.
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

      {/* ── THE IDEA / COLLECTION ACCORDION ──────────── */}
      <section className="section-pad idea-section" id="idea" aria-label="The ideas behind The Ville Collection">
        <div className="container">
          <header className="idea-showcase-header" data-reveal>
            <div className="eyebrow">02 — The idea</div>
            <h2 className="h-display idea-showcase-title">Ideas to live by.</h2>
            <p className="idea-showcase-deck">
              <strong>Six ideas. Different expressions of strength.</strong>
              <em>Find the one that speaks to you.</em>
            </p>
          </header>

          <div className="idea-showcase-grid">
            <figure className="idea-feature" data-reveal>
              <div className="idea-feature-image">
                <img
                  className="idea-feature-photo"
                  src="/images/idea-showcase/ville-community.jpg"
                  alt="Two customers at the Gainsville collection event showing a Gainsville tee and matching apparel"
                />
                <div className="idea-detail-frame">
                  <img
                    src="/images/idea-showcase/ville-community-detail.jpg"
                    alt="Close-up of the Gainsville logo on the blue collection tee"
                    loading="lazy"
                  />
                </div>
              </div>
              <figcaption>The Ville Collection <span>/ Community</span></figcaption>
            </figure>

            <div className="idea-accordion" aria-label="Explore the six collection ideas">
              {IDEA_CARDS.map((idea, index) => {
                const isActive = activeIdeaId === idea.id;
                const buttonId = `idea-trigger-${idea.id}`;
                const panelId = `idea-panel-${idea.id}`;
                return (
                  <article className={`idea-accordion-item ${isActive ? 'active' : ''}`} key={idea.id}>
                    <h3>
                      <button
                        className="idea-accordion-trigger"
                        id={buttonId}
                        type="button"
                        aria-expanded={isActive}
                        aria-controls={panelId}
                        onClick={() => setActiveIdeaId(idea.id)}
                      >
                        <span className="idea-accordion-num">0{index + 1}</span>
                        <span className="idea-accordion-name">{idea.name}</span>
                        <span className="idea-accordion-icon" aria-hidden="true">{isActive ? '−' : '+'}</span>
                      </button>
                    </h3>
                    <div
                      className="idea-accordion-panel"
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isActive}
                    >
                      <div className="idea-accordion-expanded">
                        <div className="idea-accordion-copy">
                          <h4>{idea.title}</h4>
                          <p>{idea.copy.split('\n\n').map((paragraph, paragraphIndex) => <span className="idea-copy-paragraph" key={paragraphIndex}>{paragraph}</span>)}</p>
                          <a className="idea-explore" href="#shop">
                            Explore {idea.name} pieces
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                          </a>
                        </div>
                        <figure className="idea-product-photo">
                          <img src={idea.image} alt={idea.alt} loading="lazy" />
                        </figure>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <p className="idea-philosophy" data-reveal>
            More than designs, this is a collection of ideas and experiences. Every design carries a thought, a feeling,
            or a philosophy that means something to us. These are not just designs to wear. They are ideas to live by.
          </p>
        </div>
      </section>

      {/* ── HOW TO ORDER ─────────────────────────────── */}
      <section className="section-pad order-band" id="order" aria-label="How to order">
        <div className="container">
          <div data-reveal>
            <div className="eyebrow">03 — How it works</div>
            <h2 className="h-display">Pick it. WhatsApp it.<br /><span className="accent">Doorstep.</span></h2>
          </div>

          <div className="steps">
            <div className="step" data-reveal>
              <div className="n">01</div>
              <h4>Pick your pieces</h4>
              <p>Browse The Ville Collection, choose colourways and sizes, and add everything to your cart. Your bag keeps everything — even if you refresh.</p>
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
              <div className="num">0708 660 5413</div>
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
              <h5>Explore</h5>
              <ul>
                <li><a href="#shop">The Ville Collection</a></li>
                <li><a href="#shop">Tees</a></li>
                <li><a href="#shop">Tanks</a></li>
                <li><a href="#shop">Bottoms</a></li>
              </ul>
              <div className="footer-subgroup">
                <h5>Caps and Accessories</h5>
                <ul>
                  <li><a href="#shop">Caps &amp; Socks</a></li>
                  <li><button onClick={() => setSizeGuideOpen(true)} style={{ color: 'var(--ink-soft)', fontSize: 11.5, padding: 0 }}>Size Guide</button></li>
                </ul>
              </div>
            </div>
            <div>
              <h5>Information</h5>
              <ul>
                <li><a href="#order">How to Order</a></li>
                <li><a href="#order">Delivery &amp; Payment</a></li>
                <li><a href="#order">Exchanges</a></li>
                <li><a href="#idea">About Gainsville</a></li>
              </ul>
            </div>
            <div>
              <h5>G Connect</h5>
              <ul>
                <li><a className="footer-wa" href={waHello} target="_blank" rel="noreferrer">0708 660 5413 — WhatsApp</a></li>
                <li><span style={{ color: 'var(--stone)', fontSize: 11.5 }}>Nationwide delivery · Lagos same/next-day</span></li>
                <li><span style={{ color: 'var(--stone)', fontSize: 11.5 }}>Order online → confirm on WhatsApp</span></li>
              </ul>
            </div>
          </div>
          <div className="footer-watermark" aria-hidden="true">GAINSVILLE</div>
          <div className="footer-bottom">
            <span>Gainsville Athleisure 2022</span>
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

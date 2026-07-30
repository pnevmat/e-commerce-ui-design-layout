import ProductCard from '../components/ProductCard'
import Footer from '../components/Footer'
import { products, categories } from '../data'
import type { Product } from '../data'

interface HomePageProps {
  onNavigate: (page: string) => void
  onViewProduct: (product: Product) => void
  onAddToCart: (product: Product) => void
  onToggleWishlist: (product: Product) => void
  wishlistIds: Set<number>
}

export default function HomePage({
  onNavigate,
  onViewProduct,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}: HomePageProps) {
  const featured = products.slice(0, 8)

  return (
    <div className="bg-bg min-h-screen">
      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[88vh]">
        {/* Left: editorial text */}
        <div className="flex flex-col justify-center px-8 sm:px-14 lg:px-20 py-20 order-2 lg:order-1">
          <span
            className="text-gold text-xs font-medium mb-8 block"
            style={{ letterSpacing: '0.16em' }}
          >
            NEW COLLECTION — SUMMER 2026
          </span>
          <h1
            className="text-ink mb-6 leading-[1.08]"
            style={{
              fontFamily: 'DM Serif Display, Georgia, serif',
              fontSize: 'clamp(48px, 6vw, 88px)',
            }}
          >
            Objects of<br />Quiet Desire
          </h1>
          <p className="text-muted-fg text-lg leading-relaxed max-w-sm mb-10">
            Physical craft and digital excellence, curated for those who understand the difference between luxury and noise.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate('catalog')}
              className="px-8 py-4 bg-ink text-surface text-sm font-medium hover:bg-ink-light transition-colors"
              style={{ letterSpacing: '0.07em' }}
            >
              EXPLORE COLLECTION
            </button>
            <button
              onClick={() => onNavigate('catalog')}
              className="px-8 py-4 border border-border text-ink text-sm font-medium hover:border-ink transition-colors"
              style={{ letterSpacing: '0.07em' }}
            >
              DIGITAL DOWNLOADS
            </button>
          </div>

          {/* Stats row */}
          <div className="flex gap-8 mt-14 pt-8 border-t border-border">
            {[
              { n: '2,400+', label: 'Products' },
              { n: '42', label: 'Countries Shipped' },
              { n: '98%', label: 'Satisfaction Rate' },
            ].map(s => (
              <div key={s.label}>
                <div
                  className="text-ink text-xl font-semibold mb-0.5"
                  style={{ fontFamily: 'DM Mono, monospace' }}
                >
                  {s.n}
                </div>
                <div className="text-xs text-muted-fg">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: hero image */}
        <div className="relative bg-muted overflow-hidden order-1 lg:order-2 min-h-[50vh] lg:min-h-full">
          <img
            src="https://images.unsplash.com/photo-1768025719875-48ed072f3084?w=1000&h=1200&fit=crop&auto=format"
            alt="Noir Essence Perfume on stone surface"
            className="w-full h-full object-cover"
          />
          {/* Overlay card */}
          <button
            onClick={() => onViewProduct(products[0])}
            className="absolute bottom-6 left-6 bg-surface/92 border border-border px-5 py-4 hover:border-ink transition-colors text-left group"
          >
            <div className="text-xs text-muted-fg mb-1" style={{ letterSpacing: '0.06em' }}>
              FEATURED PRODUCT
            </div>
            <div
              className="text-ink text-base mb-1"
              style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}
            >
              Noir Essence EDP
            </div>
            <div
              className="text-ink text-sm"
              style={{ fontFamily: 'DM Mono, monospace' }}
            >
              $285
            </div>
          </button>
        </div>
      </section>

      {/* ── MARQUEE STRIP ─────────────────────────────────────────────── */}
      <div className="border-y border-border bg-muted overflow-hidden py-3">
        <div className="flex gap-12 items-center whitespace-nowrap text-xs text-muted-fg" style={{ letterSpacing: '0.1em' }}>
          {Array(3).fill(['FREE WORLDWIDE SHIPPING', 'INSTANT DIGITAL DELIVERY', 'HAND-CURATED SELECTION', 'SECURE CHECKOUT', 'LIFETIME DOWNLOAD ACCESS', '30-DAY RETURNS']).flat().map((t, i) => (
            <span key={i} className="flex items-center gap-4">
              <span className="w-1 h-1 bg-gold rounded-full inline-block" />
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ── FEATURED CATEGORIES ───────────────────────────────────────── */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs text-gold font-medium" style={{ letterSpacing: '0.14em' }}>
              BROWSE BY CATEGORY
            </span>
            <h2
              className="text-ink mt-2"
              style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: '36px' }}
            >
              Shop the Edit
            </h2>
          </div>
          <button
            onClick={() => onNavigate('catalog')}
            className="hidden sm:flex items-center gap-2 text-sm text-muted-fg hover:text-ink transition-colors font-medium"
          >
            View all categories
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map(cat => (
            <button
              key={cat.name}
              onClick={() => onNavigate('catalog')}
              className="group relative overflow-hidden bg-muted aspect-[3/4]"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="text-bg text-base font-medium" style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}>
                  {cat.name}
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span
                    className="text-bg/70 text-xs"
                    style={{ fontFamily: 'DM Mono, monospace' }}
                  >
                    {cat.count} items
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 border border-white/30 text-bg/80"
                    style={{ letterSpacing: '0.06em', fontSize: '9px' }}
                  >
                    {cat.type === 'digital' ? 'DIGITAL' : 'PHYSICAL'}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── PRODUCT SHOWCASE ──────────────────────────────────────────── */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-10 pb-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs text-gold font-medium" style={{ letterSpacing: '0.14em' }}>
              HAND-PICKED FOR YOU
            </span>
            <h2
              className="text-ink mt-2"
              style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: '36px' }}
            >
              Featured Products
            </h2>
          </div>
          <button
            onClick={() => onNavigate('catalog')}
            className="hidden sm:flex items-center gap-2 text-sm text-muted-fg hover:text-ink transition-colors font-medium"
          >
            View all
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {featured.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onView={onViewProduct}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.has(p.id)}
            />
          ))}
        </div>
      </section>

      {/* ── SPLIT PROMO BANNER ────────────────────────────────────────── */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Physical */}
          <div
            className="relative overflow-hidden bg-muted p-10 flex flex-col justify-end min-h-[400px] cursor-pointer group"
            onClick={() => onNavigate('catalog')}
          >
            <img
              src="https://images.unsplash.com/photo-1781793326465-78eedc921d7d?w=800&h=500&fit=crop&auto=format"
              alt="Gold jewelry on white surface"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
            <div className="relative z-10">
              <span className="text-bg/70 text-xs font-medium" style={{ letterSpacing: '0.12em' }}>
                PHYSICAL GOODS
              </span>
              <h3
                className="text-bg text-3xl mt-2 mb-4 leading-snug"
                style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}
              >
                Handcrafted for the Senses
              </h3>
              <button
                className="inline-flex items-center gap-2 px-6 py-3 bg-surface text-ink text-sm font-medium hover:bg-gold-pale transition-colors"
                style={{ letterSpacing: '0.06em' }}
              >
                SHOP PHYSICAL
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Digital */}
          <div
            className="relative overflow-hidden bg-ink p-10 flex flex-col justify-end min-h-[400px] cursor-pointer group"
            onClick={() => onNavigate('catalog')}
          >
            <div className="absolute inset-0 opacity-10">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute text-surface text-xs"
                  style={{
                    fontFamily: 'DM Mono, monospace',
                    top: `${(i * 17) % 100}%`,
                    left: `${(i * 23) % 100}%`,
                    opacity: 0.4,
                    fontSize: '10px',
                  }}
                >
                  {['UI KIT', 'COURSE', 'LOOPS', 'TEMPLATE', 'MANUAL'][i % 5]}
                </div>
              ))}
            </div>
            <div className="relative z-10">
              <span className="text-gold text-xs font-medium" style={{ letterSpacing: '0.12em' }}>
                DIGITAL DOWNLOADS
              </span>
              <h3
                className="text-bg text-3xl mt-2 mb-4 leading-snug"
                style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}
              >
                Instantly Yours,<br />Forever Yours
              </h3>
              <button
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/25 text-bg text-sm font-medium hover:bg-white/10 transition-colors"
                style={{ letterSpacing: '0.06em' }}
              >
                BROWSE DIGITAL
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BADGES ──────────────────────────────────────────────── */}
      <section className="border-t border-border bg-surface">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-16">
            {[
              {
                icon: (
                  <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <rect x="1" y="3" width="15" height="13" rx="1" />
                    <path d="M16 8h4l3 5v3h-7V8z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                ),
                title: 'Free Worldwide Shipping',
                text: 'Complimentary shipping on all orders over $150. Express options available at checkout.',
              },
              {
                icon: (
                  <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                ),
                title: 'Secure Checkout',
                text: '256-bit SSL encryption. We accept all major cards, PayPal, and crypto payments.',
              },
              {
                icon: (
                  <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                ),
                title: 'Instant Digital Delivery',
                text: 'Download your digital purchases immediately after payment confirmation. No waiting.',
              },
            ].map(badge => (
              <div key={badge.title} className="flex flex-col items-center text-center gap-4">
                <div className="w-14 h-14 border border-border flex items-center justify-center text-ink">
                  {badge.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink mb-1.5">{badge.title}</div>
                  <p className="text-sm text-muted-fg leading-relaxed">{badge.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}

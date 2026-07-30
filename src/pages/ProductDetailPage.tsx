import { useState } from 'react'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import { products } from '../data'
import type { Product } from '../data'

interface ProductDetailPageProps {
  product: Product
  onNavigate: (page: string) => void
  onAddToCart: (product: Product) => void
  onToggleWishlist: (product: Product) => void
  isWishlisted: boolean
  wishlistIds: Set<number>
  onViewProduct: (product: Product) => void
}

function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(s => (
        <svg key={s} width={size} height={size} viewBox="0 0 24 24"
          fill={s <= Math.round(rating) ? '#C09B52' : 'none'} stroke="#C09B52" strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  )
}

const REVIEWS = [
  {
    id: 1, author: 'Isabelle M.', avatar: 'IM', rating: 5, date: 'Jun 14, 2026',
    text: "Absolute perfection. The packaging alone justified the price. The scent opens with a dazzling citrus note that dries down into the most sophisticated woody base I've ever encountered.",
    verified: true,
  },
  {
    id: 2, author: 'Sebastian K.', avatar: 'SK', rating: 5, date: 'May 28, 2026',
    text: "I've purchased from many luxury fragrance houses and this is on par with any of them. Exceptional longevity — still detectable 14 hours later. Will be purchasing the full collection.",
    verified: true,
  },
  {
    id: 3, author: 'Naomi R.', avatar: 'NR', rating: 4, date: 'May 11, 2026',
    text: "Stunning bottle and an incredible scent. Four stars only because I wish the 100ml option was available. The 50ml will be gone in no time — I wear it daily.",
    verified: true,
  },
]

const SPECS = [
  { label: 'Volume', value: '50ml / 1.7 fl oz' },
  { label: 'Concentration', value: 'Eau de Parfum (20%)' },
  { label: 'Top Notes', value: 'Bergamot, Pink Pepper, Cardamom' },
  { label: 'Heart Notes', value: 'Oud, Rose, Iris' },
  { label: 'Base Notes', value: 'Vetiver, Amber, Sandalwood' },
  { label: 'Longevity', value: '10–14 hours' },
  { label: 'Sillage', value: 'Moderate to heavy' },
  { label: 'Origin', value: 'Grasse, France' },
  { label: 'Bottle Material', value: 'Hand-blown Venetian glass' },
  { label: 'SKU', value: 'FRG-001-50ML' },
]

const FAQS = [
  {
    q: 'Is this an authentic designer fragrance?',
    a: 'Yes. All fragrances are sourced directly from licensed distributors. Every product comes with a certificate of authenticity.',
  },
  {
    q: 'What is your return policy for fragrances?',
    a: 'Unopened fragrances in original packaging may be returned within 30 days. Due to hygiene reasons, opened items are final sale. Contact our support team within 14 days if you receive a damaged item.',
  },
  {
    q: 'How should I store my fragrance?',
    a: 'Store in a cool, dry place away from direct sunlight and heat. Avoid storing in bathrooms due to humidity fluctuations. Properly stored, this fragrance will last 4–5 years.',
  },
]

export default function ProductDetailPage({
  product,
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  wishlistIds,
  onViewProduct,
}: ProductDetailPageProps) {
  const [activeImage, setActiveImage] = useState(0)
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState<'reviews' | 'specs' | 'faq'>('reviews')
  const [chatOpen, setChatOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const related = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4)
  const fallbackRelated = products.filter(p => p.id !== product.id).slice(0, 4)
  const relatedProducts = related.length >= 2 ? related : fallbackRelated

  const thumbnailParams = ['?w=200&h=240&fit=crop&auto=format', '?w=200&h=240&fit=crop&auto=format&sat=-20', '?w=200&h=240&fit=crop&auto=format&bri=5', '?w=200&h=240&fit=crop&auto=format&con=5']

  return (
    <div className="bg-bg min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-surface">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-4">
          <div className="flex items-center gap-2 text-xs text-muted-fg" style={{ letterSpacing: '0.04em' }}>
            <button onClick={() => onNavigate('home')} className="hover:text-ink transition-colors">Home</button>
            <span>/</span>
            <button onClick={() => onNavigate('catalog')} className="hover:text-ink transition-colors">Catalog</button>
            <span>/</span>
            <span className="text-ink">{product.name}</span>
          </div>
        </div>
      </div>

      {/* ── PRODUCT MAIN ──────────────────────────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-12 xl:gap-16">

          {/* LEFT: Image gallery */}
          <div className="flex gap-4">
            {/* Thumbnails */}
            <div className="flex flex-col gap-3 flex-shrink-0">
              {thumbnailParams.map((params, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-16 h-20 overflow-hidden border-2 transition-colors ${
                    activeImage === i ? 'border-ink' : 'border-border hover:border-muted-fg'
                  }`}
                >
                  <img
                    src={product.image + params}
                    alt={`${product.name} view ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Main image */}
            <div className="flex-1 bg-muted overflow-hidden aspect-[4/5]">
              <img
                src={product.image + thumbnailParams[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
            </div>
          </div>

          {/* RIGHT: Product info */}
          <div className="flex flex-col">
            {/* Badges */}
            <div className="flex items-center gap-2 mb-4">
              {product.type === 'digital' ? (
                <span className="px-3 py-1 bg-digital-pale text-digital text-xs font-medium" style={{ letterSpacing: '0.06em' }}>
                  DIGITAL DOWNLOAD
                </span>
              ) : (
                <span className="px-3 py-1 bg-gold-pale text-ink text-xs font-medium" style={{ letterSpacing: '0.06em' }}>
                  PHYSICAL PRODUCT
                </span>
              )}
              {product.badge && (
                <span className="px-3 py-1 bg-ink text-surface text-xs font-medium" style={{ letterSpacing: '0.06em' }}>
                  {product.badge.toUpperCase()}
                </span>
              )}
            </div>

            <div className="text-xs text-muted-fg mb-2" style={{ letterSpacing: '0.06em' }}>
              {product.category.toUpperCase()}
            </div>

            <h1
              className="text-ink mb-4 leading-tight"
              style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: '32px' }}
            >
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <Stars rating={product.rating} size={16} />
              <span className="text-sm text-muted-fg" style={{ fontFamily: 'DM Mono, monospace' }}>
                {product.rating} / 5.0
              </span>
              <span className="text-border">|</span>
              <button className="text-sm text-muted-fg hover:text-ink underline underline-offset-2 transition-colors">
                {product.reviews.toLocaleString()} reviews
              </button>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-5">
              <span
                className="text-ink text-3xl font-semibold"
                style={{ fontFamily: 'DM Mono, monospace' }}
              >
                ${product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-muted-fg text-lg line-through" style={{ fontFamily: 'DM Mono, monospace' }}>
                    ${product.originalPrice}
                  </span>
                  <span className="text-success text-sm font-medium">
                    Save ${product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>

            <p className="text-muted-fg text-sm leading-relaxed mb-6 border-t border-b border-border py-5">
              {product.description}
            </p>

            {/* Stock / delivery status */}
            <div className="mb-6">
              {product.inStock ? (
                <div className="flex items-center gap-2 text-success text-sm font-medium">
                  <div className="w-2 h-2 bg-success rounded-full" />
                  {product.type === 'digital' ? 'Instant Download Available' : 'In Stock — Ships within 2–3 business days'}
                </div>
              ) : (
                <div className="flex items-center gap-2 text-error text-sm font-medium">
                  <div className="w-2 h-2 bg-error rounded-full" />
                  Currently Out of Stock
                </div>
              )}
              {product.type === 'physical' && product.weight && (
                <div className="text-xs text-muted-fg mt-1.5" style={{ fontFamily: 'DM Mono, monospace' }}>
                  SKU: {product.sku} · Weight: {product.weight}
                </div>
              )}
              {product.type === 'digital' && product.fileSize && (
                <div className="text-xs text-muted-fg mt-1.5" style={{ fontFamily: 'DM Mono, monospace' }}>
                  SKU: {product.sku} · File Size: {product.fileSize}
                </div>
              )}
            </div>

            {/* Quantity */}
            {product.type === 'physical' && (
              <div className="mb-5">
                <div className="text-xs font-medium text-ink mb-2" style={{ letterSpacing: '0.07em' }}>
                  QUANTITY
                </div>
                <div className="flex items-center border border-border w-fit">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-10 h-10 flex items-center justify-center text-muted-fg hover:text-ink hover:bg-muted transition-colors text-lg"
                  >
                    −
                  </button>
                  <span
                    className="w-12 text-center text-sm text-ink font-medium border-l border-r border-border py-2"
                    style={{ fontFamily: 'DM Mono, monospace' }}
                  >
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="w-10 h-10 flex items-center justify-center text-muted-fg hover:text-ink hover:bg-muted transition-colors text-lg"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* CTA buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={() => { onAddToCart(product); onNavigate('cart') }}
                disabled={!product.inStock}
                className={`w-full py-4 text-sm font-semibold transition-colors ${
                  product.inStock
                    ? 'bg-ink text-surface hover:bg-ink-light'
                    : 'bg-muted text-muted-fg cursor-not-allowed'
                }`}
                style={{ letterSpacing: '0.08em' }}
              >
                {product.inStock
                  ? product.type === 'digital' ? 'PURCHASE & DOWNLOAD' : 'ADD TO CART'
                  : 'OUT OF STOCK'}
              </button>
              <button
                onClick={() => onToggleWishlist(product)}
                className={`w-full py-3.5 text-sm font-medium border transition-colors flex items-center justify-center gap-2 ${
                  isWishlisted
                    ? 'border-gold text-gold bg-gold-pale'
                    : 'border-border text-muted-fg hover:text-ink hover:border-ink'
                }`}
                style={{ letterSpacing: '0.06em' }}
              >
                <svg width="14" height="14" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                {isWishlisted ? 'SAVED TO WISHLIST' : 'ADD TO WISHLIST'}
              </button>
            </div>

            {/* Digital download note */}
            {product.type === 'digital' && (
              <div className="mt-5 p-4 bg-digital-pale border border-digital/20">
                <div className="flex items-start gap-3">
                  <svg width="16" height="16" fill="none" stroke="#2A5CB8" strokeWidth="1.75" viewBox="0 0 24 24" className="flex-shrink-0 mt-0.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <div>
                    <div className="text-digital text-xs font-semibold mb-0.5" style={{ letterSpacing: '0.05em' }}>
                      INSTANT DELIVERY
                    </div>
                    <p className="text-digital text-xs leading-relaxed">
                      Your download link will be emailed immediately after payment confirmation. Files also available in your account dashboard.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Trust row */}
            <div className="mt-6 flex items-center gap-6 pt-5 border-t border-border">
              {[
                { icon: '🔒', label: 'Secure payment' },
                { icon: '↩', label: '30-day returns' },
                { icon: '✓', label: 'Authenticity guaranteed' },
              ].map(t => (
                <div key={t.label} className="flex items-center gap-1.5 text-xs text-muted-fg">
                  <span>{t.icon}</span>
                  <span>{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── TABS: REVIEWS / SPECS / FAQ ───────────────────────────────── */}
      <div className="border-t border-border bg-surface">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          {/* Tab nav */}
          <div className="flex border-b border-border">
            {[
              { id: 'reviews' as const, label: `Reviews (${product.reviews.toLocaleString()})` },
              { id: 'specs' as const, label: 'Specifications' },
              { id: 'faq' as const, label: 'FAQ' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 text-sm font-medium transition-colors border-b-2 -mb-px ${
                  activeTab === tab.id
                    ? 'border-ink text-ink'
                    : 'border-transparent text-muted-fg hover:text-ink'
                }`}
                style={{ letterSpacing: '0.02em' }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="py-10">
            {/* Reviews */}
            {activeTab === 'reviews' && (
              <div className="max-w-3xl">
                {/* Rating summary */}
                <div className="flex items-center gap-8 mb-10 p-6 bg-muted border border-border">
                  <div className="text-center">
                    <div
                      className="text-ink text-5xl font-semibold"
                      style={{ fontFamily: 'DM Mono, monospace' }}
                    >
                      {product.rating}
                    </div>
                    <Stars rating={product.rating} size={18} />
                    <div className="text-xs text-muted-fg mt-1">{product.reviews.toLocaleString()} reviews</div>
                  </div>
                  <div className="flex-1">
                    {[5, 4, 3, 2, 1].map(star => {
                      const pct = star === 5 ? 72 : star === 4 ? 20 : star === 3 ? 6 : star === 2 ? 2 : 0
                      return (
                        <div key={star} className="flex items-center gap-3 mb-1.5">
                          <span className="text-xs text-muted-fg w-3" style={{ fontFamily: 'DM Mono, monospace' }}>
                            {star}
                          </span>
                          <div className="flex-1 h-1.5 bg-border">
                            <div className="h-full bg-gold" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-xs text-muted-fg w-8" style={{ fontFamily: 'DM Mono, monospace' }}>
                            {pct}%
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Individual reviews */}
                <div className="space-y-6">
                  {REVIEWS.map(r => (
                    <div key={r.id} className="border-b border-border pb-6 last:border-0">
                      <div className="flex items-start gap-4">
                        <div
                          className="w-9 h-9 rounded-full bg-muted border border-border flex items-center justify-center text-xs font-semibold text-ink flex-shrink-0"
                          style={{ fontFamily: 'DM Mono, monospace' }}
                        >
                          {r.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-4 mb-1.5">
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-medium text-ink">{r.author}</span>
                              {r.verified && (
                                <span className="text-xs text-success" style={{ letterSpacing: '0.04em' }}>
                                  ✓ Verified Purchase
                                </span>
                              )}
                            </div>
                            <span className="text-xs text-muted-fg flex-shrink-0">{r.date}</span>
                          </div>
                          <Stars rating={r.rating} size={13} />
                          <p className="text-sm text-muted-fg leading-relaxed mt-2">{r.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Specs */}
            {activeTab === 'specs' && (
              <div className="max-w-xl">
                <div className="border border-border">
                  {SPECS.map((spec, i) => (
                    <div
                      key={spec.label}
                      className={`flex gap-6 px-5 py-3.5 text-sm ${i % 2 === 0 ? 'bg-surface' : 'bg-muted'}`}
                    >
                      <span className="text-muted-fg w-40 flex-shrink-0">{spec.label}</span>
                      <span className="text-ink font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQ */}
            {activeTab === 'faq' && (
              <div className="max-w-2xl space-y-1">
                {FAQS.map((faq, i) => (
                  <div key={i} className="border border-border">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-ink text-left hover:bg-muted transition-colors"
                    >
                      <span>{faq.q}</span>
                      <svg
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        className={`flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                    {openFaq === i && (
                      <div className="px-5 pb-4 text-sm text-muted-fg leading-relaxed border-t border-border">
                        <p className="pt-3">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── RELATED PRODUCTS ──────────────────────────────────────────── */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
        <h2
          className="text-ink mb-8"
          style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: '32px' }}
        >
          You May Also Like
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {relatedProducts.map(p => (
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

      <Footer onNavigate={onNavigate} />

      {/* ── LIVE CHAT WIDGET ──────────────────────────────────────────── */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {chatOpen && (
          <div className="bg-surface border border-border shadow-xl w-72">
            {/* Chat header */}
            <div className="bg-ink px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span className="text-bg text-sm font-medium">Live Support</span>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-bg/60 hover:text-bg transition-colors">
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-4 min-h-[160px]">
              <div className="flex items-start gap-2 mb-3">
                <div className="w-7 h-7 bg-muted border border-border flex items-center justify-center text-xs font-medium text-ink flex-shrink-0">
                  L
                </div>
                <div className="bg-muted px-3 py-2 text-xs text-ink leading-relaxed max-w-[200px]">
                  Hi! I'm Léa from LUXE support. How can I help you today?
                </div>
              </div>
            </div>
            <div className="border-t border-border p-3 flex gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 text-xs text-ink outline-none placeholder-muted-fg bg-transparent"
              />
              <button className="p-1.5 bg-ink text-surface hover:bg-ink-light transition-colors">
                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          </div>
        )}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-12 h-12 bg-ink text-surface rounded-full flex items-center justify-center shadow-lg hover:bg-ink-light transition-colors"
        >
          {chatOpen ? (
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}

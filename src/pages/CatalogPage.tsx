import { useState, useMemo } from 'react'
import ProductCard from '../components/ProductCard'
import Footer from '../components/Footer'
import { products } from '../data'
import type { Product, ProductType } from '../data'

interface CatalogPageProps {
  onNavigate: (page: string) => void
  onViewProduct: (product: Product) => void
  onAddToCart: (product: Product) => void
  onToggleWishlist: (product: Product) => void
  wishlistIds: Set<number>
}

const ALL_CATEGORIES = ['All', 'Fragrance', 'Watches', 'Jewelry', 'Beauty', 'Design Templates', 'Courses', 'Home', 'Music', 'Apparel']
const SORT_OPTIONS = ['Newest', 'Best Selling', 'Price: Low to High', 'Price: High to Low', 'Top Rated']

export default function CatalogPage({
  onNavigate,
  onViewProduct,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}: CatalogPageProps) {
  const [category, setCategory] = useState('All')
  const [productType, setProductType] = useState<ProductType | 'all'>('all')
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(1500)
  const [minRating, setMinRating] = useState(0)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sort, setSort] = useState('Newest')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const filtered = useMemo(() => {
    let result = [...products]
    if (category !== 'All') result = result.filter(p => p.category === category)
    if (productType !== 'all') result = result.filter(p => p.type === productType)
    result = result.filter(p => p.price >= minPrice && p.price <= maxPrice)
    if (minRating > 0) result = result.filter(p => p.rating >= minRating)
    if (inStockOnly) result = result.filter(p => p.inStock)

    switch (sort) {
      case 'Price: Low to High': result.sort((a, b) => a.price - b.price); break
      case 'Price: High to Low': result.sort((a, b) => b.price - a.price); break
      case 'Top Rated': result.sort((a, b) => b.rating - a.rating); break
      case 'Best Selling': result.sort((a, b) => b.reviews - a.reviews); break
    }
    return result
  }, [category, productType, minPrice, maxPrice, minRating, inStockOnly, sort])

  const Sidebar = () => (
    <aside className="w-64 flex-shrink-0">
      <div className="sticky top-20">
        {/* Category */}
        <div className="mb-8">
          <div className="text-xs font-semibold text-ink mb-4" style={{ letterSpacing: '0.1em' }}>
            CATEGORY
          </div>
          <div className="space-y-1">
            {ALL_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                  category === cat
                    ? 'bg-ink text-surface'
                    : 'text-muted-fg hover:text-ink hover:bg-muted'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Type */}
        <div className="mb-8 pt-6 border-t border-border">
          <div className="text-xs font-semibold text-ink mb-4" style={{ letterSpacing: '0.1em' }}>
            PRODUCT TYPE
          </div>
          <div className="flex gap-2">
            {[
              { value: 'all', label: 'All' },
              { value: 'physical', label: 'Physical' },
              { value: 'digital', label: 'Digital' },
            ].map(opt => (
              <button
                key={opt.value}
                onClick={() => setProductType(opt.value as ProductType | 'all')}
                className={`flex-1 py-2 text-xs font-medium border transition-colors ${
                  productType === opt.value
                    ? 'bg-ink text-surface border-ink'
                    : 'border-border text-muted-fg hover:text-ink hover:border-ink'
                }`}
                style={{ letterSpacing: '0.04em' }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="mb-8 pt-6 border-t border-border">
          <div className="text-xs font-semibold text-ink mb-4" style={{ letterSpacing: '0.1em' }}>
            PRICE RANGE
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1">
              <label className="text-xs text-muted-fg mb-1 block">Min</label>
              <div className="flex items-center border border-border px-2 py-1.5">
                <span className="text-xs text-muted-fg mr-1">$</span>
                <input
                  type="number"
                  value={minPrice}
                  onChange={e => setMinPrice(Number(e.target.value))}
                  className="w-full text-sm text-ink bg-transparent outline-none"
                  min={0}
                  max={maxPrice}
                />
              </div>
            </div>
            <span className="text-muted-fg text-xs mt-4">—</span>
            <div className="flex-1">
              <label className="text-xs text-muted-fg mb-1 block">Max</label>
              <div className="flex items-center border border-border px-2 py-1.5">
                <span className="text-xs text-muted-fg mr-1">$</span>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  className="w-full text-sm text-ink bg-transparent outline-none"
                  min={minPrice}
                  max={2000}
                />
              </div>
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={1500}
            value={maxPrice}
            onChange={e => setMaxPrice(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-fg mt-1" style={{ fontFamily: 'DM Mono, monospace' }}>
            <span>$0</span>
            <span>$1,500</span>
          </div>
        </div>

        {/* Rating */}
        <div className="mb-8 pt-6 border-t border-border">
          <div className="text-xs font-semibold text-ink mb-4" style={{ letterSpacing: '0.1em' }}>
            MIN. RATING
          </div>
          <div className="space-y-1.5">
            {[0, 3, 3.5, 4, 4.5].map(r => (
              <button
                key={r}
                onClick={() => setMinRating(r)}
                className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors ${
                  minRating === r ? 'bg-ink text-surface' : 'text-muted-fg hover:text-ink hover:bg-muted'
                }`}
              >
                {r === 0 ? (
                  'Any rating'
                ) : (
                  <>
                    <span style={{ fontFamily: 'DM Mono, monospace' }}>{r}+</span>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map(s => (
                        <svg key={s} width="10" height="10" viewBox="0 0 24 24"
                          fill={s <= r ? '#C09B52' : 'none'} stroke="#C09B52" strokeWidth="1.5">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      ))}
                    </div>
                  </>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Availability */}
        <div className="pt-6 border-t border-border">
          <div className="text-xs font-semibold text-ink mb-4" style={{ letterSpacing: '0.1em' }}>
            AVAILABILITY
          </div>
          <label className="flex items-center gap-3 cursor-pointer group">
            <div
              onClick={() => setInStockOnly(!inStockOnly)}
              className={`w-10 h-5 rounded-full transition-colors relative ${inStockOnly ? 'bg-ink' : 'bg-border'}`}
            >
              <div
                className={`absolute top-0.5 w-4 h-4 bg-surface rounded-full transition-transform shadow-sm ${
                  inStockOnly ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </div>
            <span className="text-sm text-muted-fg group-hover:text-ink transition-colors">
              In Stock Only
            </span>
          </label>
        </div>

        {/* Reset */}
        <button
          onClick={() => {
            setCategory('All'); setProductType('all'); setMinPrice(0)
            setMaxPrice(1500); setMinRating(0); setInStockOnly(false)
          }}
          className="mt-8 w-full py-2.5 border border-border text-sm text-muted-fg hover:text-ink hover:border-ink transition-colors"
          style={{ letterSpacing: '0.04em' }}
        >
          Reset Filters
        </button>
      </div>
    </aside>
  )

  return (
    <div className="bg-bg min-h-screen">
      {/* Header */}
      <div className="border-b border-border bg-surface">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-8">
          <div className="flex items-center gap-2 text-xs text-muted-fg mb-3" style={{ letterSpacing: '0.04em' }}>
            <button onClick={() => onNavigate('home')} className="hover:text-ink transition-colors">Home</button>
            <span>/</span>
            <span className="text-ink">Catalog</span>
          </div>
          <h1
            className="text-ink"
            style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: '40px' }}
          >
            All Products
          </h1>
          <p className="text-muted-fg text-sm mt-1">
            {filtered.length} results {category !== 'All' ? `in ${category}` : ''}
          </p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        <div className="flex gap-10">
          {/* Sidebar — desktop */}
          <div className="hidden lg:block">
            <Sidebar />
          </div>

          {/* Main grid */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4 mb-7">
              {/* Mobile filter toggle */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 border border-border text-sm text-muted-fg hover:text-ink hover:border-ink transition-colors"
              >
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="20" y2="12" /><line x1="12" y1="18" x2="20" y2="18" />
                </svg>
                Filters
              </button>

              {/* Active filter pills */}
              <div className="hidden lg:flex items-center gap-2 flex-wrap">
                {category !== 'All' && (
                  <span
                    className="flex items-center gap-1.5 px-3 py-1 bg-muted text-ink text-xs border border-border"
                  >
                    {category}
                    <button onClick={() => setCategory('All')} className="text-muted-fg hover:text-ink">×</button>
                  </span>
                )}
                {productType !== 'all' && (
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-muted text-ink text-xs border border-border">
                    {productType}
                    <button onClick={() => setProductType('all')} className="text-muted-fg hover:text-ink">×</button>
                  </span>
                )}
                {inStockOnly && (
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-muted text-ink text-xs border border-border">
                    In Stock
                    <button onClick={() => setInStockOnly(false)} className="text-muted-fg hover:text-ink">×</button>
                  </span>
                )}
              </div>

              {/* Sort */}
              <div className="ml-auto flex items-center gap-2">
                <span className="text-xs text-muted-fg hidden sm:block" style={{ letterSpacing: '0.05em' }}>
                  SORT:
                </span>
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="text-sm text-ink border border-border px-3 py-2 bg-surface outline-none hover:border-ink transition-colors cursor-pointer"
                >
                  {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            </div>

            {/* Mobile sidebar */}
            {sidebarOpen && (
              <div className="lg:hidden mb-6 p-5 border border-border bg-surface">
                <Sidebar />
              </div>
            )}

            {/* Product Grid */}
            {filtered.length === 0 ? (
              <div className="py-20 text-center">
                <div className="text-muted-fg text-4xl mb-4">∅</div>
                <p className="text-muted-fg text-sm">No products match your filters.</p>
                <button
                  onClick={() => { setCategory('All'); setProductType('all'); setMinPrice(0); setMaxPrice(1500); setMinRating(0); setInStockOnly(false) }}
                  className="mt-4 text-sm text-ink underline underline-offset-2"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                {filtered.map(p => (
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
            )}
          </div>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}

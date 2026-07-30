import type { Product } from '../data'

interface ProductCardProps {
  product: Product
  onView: (product: Product) => void
  onAddToCart: (product: Product) => void
  onToggleWishlist: (product: Product) => void
  isWishlisted: boolean
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(s => (
        <svg
          key={s}
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill={s <= Math.round(rating) ? '#C09B52' : 'none'}
          stroke="#C09B52"
          strokeWidth="1.5"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  )
}

export default function ProductCard({
  product,
  onView,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}: ProductCardProps) {
  return (
    <div className="group bg-surface border border-border hover:border-ink/20 transition-all duration-300">
      {/* Image area */}
      <div className="relative overflow-hidden bg-muted aspect-[4/5]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
          style={{ transform: 'scale(1)', transition: 'transform 0.5s ease' }}
          onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.04)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)' }}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span
              className="px-2 py-0.5 bg-ink text-bg text-xs font-medium"
              style={{ letterSpacing: '0.04em', fontSize: '10px' }}
            >
              {product.badge.toUpperCase()}
            </span>
          )}
          {product.type === 'digital' && (
            <span
              className="px-2 py-0.5 bg-digital-pale text-digital text-xs font-medium"
              style={{ letterSpacing: '0.04em', fontSize: '10px' }}
            >
              DIGITAL
            </span>
          )}
          {!product.inStock && (
            <span
              className="px-2 py-0.5 bg-muted text-muted-fg text-xs font-medium"
              style={{ letterSpacing: '0.04em', fontSize: '10px' }}
            >
              SOLD OUT
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={e => { e.stopPropagation(); onToggleWishlist(product) }}
          className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-surface/90 border border-border hover:border-ink transition-all ${
            isWishlisted ? 'text-gold' : 'text-muted-fg hover:text-ink'
          }`}
          title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg
            width="15"
            height="15"
            fill={isWishlisted ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.75"
            viewBox="0 0 24 24"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Quick view overlay */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={() => onView(product)}
            className="w-full py-2.5 bg-ink/90 text-bg text-xs font-medium hover:bg-ink transition-colors"
            style={{ letterSpacing: '0.07em' }}
          >
            QUICK VIEW
          </button>
        </div>
      </div>

      {/* Product info */}
      <div className="p-4">
        <div className="text-xs text-muted-fg mb-1" style={{ letterSpacing: '0.04em' }}>
          {product.category}
        </div>
        <button
          onClick={() => onView(product)}
          className="text-sm font-medium text-ink hover:text-ink-light transition-colors block mb-2 text-left leading-snug"
        >
          {product.name}
        </button>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <Stars rating={product.rating} />
          <span className="text-xs text-muted-fg" style={{ fontFamily: 'DM Mono, monospace' }}>
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Price + Add to Cart */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span
              className="text-sm font-medium text-ink"
              style={{ fontFamily: 'DM Mono, monospace' }}
            >
              ${product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span
                className="text-xs text-muted-fg line-through"
                style={{ fontFamily: 'DM Mono, monospace' }}
              >
                ${product.originalPrice}
              </span>
            )}
          </div>
          <button
            onClick={() => onAddToCart(product)}
            disabled={!product.inStock}
            className={`px-3 py-1.5 text-xs font-medium transition-colors ${
              product.inStock
                ? 'bg-ink text-surface hover:bg-ink-light'
                : 'bg-muted text-muted-fg cursor-not-allowed'
            }`}
            style={{ letterSpacing: '0.04em' }}
          >
            {product.inStock ? 'ADD' : 'OUT'}
          </button>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'

interface NavProps {
  currentPage: string
  onNavigate: (page: string) => void
  cartCount: number
  wishlistCount: number
}

export default function Nav({ currentPage, onNavigate, cartCount, wishlistCount }: NavProps) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')

  const navLinks = [
    { label: 'Shop All', page: 'catalog' },
    { label: 'Physical', page: 'catalog' },
    { label: 'Digital', page: 'catalog' },
    { label: 'Collections', page: 'home' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-border">
      {/* Announcement bar */}
      <div
        className="bg-ink text-bg text-center py-2"
        style={{ fontSize: '11px', letterSpacing: '0.08em', fontFamily: 'Inter, sans-serif' }}
      >
        FREE SHIPPING ON ORDERS OVER $150 &nbsp;·&nbsp; INSTANT DOWNLOAD FOR ALL DIGITAL PRODUCTS &nbsp;·&nbsp; 30-DAY RETURNS
      </div>

      {/* Main nav */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex items-center h-16 gap-8">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex-shrink-0 text-ink hover:opacity-60 transition-opacity"
            style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: '21px', letterSpacing: '0.08em' }}
          >
            LUXE
          </button>

          {/* Nav links */}
          <nav className="hidden lg:flex items-center gap-7 flex-1">
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={() => onNavigate(link.page)}
                className={`text-sm transition-colors ${
                  currentPage === link.page
                    ? 'text-ink font-medium'
                    : 'text-muted-fg hover:text-ink'
                }`}
                style={{ letterSpacing: '0.01em' }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-1 ml-auto">
            {/* Search */}
            <div className="flex items-center">
              {searchOpen ? (
                <div className="flex items-center border border-border overflow-hidden">
                  <input
                    autoFocus
                    type="text"
                    value={searchValue}
                    onChange={e => setSearchValue(e.target.value)}
                    placeholder="Search products..."
                    className="w-44 px-3 py-1.5 text-sm text-ink bg-surface outline-none"
                    onKeyDown={e => e.key === 'Escape' && setSearchOpen(false)}
                    onBlur={() => { if (!searchValue) setSearchOpen(false) }}
                  />
                  <button
                    onClick={() => { setSearchOpen(false); setSearchValue('') }}
                    className="px-2 py-1.5 text-muted-fg hover:text-ink border-l border-border"
                  >
                    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 text-muted-fg hover:text-ink transition-colors"
                  title="Search"
                >
                  <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                  </svg>
                </button>
              )}
            </div>

            {/* Language */}
            <button
              className="hidden sm:flex items-center gap-0.5 px-2 py-2 text-xs text-muted-fg hover:text-ink transition-colors font-medium"
              style={{ letterSpacing: '0.05em' }}
            >
              EN
              <svg width="9" height="9" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {/* Wishlist */}
            <button
              onClick={() => onNavigate('account')}
              className="relative p-2 text-muted-fg hover:text-ink transition-colors"
              title="Wishlist"
            >
              <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {wishlistCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold text-surface rounded-full flex items-center justify-center"
                  style={{ fontSize: '9px', fontFamily: 'DM Mono, monospace' }}
                >
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => onNavigate('cart')}
              className="relative p-2 text-muted-fg hover:text-ink transition-colors"
              title="Cart"
            >
              <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-ink text-surface rounded-full flex items-center justify-center"
                  style={{ fontSize: '9px', fontFamily: 'DM Mono, monospace' }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Account */}
            <button
              onClick={() => onNavigate('account')}
              className="p-2 text-muted-fg hover:text-ink transition-colors"
              title="Account"
            >
              <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>

            {/* Admin link */}
            <button
              onClick={() => onNavigate('admin')}
              className={`hidden lg:flex items-center gap-1.5 ml-2 px-3 py-1.5 border text-xs font-medium transition-colors ${
                currentPage === 'admin'
                  ? 'bg-ink text-surface border-ink'
                  : 'border-border text-muted-fg hover:text-ink hover:border-ink'
              }`}
              style={{ letterSpacing: '0.06em' }}
            >
              ADMIN
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

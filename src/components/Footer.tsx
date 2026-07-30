interface FooterProps {
  onNavigate: (page: string) => void
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-ink text-bg mt-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">
          {/* Brand */}
          <div>
            <div
              className="mb-5 text-bg"
              style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: '24px', letterSpacing: '0.08em' }}
            >
              LUXE
            </div>
            <p className="text-sm text-muted-fg leading-relaxed max-w-[220px]">
              Curated physical goods and premium digital products for the discerning customer. Shipped to 42 countries.
            </p>
            <div className="flex gap-3 mt-6">
              {[
                { label: 'IG', title: 'Instagram' },
                { label: 'TW', title: 'Twitter / X' },
                { label: 'PT', title: 'Pinterest' },
              ].map(s => (
                <button
                  key={s.label}
                  title={s.title}
                  className="w-8 h-8 border border-white/15 flex items-center justify-center text-muted-fg hover:text-bg hover:border-white/40 transition-colors text-xs font-medium"
                  style={{ letterSpacing: '0.03em' }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <div className="text-xs font-semibold mb-5 text-bg/40" style={{ letterSpacing: '0.12em' }}>SHOP</div>
            <ul className="space-y-2.5">
              {['New Arrivals', 'Fragrance', 'Watches & Jewelry', 'Beauty', 'Digital Downloads', 'Gift Cards'].map(l => (
                <li key={l}>
                  <button
                    onClick={() => onNavigate('catalog')}
                    className="text-sm text-muted-fg hover:text-bg transition-colors"
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <div className="text-xs font-semibold mb-5 text-bg/40" style={{ letterSpacing: '0.12em' }}>SUPPORT</div>
            <ul className="space-y-2.5">
              {['Shipping & Returns', 'Digital Download FAQ', 'Track Your Order', 'Contact Us', 'Size Guide', 'Brand Story'].map(l => (
                <li key={l}>
                  <button className="text-sm text-muted-fg hover:text-bg transition-colors">{l}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <div className="text-xs font-semibold mb-5 text-bg/40" style={{ letterSpacing: '0.12em' }}>NEWSLETTER</div>
            <p className="text-sm text-muted-fg mb-5 leading-relaxed">
              Early access to new collections and exclusive member pricing.
            </p>
            <div className="flex border border-white/15">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-3 py-2.5 bg-transparent text-sm text-bg placeholder-white/25 outline-none"
              />
              <button
                className="px-4 bg-gold text-ink text-xs font-semibold hover:opacity-90 transition-opacity flex-shrink-0"
                style={{ letterSpacing: '0.06em' }}
              >
                JOIN
              </button>
            </div>
            <p className="text-xs text-muted-fg/60 mt-3">No spam. Unsubscribe anytime.</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-fg">© 2026 LUXE. All rights reserved.</p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Cookie Preferences'].map(l => (
              <button key={l} className="text-xs text-muted-fg hover:text-bg transition-colors">
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

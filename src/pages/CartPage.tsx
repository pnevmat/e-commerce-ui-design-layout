import { useState } from 'react'
import Footer from '../components/Footer'
import type { CartItem } from '../data'

interface CartPageProps {
  cartItems: CartItem[]
  onNavigate: (page: string) => void
  onUpdateQty: (productId: number, qty: number) => void
  onRemove: (productId: number) => void
}

type PaymentMethod = 'card' | 'paypal' | 'crypto'

export default function CartPage({ cartItems, onNavigate, onUpdateQty, onRemove }: CartPageProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'United States',
    cardNumber: '', cardExpiry: '', cardCvc: '', cardName: '',
  })

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0)
  const shipping = cartItems.some(i => i.product.type === 'physical') ? (subtotal >= 150 ? 0 : 12) : 0
  const tax = Math.round(subtotal * 0.08)
  const total = subtotal + shipping + tax
  const hasDigital = cartItems.some(i => i.product.type === 'digital')
  const hasPhysical = cartItems.some(i => i.product.type === 'physical')

  const updateField = (key: keyof typeof form, value: string) => setForm(f => ({ ...f, [key]: value }))

  if (cartItems.length === 0 && step !== 'confirmed') {
    return (
      <div className="bg-bg min-h-screen">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-20 text-center">
          <div
            className="text-ink text-5xl mb-6"
            style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}
          >
            Your cart is empty
          </div>
          <p className="text-muted-fg mb-8">Explore our collection and find something you love.</p>
          <button
            onClick={() => onNavigate('catalog')}
            className="px-8 py-4 bg-ink text-surface text-sm font-medium hover:bg-ink-light transition-colors"
            style={{ letterSpacing: '0.07em' }}
          >
            SHOP NOW
          </button>
        </div>
        <Footer onNavigate={onNavigate} />
      </div>
    )
  }

  if (step === 'confirmed') {
    return (
      <div className="bg-bg min-h-screen">
        <div className="max-w-[600px] mx-auto px-6 py-20 text-center">
          <div className="w-16 h-16 bg-success/10 border border-success/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg width="24" height="24" fill="none" stroke="#2E7D55" strokeWidth="2" viewBox="0 0 24 24">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1
            className="text-ink mb-3"
            style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: '36px' }}
          >
            Order Confirmed
          </h1>
          <p className="text-muted-fg mb-2">Your order <span className="font-mono text-ink">#LXE-29841</span> has been placed successfully.</p>
          <p className="text-muted-fg text-sm mb-8">
            A confirmation email has been sent to <strong className="text-ink">{form.email || 'your email'}</strong>.
            {hasDigital && ' Your digital downloads are ready in your account.'}
          </p>
          {hasDigital && (
            <div className="mb-8 p-4 bg-digital-pale border border-digital/15 text-left">
              <div className="flex items-center gap-2 text-digital text-sm font-semibold mb-1">
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Digital Downloads Ready
              </div>
              <p className="text-digital text-xs">Access your files immediately from your account dashboard.</p>
            </div>
          )}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => onNavigate('account')}
              className="px-6 py-3 bg-ink text-surface text-sm font-medium hover:bg-ink-light transition-colors"
              style={{ letterSpacing: '0.07em' }}
            >
              VIEW ORDER
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="px-6 py-3 border border-border text-ink text-sm font-medium hover:border-ink transition-colors"
              style={{ letterSpacing: '0.07em' }}
            >
              CONTINUE SHOPPING
            </button>
          </div>
        </div>
        <Footer onNavigate={onNavigate} />
      </div>
    )
  }

  return (
    <div className="bg-bg min-h-screen">
      {/* Header */}
      <div className="border-b border-border bg-surface">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-6">
          {/* Steps */}
          <div className="flex items-center gap-3 mb-4">
            {[
              { id: 'cart', label: '1. Cart' },
              { id: 'checkout', label: '2. Checkout' },
            ].map((s, i) => (
              <div key={s.id} className="flex items-center gap-3">
                {i > 0 && <div className="w-8 h-px bg-border" />}
                <span
                  className={`text-sm font-medium ${
                    step === s.id ? 'text-ink' : 'text-muted-fg'
                  }`}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
          <h1
            className="text-ink"
            style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: '32px' }}
          >
            {step === 'cart' ? 'Your Cart' : 'Checkout'}
          </h1>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">

          {/* Left: Cart or Checkout form */}
          <div>
            {step === 'cart' ? (
              /* ── CART ITEMS ─────────────────────────────────────── */
              <div>
                <div className="hidden sm:grid grid-cols-[1fr_100px_100px_40px] gap-4 pb-3 border-b border-border text-xs text-muted-fg font-medium" style={{ letterSpacing: '0.08em' }}>
                  <span>PRODUCT</span>
                  <span className="text-center">QTY</span>
                  <span className="text-right">TOTAL</span>
                  <span />
                </div>

                <div className="divide-y divide-border">
                  {cartItems.map(item => (
                    <div key={item.product.id} className="grid grid-cols-1 sm:grid-cols-[1fr_100px_100px_40px] gap-4 py-5 items-center">
                      {/* Product */}
                      <div className="flex gap-4">
                        <div className="w-18 h-20 bg-muted flex-shrink-0 overflow-hidden border border-border" style={{ width: '72px' }}>
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs text-muted-fg mb-0.5" style={{ letterSpacing: '0.04em' }}>
                            {item.product.category}
                          </div>
                          <div className="text-sm font-medium text-ink leading-snug">{item.product.name}</div>
                          <div className="text-xs text-muted-fg mt-1" style={{ fontFamily: 'DM Mono, monospace' }}>
                            ${item.product.price}
                            {item.product.type === 'digital' && (
                              <span className="ml-2 text-digital">· Digital</span>
                            )}
                          </div>
                          {item.product.type === 'digital' && (
                            <span className="inline-flex items-center gap-1 mt-1 text-digital text-xs">
                              <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" />
                              </svg>
                              Instant download
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Qty */}
                      <div className="flex items-center border border-border w-fit sm:mx-auto">
                        <button
                          onClick={() => item.qty > 1 ? onUpdateQty(item.product.id, item.qty - 1) : onRemove(item.product.id)}
                          className="w-8 h-8 flex items-center justify-center text-muted-fg hover:text-ink hover:bg-muted transition-colors"
                        >
                          −
                        </button>
                        <span className="w-9 text-center text-sm text-ink border-l border-r border-border py-1.5" style={{ fontFamily: 'DM Mono, monospace' }}>
                          {item.qty}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.product.id, item.qty + 1)}
                          className="w-8 h-8 flex items-center justify-center text-muted-fg hover:text-ink hover:bg-muted transition-colors"
                        >
                          +
                        </button>
                      </div>

                      {/* Total */}
                      <div className="text-sm font-medium text-ink sm:text-right" style={{ fontFamily: 'DM Mono, monospace' }}>
                        ${(item.product.price * item.qty).toLocaleString()}
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => onRemove(item.product.id)}
                        className="text-muted-fg hover:text-error transition-colors sm:justify-self-end"
                        title="Remove item"
                      >
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end mt-6">
                  <button
                    onClick={() => setStep('checkout')}
                    className="px-10 py-4 bg-ink text-surface text-sm font-semibold hover:bg-ink-light transition-colors"
                    style={{ letterSpacing: '0.08em' }}
                  >
                    PROCEED TO CHECKOUT →
                  </button>
                </div>
              </div>
            ) : (
              /* ── CHECKOUT FORM ──────────────────────────────────── */
              <div className="space-y-8">
                {/* Contact */}
                <div>
                  <h2 className="text-base font-semibold text-ink mb-4" style={{ letterSpacing: '0.02em' }}>
                    Contact Information
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { key: 'firstName', label: 'First Name' },
                      { key: 'lastName', label: 'Last Name' },
                    ].map(f => (
                      <div key={f.key}>
                        <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                          {f.label.toUpperCase()}
                        </label>
                        <input
                          type="text"
                          value={form[f.key as keyof typeof form]}
                          onChange={e => updateField(f.key as keyof typeof form, e.target.value)}
                          className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors"
                        />
                      </div>
                    ))}
                    {[
                      { key: 'email', label: 'Email Address', type: 'email' },
                      { key: 'phone', label: 'Phone Number', type: 'tel' },
                    ].map(f => (
                      <div key={f.key}>
                        <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                          {f.label.toUpperCase()}
                        </label>
                        <input
                          type={f.type}
                          value={form[f.key as keyof typeof form]}
                          onChange={e => updateField(f.key as keyof typeof form, e.target.value)}
                          className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shipping address (only for physical items) */}
                {hasPhysical && (
                  <div>
                    <h2 className="text-base font-semibold text-ink mb-4" style={{ letterSpacing: '0.02em' }}>
                      Shipping Address
                    </h2>
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                          STREET ADDRESS
                        </label>
                        <input
                          type="text"
                          value={form.address}
                          onChange={e => updateField('address', e.target.value)}
                          className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors"
                        />
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {[
                          { key: 'city', label: 'City' },
                          { key: 'state', label: 'State / Province' },
                          { key: 'zip', label: 'ZIP / Postal Code' },
                        ].map(f => (
                          <div key={f.key}>
                            <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                              {f.label.toUpperCase()}
                            </label>
                            <input
                              type="text"
                              value={form[f.key as keyof typeof form]}
                              onChange={e => updateField(f.key as keyof typeof form, e.target.value)}
                              className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Digital download notice */}
                {hasDigital && (
                  <div className="p-4 bg-digital-pale border border-digital/20">
                    <div className="flex items-start gap-3">
                      <svg width="16" height="16" fill="none" stroke="#2A5CB8" strokeWidth="1.75" viewBox="0 0 24 24" className="flex-shrink-0 mt-0.5">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      <div>
                        <div className="text-digital text-sm font-semibold mb-1">Instant Digital Download on Confirmation</div>
                        <p className="text-digital text-xs leading-relaxed">
                          Your digital products will be available for immediate download as soon as payment is confirmed. Download links will be emailed and accessible from your Account Dashboard.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Payment */}
                <div>
                  <h2 className="text-base font-semibold text-ink mb-4" style={{ letterSpacing: '0.02em' }}>
                    Payment Method
                  </h2>
                  {/* Method tabs */}
                  <div className="flex border border-border mb-5">
                    {[
                      { id: 'card' as PaymentMethod, label: 'Credit Card', icon: '💳' },
                      { id: 'paypal' as PaymentMethod, label: 'PayPal', icon: '🅿' },
                      { id: 'crypto' as PaymentMethod, label: 'Crypto', icon: '₿' },
                    ].map(m => (
                      <button
                        key={m.id}
                        onClick={() => setPaymentMethod(m.id)}
                        className={`flex-1 py-3 text-xs font-medium flex items-center justify-center gap-2 transition-colors border-r last:border-0 border-border ${
                          paymentMethod === m.id
                            ? 'bg-ink text-surface'
                            : 'text-muted-fg hover:text-ink hover:bg-muted'
                        }`}
                        style={{ letterSpacing: '0.05em' }}
                      >
                        <span>{m.icon}</span>
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                          CARDHOLDER NAME
                        </label>
                        <input
                          type="text"
                          value={form.cardName}
                          onChange={e => updateField('cardName', e.target.value)}
                          placeholder="As it appears on the card"
                          className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors placeholder-muted-fg"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                          CARD NUMBER
                        </label>
                        <input
                          type="text"
                          value={form.cardNumber}
                          onChange={e => updateField('cardNumber', e.target.value)}
                          placeholder="1234 5678 9012 3456"
                          className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors placeholder-muted-fg font-mono"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                            EXPIRY DATE
                          </label>
                          <input
                            type="text"
                            value={form.cardExpiry}
                            onChange={e => updateField('cardExpiry', e.target.value)}
                            placeholder="MM / YY"
                            className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors placeholder-muted-fg font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                            CVC
                          </label>
                          <input
                            type="text"
                            value={form.cardCvc}
                            onChange={e => updateField('cardCvc', e.target.value)}
                            placeholder="123"
                            className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors placeholder-muted-fg font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'paypal' && (
                    <div className="p-5 bg-muted border border-border text-center">
                      <div className="text-2xl mb-2">🅿</div>
                      <p className="text-sm text-muted-fg">You will be redirected to PayPal to complete your purchase securely.</p>
                    </div>
                  )}

                  {paymentMethod === 'crypto' && (
                    <div className="p-5 bg-muted border border-border">
                      <p className="text-sm text-muted-fg mb-3">Accepted cryptocurrencies:</p>
                      <div className="flex gap-2 flex-wrap">
                        {['Bitcoin (BTC)', 'Ethereum (ETH)', 'USDC', 'USDT'].map(c => (
                          <span key={c} className="px-3 py-1.5 border border-border bg-surface text-xs text-ink font-medium">
                            {c}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-muted-fg mt-3">Payment instructions will be provided after placing your order.</p>
                    </div>
                  )}
                </div>

                {/* Place order */}
                <button
                  onClick={() => setStep('confirmed')}
                  className="w-full py-4 bg-ink text-surface text-sm font-semibold hover:bg-ink-light transition-colors"
                  style={{ letterSpacing: '0.1em' }}
                >
                  PLACE ORDER — ${total.toLocaleString()}
                </button>

                <p className="text-xs text-muted-fg text-center">
                  By placing your order you agree to our{' '}
                  <button className="underline underline-offset-2 hover:text-ink transition-colors">Terms of Service</button>{' '}
                  and{' '}
                  <button className="underline underline-offset-2 hover:text-ink transition-colors">Privacy Policy</button>.
                </p>
              </div>
            )}
          </div>

          {/* Right: Order summary */}
          <div>
            <div className="border border-border bg-surface sticky top-20">
              <div className="px-5 py-4 border-b border-border">
                <h3 className="text-sm font-semibold text-ink" style={{ letterSpacing: '0.06em' }}>
                  ORDER SUMMARY
                </h3>
              </div>
              <div className="p-5">
                {/* Items */}
                <div className="space-y-3 mb-5">
                  {cartItems.map(item => (
                    <div key={item.product.id} className="flex items-center gap-3">
                      <div className="w-10 h-12 bg-muted flex-shrink-0 overflow-hidden border border-border">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-ink leading-snug truncate">{item.product.name}</div>
                        <div className="text-xs text-muted-fg" style={{ fontFamily: 'DM Mono, monospace' }}>
                          × {item.qty}
                        </div>
                      </div>
                      <div className="text-xs text-ink font-medium flex-shrink-0" style={{ fontFamily: 'DM Mono, monospace' }}>
                        ${(item.product.price * item.qty).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Promo code */}
                <div className="flex border border-border mb-5">
                  <input
                    type="text"
                    placeholder="Promo code"
                    className="flex-1 px-3 py-2.5 text-xs text-ink bg-transparent outline-none placeholder-muted-fg"
                  />
                  <button className="px-3 border-l border-border text-xs text-muted-fg hover:text-ink transition-colors font-medium" style={{ letterSpacing: '0.05em' }}>
                    APPLY
                  </button>
                </div>

                {/* Totals */}
                <div className="space-y-2.5 border-t border-border pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-fg">Subtotal</span>
                    <span className="text-ink font-medium" style={{ fontFamily: 'DM Mono, monospace' }}>
                      ${subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-fg">Shipping</span>
                    <span className="text-ink font-medium" style={{ fontFamily: 'DM Mono, monospace' }}>
                      {shipping === 0 ? 'FREE' : `$${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-fg">Tax (8%)</span>
                    <span className="text-ink font-medium" style={{ fontFamily: 'DM Mono, monospace' }}>
                      ${tax}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold pt-3 border-t border-border">
                    <span className="text-ink">Total</span>
                    <span className="text-ink" style={{ fontFamily: 'DM Mono, monospace' }}>
                      ${total.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Shipping note */}
                {hasPhysical && subtotal < 150 && shipping > 0 && (
                  <div className="mt-4 p-3 bg-gold-pale border border-gold/20 text-xs text-ink">
                    Add <span className="font-semibold" style={{ fontFamily: 'DM Mono, monospace' }}>${150 - subtotal}</span> more for free shipping.
                  </div>
                )}

                {step === 'cart' && (
                  <button
                    onClick={() => setStep('checkout')}
                    className="w-full mt-5 py-3.5 bg-ink text-surface text-sm font-semibold hover:bg-ink-light transition-colors"
                    style={{ letterSpacing: '0.08em' }}
                  >
                    CHECKOUT
                  </button>
                )}

                {/* Security */}
                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-fg">
                  <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Secured by 256-bit SSL encryption
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}

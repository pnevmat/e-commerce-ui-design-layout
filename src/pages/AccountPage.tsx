import { useState, type ReactNode } from 'react'
import Footer from '../components/Footer'

interface AccountPageProps {
  onNavigate: (page: string) => void
}

type Section = 'profile' | 'orders' | 'downloads' | 'tracking'

const ORDERS = [
  {
    id: 'LXE-29841', date: 'Jul 28, 2026', status: 'Delivered', total: 373, items: 2,
    products: ['Noir Essence EDP', 'Minimal UI Kit'],
  },
  {
    id: 'LXE-29612', date: 'Jul 14, 2026', status: 'Shipped', total: 198, items: 1,
    products: ['Botanical Skincare Ritual Set'],
  },
  {
    id: 'LXE-29380', date: 'Jun 30, 2026', status: 'Processing', total: 149, items: 1,
    products: ['Brand Identity Masterclass'],
  },
  {
    id: 'LXE-28940', date: 'Jun 12, 2026', status: 'Delivered', total: 1240, items: 1,
    products: ['Argent Mesh Watch'],
  },
]

const DOWNLOADS = [
  {
    id: 1, name: 'Minimal UI Kit — Figma Edition', size: '248 MB', category: 'Design Templates',
    purchased: 'Jul 28, 2026', version: 'v2.4.1', downloads: 3,
  },
  {
    id: 2, name: 'Brand Identity Masterclass', size: '9.4 GB', category: 'Courses',
    purchased: 'Jun 30, 2026', version: 'v1.2.0', downloads: 1,
  },
  {
    id: 3, name: 'Typography Reference Manual', size: '82 MB', category: 'Design Templates',
    purchased: 'May 19, 2026', version: 'v1.0.3', downloads: 5,
  },
]

const TRACKING_STEPS = [
  { id: 1, label: 'Order Placed', detail: 'Jul 14, 2026 at 11:42 AM', done: true },
  { id: 2, label: 'Payment Confirmed', detail: 'Jul 14, 2026 at 11:43 AM', done: true },
  { id: 3, label: 'Packaged & Dispatched', detail: 'Jul 15, 2026 at 3:20 PM — DHL Express', done: true },
  { id: 4, label: 'In Transit', detail: 'Jul 16, 2026 — Frankfurt Hub', done: true },
  { id: 5, label: 'Out for Delivery', detail: 'Jul 17, 2026 — Estimated by 6:00 PM', done: false, active: true },
  { id: 6, label: 'Delivered', detail: 'Expected Jul 17, 2026', done: false },
]

const STATUS_COLORS: Record<string, string> = {
  Delivered: 'text-success bg-success/8 border-success/15',
  Shipped: 'text-digital bg-digital-pale border-digital/15',
  Processing: 'text-gold bg-gold-pale border-gold/20',
}

export default function AccountPage({ onNavigate }: AccountPageProps) {
  const [section, setSection] = useState<Section>('orders')

  const navItems: { id: Section; label: string; icon: ReactNode }[] = [
    {
      id: 'profile', label: 'Profile',
      icon: <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
    },
    {
      id: 'orders', label: 'Order History',
      icon: <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>,
    },
    {
      id: 'downloads', label: 'Digital Downloads',
      icon: <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>,
    },
    {
      id: 'tracking', label: 'Order Tracking',
      icon: <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>,
    },
  ]

  return (
    <div className="bg-bg min-h-screen">
      {/* Header */}
      <div className="border-b border-border bg-surface">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-8">
          <h1 className="text-ink" style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: '36px' }}>
            My Account
          </h1>
          <p className="text-muted-fg text-sm mt-1">Welcome back, Isabelle</p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">

          {/* Sidebar */}
          <aside>
            {/* Avatar */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
              <div
                className="w-12 h-12 bg-ink text-surface flex items-center justify-center text-sm font-semibold flex-shrink-0"
                style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: '16px' }}
              >
                IM
              </div>
              <div>
                <div className="text-sm font-medium text-ink">Isabelle M.</div>
                <div className="text-xs text-muted-fg">isabelle@luxe.com</div>
              </div>
            </div>

            {/* Nav */}
            <nav className="space-y-0.5">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setSection(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors text-left ${
                    section === item.id
                      ? 'bg-ink text-surface'
                      : 'text-muted-fg hover:text-ink hover:bg-muted'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-6 pt-6 border-t border-border">
              <button
                onClick={() => onNavigate('home')}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-muted-fg hover:text-error transition-colors text-left"
              >
                <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Sign Out
              </button>
            </div>
          </aside>

          {/* Main content */}
          <main className="min-w-0">

            {/* PROFILE */}
            {section === 'profile' && (
              <div>
                <h2 className="text-xl font-semibold text-ink mb-6">Profile Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-lg">
                  {[
                    { label: 'First Name', value: 'Isabelle' },
                    { label: 'Last Name', value: 'Marchetti' },
                    { label: 'Email Address', value: 'isabelle@luxe.com' },
                    { label: 'Phone', value: '+1 (212) 555-0184' },
                  ].map(f => (
                    <div key={f.label}>
                      <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                        {f.label.toUpperCase()}
                      </label>
                      <input
                        type="text"
                        defaultValue={f.value}
                        className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-4 max-w-lg">
                  <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                    DEFAULT SHIPPING ADDRESS
                  </label>
                  <input
                    type="text"
                    defaultValue="280 Park Avenue, New York, NY 10017"
                    className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors"
                  />
                </div>
                <button
                  className="mt-6 px-8 py-3 bg-ink text-surface text-sm font-medium hover:bg-ink-light transition-colors"
                  style={{ letterSpacing: '0.07em' }}
                >
                  SAVE CHANGES
                </button>
              </div>
            )}

            {/* ORDERS */}
            {section === 'orders' && (
              <div>
                <h2 className="text-xl font-semibold text-ink mb-6">Order History</h2>
                <div className="space-y-3">
                  {ORDERS.map(order => (
                    <div key={order.id} className="border border-border bg-surface hover:border-ink/20 transition-colors">
                      <div className="grid grid-cols-[1fr_auto] gap-4 p-5">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <span
                              className="text-sm font-semibold text-ink"
                              style={{ fontFamily: 'DM Mono, monospace' }}
                            >
                              #{order.id}
                            </span>
                            <span
                              className={`text-xs px-2 py-0.5 font-medium border ${STATUS_COLORS[order.status]}`}
                              style={{ letterSpacing: '0.05em' }}
                            >
                              {order.status.toUpperCase()}
                            </span>
                          </div>
                          <div className="text-xs text-muted-fg mb-2">{order.date} · {order.items} item{order.items > 1 ? 's' : ''}</div>
                          <div className="text-xs text-muted-fg">{order.products.join(', ')}</div>
                        </div>
                        <div className="flex flex-col items-end justify-between">
                          <div
                            className="text-base font-semibold text-ink"
                            style={{ fontFamily: 'DM Mono, monospace' }}
                          >
                            ${order.total.toLocaleString()}
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => setSection('tracking')}
                              className="text-xs text-muted-fg hover:text-ink transition-colors underline underline-offset-2"
                            >
                              Track
                            </button>
                            <button className="text-xs text-muted-fg hover:text-ink transition-colors underline underline-offset-2">
                              Invoice
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* DOWNLOADS */}
            {section === 'downloads' && (
              <div>
                <h2 className="text-xl font-semibold text-ink mb-6">Digital Downloads Library</h2>
                <div className="space-y-3">
                  {DOWNLOADS.map(dl => (
                    <div key={dl.id} className="border border-border bg-surface p-5 hover:border-ink/20 transition-colors">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 bg-digital-pale border border-digital/15 flex items-center justify-center flex-shrink-0">
                            <svg width="16" height="16" fill="none" stroke="#2A5CB8" strokeWidth="1.75" viewBox="0 0 24 24">
                              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                          </div>
                          <div>
                            <div className="text-sm font-medium text-ink mb-0.5">{dl.name}</div>
                            <div className="text-xs text-muted-fg mb-1">{dl.category}</div>
                            <div className="flex items-center gap-3 text-xs text-muted-fg" style={{ fontFamily: 'DM Mono, monospace' }}>
                              <span>{dl.size}</span>
                              <span>·</span>
                              <span>{dl.version}</span>
                              <span>·</span>
                              <span>Purchased {dl.purchased}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <button
                            className="flex items-center gap-1.5 px-4 py-2 bg-ink text-surface text-xs font-medium hover:bg-ink-light transition-colors"
                            style={{ letterSpacing: '0.06em' }}
                          >
                            <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            DOWNLOAD NOW
                          </button>
                          <span className="text-xs text-muted-fg">{dl.downloads} download{dl.downloads > 1 ? 's' : ''}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TRACKING */}
            {section === 'tracking' && (
              <div>
                <h2 className="text-xl font-semibold text-ink mb-2">Order Tracking</h2>
                <p className="text-muted-fg text-sm mb-6">Order <span style={{ fontFamily: 'DM Mono, monospace' }} className="text-ink">#LXE-29612</span></p>

                {/* Shipping info */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  {[
                    { label: 'Carrier', value: 'DHL Express' },
                    { label: 'Tracking Number', value: '1234 5678 9012' },
                    { label: 'Estimated Delivery', value: 'Jul 17, 2026' },
                  ].map(info => (
                    <div key={info.label} className="border border-border bg-surface p-4">
                      <div className="text-xs text-muted-fg mb-1" style={{ letterSpacing: '0.06em' }}>{info.label.toUpperCase()}</div>
                      <div className="text-sm font-medium text-ink" style={info.label === 'Tracking Number' ? { fontFamily: 'DM Mono, monospace' } : {}}>
                        {info.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Progress bar */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-fg">Order Placed</span>
                    <span className="text-xs text-muted-fg">Delivered</span>
                  </div>
                  <div className="h-1.5 bg-border">
                    <div className="h-full bg-ink" style={{ width: '70%', transition: 'width 0.5s ease' }} />
                  </div>
                </div>

                {/* Timeline */}
                <div className="relative">
                  {TRACKING_STEPS.map((step, i) => (
                    <div key={step.id} className="flex gap-5 pb-6 last:pb-0">
                      {/* Line + dot */}
                      <div className="flex flex-col items-center flex-shrink-0">
                        <div
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 flex-shrink-0 ${
                            step.done
                              ? 'bg-ink border-ink'
                              : step.active
                              ? 'bg-surface border-ink'
                              : 'bg-surface border-border'
                          }`}
                        >
                          {step.done ? (
                            <svg width="12" height="12" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          ) : step.active ? (
                            <div className="w-2.5 h-2.5 bg-ink rounded-full animate-pulse" />
                          ) : null}
                        </div>
                        {i < TRACKING_STEPS.length - 1 && (
                          <div className={`w-px flex-1 mt-1 ${step.done ? 'bg-ink' : 'bg-border'}`} />
                        )}
                      </div>
                      {/* Content */}
                      <div className="pb-1">
                        <div
                          className={`text-sm font-medium ${
                            step.done || step.active ? 'text-ink' : 'text-muted-fg'
                          }`}
                        >
                          {step.label}
                          {step.active && (
                            <span className="ml-2 text-xs font-normal text-gold px-2 py-0.5 bg-gold-pale border border-gold/20">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-muted-fg mt-0.5">{step.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </main>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}

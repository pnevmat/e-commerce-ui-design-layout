import { useState } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend,
} from 'recharts'

interface AdminPageProps {
  onNavigate: (page: string) => void
}

type AdminSection = 'dashboard' | 'products' | 'orders' | 'customers'
type ProductFormType = 'physical' | 'digital'

const revenueData = [
  { month: 'Jan', revenue: 42800, orders: 312 },
  { month: 'Feb', revenue: 38900, orders: 285 },
  { month: 'Mar', revenue: 56400, orders: 421 },
  { month: 'Apr', revenue: 61200, orders: 463 },
  { month: 'May', revenue: 54800, orders: 398 },
  { month: 'Jun', revenue: 72300, orders: 541 },
  { month: 'Jul', revenue: 89600, orders: 672 },
]

const categoryData = [
  { category: 'Fragrance', revenue: 38400, units: 134 },
  { category: 'Watches', revenue: 89200, units: 72 },
  { category: 'Beauty', revenue: 24600, units: 281 },
  { category: 'Digital', revenue: 41800, units: 528 },
  { category: 'Jewelry', revenue: 56900, units: 167 },
  { category: 'Home', revenue: 18200, units: 268 },
]

const RECENT_ORDERS = [
  { id: 'LXE-29841', customer: 'Isabelle M.', product: 'Noir Essence EDP + UI Kit', total: 364, status: 'Delivered', date: 'Jul 28' },
  { id: 'LXE-29840', customer: 'Sebastian K.', product: 'Argent Mesh Watch', total: 1240, status: 'Shipped', date: 'Jul 28' },
  { id: 'LXE-29839', customer: 'Naomi R.', product: 'Brand Identity Masterclass', total: 149, status: 'Processing', date: 'Jul 27' },
  { id: 'LXE-29838', customer: 'Marcus L.', product: 'Gold Leaf Earrings', total: 340, status: 'Delivered', date: 'Jul 27' },
  { id: 'LXE-29837', customer: 'Chiara F.', product: 'Botanical Skincare Set', total: 198, status: 'Shipped', date: 'Jul 26' },
]

const STATUS_STYLES: Record<string, string> = {
  Delivered: 'text-success bg-success/8 border-success/20',
  Shipped: 'text-digital bg-digital-pale border-digital/20',
  Processing: 'text-gold bg-gold-pale border-gold/20',
}

const STATS = [
  {
    label: 'Total Revenue', value: '$415,200', delta: '+24.8%', up: true,
    icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>,
  },
  {
    label: 'Orders This Month', value: '672', delta: '+18.3%', up: true,
    icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>,
  },
  {
    label: 'Active Customers', value: '8,429', delta: '+9.1%', up: true,
    icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
  },
  {
    label: 'Total Products', value: '2,418', delta: '+12 this week', up: true,
    icon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></svg>,
  },
]

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface border border-border px-4 py-3 shadow-lg">
        <p className="text-xs text-muted-fg mb-1" style={{ letterSpacing: '0.06em' }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-sm font-medium text-ink" style={{ fontFamily: 'DM Mono, monospace' }}>
            {p.name === 'revenue' ? `$${p.value.toLocaleString()}` : p.value.toLocaleString()} {p.name === 'orders' ? 'orders' : ''}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function AdminPage({ onNavigate }: AdminPageProps) {
  const [activeSection, setActiveSection] = useState<AdminSection>('dashboard')
  const [productType, setProductType] = useState<ProductFormType>('physical')
  const [productForm, setProductForm] = useState({
    name: '', category: '', price: '', stock: '', sku: '',
    description: '', weight: '', fileFormat: '', fileSize: '',
  })

  const updateProduct = (key: keyof typeof productForm, value: string) =>
    setProductForm(f => ({ ...f, [key]: value }))

  const sideNavItems: { id: AdminSection; label: string }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'products', label: 'Products' },
    { id: 'orders', label: 'Orders' },
    { id: 'customers', label: 'Customers' },
  ]

  return (
    <div className="bg-bg min-h-screen">
      {/* Top admin bar */}
      <div className="bg-ink border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex items-center h-12 gap-4">
            <span
              className="text-bg text-sm font-medium"
              style={{ fontFamily: 'DM Serif Display, Georgia, serif', letterSpacing: '0.08em' }}
            >
              LUXE Admin
            </span>
            <span className="text-white/20 text-xs">|</span>
            <span className="text-white/40 text-xs">Store Management Console</span>
            <div className="ml-auto flex items-center gap-3">
              <button
                onClick={() => onNavigate('home')}
                className="flex items-center gap-1.5 text-xs text-white/50 hover:text-bg transition-colors"
              >
                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                </svg>
                View Store
              </button>
              <div className="w-px h-4 bg-white/15" />
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white/10 flex items-center justify-center text-bg text-xs font-medium">
                  A
                </div>
                <span className="text-xs text-white/60">Admin</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-8">

          {/* Sidebar */}
          <aside>
            <nav className="space-y-0.5">
              {sideNavItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full text-left px-3 py-2.5 text-sm transition-colors ${
                    activeSection === item.id
                      ? 'bg-ink text-surface font-medium'
                      : 'text-muted-fg hover:text-ink hover:bg-muted'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Main */}
          <main className="min-w-0">

            {/* ── DASHBOARD ──────────────────────────────────────── */}
            {activeSection === 'dashboard' && (
              <div>
                <div className="flex items-end justify-between mb-6">
                  <div>
                    <h1 className="text-xl font-semibold text-ink">Dashboard</h1>
                    <p className="text-sm text-muted-fg mt-0.5">July 2026 — Store Performance</p>
                  </div>
                  <select className="text-xs border border-border px-3 py-2 text-ink bg-surface outline-none hover:border-ink transition-colors">
                    <option>Last 7 months</option>
                    <option>Last 30 days</option>
                    <option>This year</option>
                  </select>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {STATS.map(s => (
                    <div key={s.label} className="bg-surface border border-border p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div className="text-muted-fg">{s.icon}</div>
                        <span
                          className={`text-xs font-medium ${s.up ? 'text-success' : 'text-error'}`}
                          style={{ fontFamily: 'DM Mono, monospace' }}
                        >
                          {s.delta}
                        </span>
                      </div>
                      <div
                        className="text-2xl font-semibold text-ink mb-0.5"
                        style={{ fontFamily: 'DM Mono, monospace' }}
                      >
                        {s.value}
                      </div>
                      <div className="text-xs text-muted-fg">{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6 mb-8">
                  {/* Revenue area chart */}
                  <div className="bg-surface border border-border p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-sm font-semibold text-ink">Monthly Revenue</h3>
                      <div className="flex items-center gap-4 text-xs text-muted-fg">
                        <div className="flex items-center gap-1.5">
                          <div className="w-3 h-px bg-gold" style={{ height: '2px' }} />
                          Revenue
                        </div>
                      </div>
                    </div>
                    <ResponsiveContainer width="100%" height={220}>
                      <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#C09B52" stopOpacity={0.15} />
                            <stop offset="95%" stopColor="#C09B52" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E3DDD6" vertical={false} />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8B8480', fontFamily: 'DM Mono, monospace' }} axisLine={false} tickLine={false} />
                        <YAxis
                          tick={{ fontSize: 11, fill: '#8B8480', fontFamily: 'DM Mono, monospace' }}
                          axisLine={false}
                          tickLine={false}
                          tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Area
                          type="monotone"
                          dataKey="revenue"
                          stroke="#C09B52"
                          strokeWidth={2}
                          fill="url(#goldGrad)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Category bar chart */}
                  <div className="bg-surface border border-border p-6">
                    <h3 className="text-sm font-semibold text-ink mb-6">Revenue by Category</h3>
                    <ResponsiveContainer width="100%" height={220}>
                      <BarChart data={categoryData} layout="vertical" margin={{ top: 0, right: 4, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E3DDD6" horizontal={false} />
                        <XAxis
                          type="number"
                          tick={{ fontSize: 10, fill: '#8B8480', fontFamily: 'DM Mono, monospace' }}
                          axisLine={false}
                          tickLine={false}
                          tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
                        />
                        <YAxis
                          dataKey="category"
                          type="category"
                          tick={{ fontSize: 11, fill: '#8B8480' }}
                          axisLine={false}
                          tickLine={false}
                          width={60}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="revenue" fill="#111110" radius={[0, 2, 2, 0]} barSize={14} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Recent orders table */}
                <div className="bg-surface border border-border">
                  <div className="px-6 py-4 border-b border-border flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-ink">Recent Orders</h3>
                    <button
                      onClick={() => setActiveSection('orders')}
                      className="text-xs text-muted-fg hover:text-ink transition-colors"
                    >
                      View all →
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          {['Order ID', 'Customer', 'Product', 'Total', 'Status', 'Date'].map(h => (
                            <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-muted-fg" style={{ letterSpacing: '0.07em' }}>
                              {h.toUpperCase()}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {RECENT_ORDERS.map(order => (
                          <tr key={order.id} className="hover:bg-muted/40 transition-colors">
                            <td className="px-5 py-3.5 text-xs text-ink font-medium" style={{ fontFamily: 'DM Mono, monospace' }}>
                              #{order.id}
                            </td>
                            <td className="px-5 py-3.5 text-sm text-ink">{order.customer}</td>
                            <td className="px-5 py-3.5 text-sm text-muted-fg max-w-[180px] truncate">{order.product}</td>
                            <td className="px-5 py-3.5 text-sm text-ink font-medium" style={{ fontFamily: 'DM Mono, monospace' }}>
                              ${order.total.toLocaleString()}
                            </td>
                            <td className="px-5 py-3.5">
                              <span className={`text-xs px-2 py-0.5 font-medium border ${STATUS_STYLES[order.status]}`} style={{ letterSpacing: '0.04em' }}>
                                {order.status.toUpperCase()}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 text-xs text-muted-fg">{order.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ── PRODUCTS (Add/Edit Form) ────────────────────────── */}
            {activeSection === 'products' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h1 className="text-xl font-semibold text-ink">Add / Edit Product</h1>
                  <button
                    className="flex items-center gap-2 px-4 py-2 bg-ink text-surface text-xs font-medium hover:bg-ink-light transition-colors"
                    style={{ letterSpacing: '0.06em' }}
                  >
                    + ADD NEW
                  </button>
                </div>

                <div className="bg-surface border border-border">
                  {/* Product type toggle */}
                  <div className="px-6 pt-6 pb-5 border-b border-border">
                    <div className="text-xs font-semibold text-ink mb-3" style={{ letterSpacing: '0.08em' }}>
                      PRODUCT TYPE
                    </div>
                    <div className="flex gap-0 border border-border w-fit">
                      <button
                        onClick={() => setProductType('physical')}
                        className={`px-6 py-2.5 text-sm font-medium flex items-center gap-2 transition-colors ${
                          productType === 'physical' ? 'bg-ink text-surface' : 'text-muted-fg hover:text-ink hover:bg-muted'
                        }`}
                        style={{ letterSpacing: '0.04em' }}
                      >
                        <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <rect x="1" y="3" width="15" height="13" rx="1" /><path d="M16 8h4l3 5v3h-7V8z" />
                          <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
                        </svg>
                        Physical Item
                      </button>
                      <button
                        onClick={() => setProductType('digital')}
                        className={`px-6 py-2.5 text-sm font-medium flex items-center gap-2 transition-colors border-l border-border ${
                          productType === 'digital' ? 'bg-ink text-surface' : 'text-muted-fg hover:text-ink hover:bg-muted'
                        }`}
                        style={{ letterSpacing: '0.04em' }}
                      >
                        <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        Digital Item
                      </button>
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* Basic info */}
                    <div>
                      <div className="text-xs font-semibold text-ink mb-4" style={{ letterSpacing: '0.08em' }}>
                        BASIC INFORMATION
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                            PRODUCT NAME
                          </label>
                          <input
                            type="text"
                            value={productForm.name}
                            onChange={e => updateProduct('name', e.target.value)}
                            placeholder="e.g. Noir Essence Eau de Parfum"
                            className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors placeholder-muted-fg"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                            CATEGORY
                          </label>
                          <select
                            value={productForm.category}
                            onChange={e => updateProduct('category', e.target.value)}
                            className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors cursor-pointer"
                          >
                            <option value="">Select category</option>
                            {['Fragrance', 'Watches', 'Jewelry', 'Beauty', 'Home', 'Apparel', 'Design Templates', 'Courses', 'Music'].map(c => (
                              <option key={c}>{c}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                            SKU
                          </label>
                          <input
                            type="text"
                            value={productForm.sku}
                            onChange={e => updateProduct('sku', e.target.value)}
                            placeholder="e.g. FRG-001-50ML"
                            className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors placeholder-muted-fg"
                            style={{ fontFamily: 'DM Mono, monospace' }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                        PRODUCT DESCRIPTION
                      </label>
                      <textarea
                        value={productForm.description}
                        onChange={e => updateProduct('description', e.target.value)}
                        rows={3}
                        placeholder="Describe the product, materials, dimensions, and key features..."
                        className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors placeholder-muted-fg resize-none"
                      />
                    </div>

                    {/* Pricing & stock */}
                    <div>
                      <div className="text-xs font-semibold text-ink mb-4" style={{ letterSpacing: '0.08em' }}>
                        PRICING & INVENTORY
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                            PRICE (USD)
                          </label>
                          <div className="flex items-center border border-border focus-within:border-ink transition-colors">
                            <span className="pl-3 text-sm text-muted-fg">$</span>
                            <input
                              type="number"
                              value={productForm.price}
                              onChange={e => updateProduct('price', e.target.value)}
                              placeholder="0.00"
                              className="flex-1 px-2 py-2.5 text-sm text-ink bg-transparent outline-none"
                              style={{ fontFamily: 'DM Mono, monospace' }}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                            COMPARE PRICE
                          </label>
                          <div className="flex items-center border border-border focus-within:border-ink transition-colors">
                            <span className="pl-3 text-sm text-muted-fg">$</span>
                            <input
                              type="number"
                              placeholder="0.00"
                              className="flex-1 px-2 py-2.5 text-sm text-ink bg-transparent outline-none"
                              style={{ fontFamily: 'DM Mono, monospace' }}
                            />
                          </div>
                        </div>
                        {productType === 'physical' && (
                          <div>
                            <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.06em' }}>
                              STOCK QTY
                            </label>
                            <input
                              type="number"
                              value={productForm.stock}
                              onChange={e => updateProduct('stock', e.target.value)}
                              placeholder="0"
                              className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors"
                              style={{ fontFamily: 'DM Mono, monospace' }}
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Physical-specific fields */}
                    {productType === 'physical' && (
                      <div className="p-5 bg-gold-pale border border-gold/15">
                        <div className="text-xs font-semibold text-ink mb-4 flex items-center gap-2" style={{ letterSpacing: '0.08em' }}>
                          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <rect x="1" y="3" width="15" height="13" rx="1" /><path d="M16 8h4l3 5v3h-7V8z" />
                          </svg>
                          PHYSICAL ITEM — LOGISTICS
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                          {[
                            { key: 'weight', label: 'Weight (g)', placeholder: '280' },
                            { label: 'Length (cm)', placeholder: '12' },
                            { label: 'Width (cm)', placeholder: '8' },
                            { label: 'Height (cm)', placeholder: '6' },
                            { label: 'Origin Country', placeholder: 'France' },
                            { label: 'HS Code', placeholder: '33030010' },
                          ].map(f => (
                            <div key={f.label}>
                              <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.05em' }}>
                                {f.label?.toUpperCase()}
                              </label>
                              <input
                                type="text"
                                placeholder={f.placeholder}
                                className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors placeholder-muted-fg"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Digital-specific fields */}
                    {productType === 'digital' && (
                      <div className="p-5 bg-digital-pale border border-digital/15">
                        <div className="text-xs font-semibold text-digital mb-4 flex items-center gap-2" style={{ letterSpacing: '0.08em' }}>
                          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                          </svg>
                          DIGITAL ITEM — FILE DELIVERY
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                          {[
                            { key: 'fileFormat', label: 'File Format', placeholder: 'ZIP, PDF, WAV, MP4…' },
                            { key: 'fileSize', label: 'File Size', placeholder: '248 MB' },
                          ].map(f => (
                            <div key={f.key}>
                              <label className="text-xs text-muted-fg font-medium block mb-1.5" style={{ letterSpacing: '0.05em' }}>
                                {f.label.toUpperCase()}
                              </label>
                              <input
                                type="text"
                                placeholder={f.placeholder}
                                className="w-full border border-border px-3 py-2.5 text-sm text-ink bg-surface outline-none focus:border-ink transition-colors placeholder-muted-fg"
                              />
                            </div>
                          ))}
                        </div>
                        {/* File upload zone */}
                        <div className="border-2 border-dashed border-digital/25 p-8 text-center hover:border-digital/50 transition-colors cursor-pointer">
                          <svg width="24" height="24" fill="none" stroke="#2A5CB8" strokeWidth="1.5" viewBox="0 0 24 24" className="mx-auto mb-3">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
                          </svg>
                          <p className="text-sm text-digital font-medium mb-1">Drop files here or click to upload</p>
                          <p className="text-xs text-digital/60">Supports ZIP, PDF, WAV, MP4, and all common formats. Max 50GB.</p>
                        </div>
                      </div>
                    )}

                    {/* Save button */}
                    <div className="flex gap-3 pt-2 border-t border-border">
                      <button
                        className="px-8 py-3 bg-ink text-surface text-sm font-medium hover:bg-ink-light transition-colors"
                        style={{ letterSpacing: '0.07em' }}
                      >
                        SAVE PRODUCT
                      </button>
                      <button
                        className="px-8 py-3 border border-border text-muted-fg text-sm font-medium hover:text-ink hover:border-ink transition-colors"
                        style={{ letterSpacing: '0.07em' }}
                      >
                        SAVE AS DRAFT
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── ORDERS (placeholder) ──────────────────────────── */}
            {activeSection === 'orders' && (
              <div>
                <h1 className="text-xl font-semibold text-ink mb-6">All Orders</h1>
                <div className="bg-surface border border-border overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/40">
                        {['Order ID', 'Customer', 'Product', 'Total', 'Status', 'Date', 'Actions'].map(h => (
                          <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-muted-fg" style={{ letterSpacing: '0.07em' }}>
                            {h.toUpperCase()}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {RECENT_ORDERS.map(order => (
                        <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                          <td className="px-5 py-4 text-xs text-ink font-medium" style={{ fontFamily: 'DM Mono, monospace' }}>
                            #{order.id}
                          </td>
                          <td className="px-5 py-4 text-sm text-ink">{order.customer}</td>
                          <td className="px-5 py-4 text-sm text-muted-fg max-w-[180px] truncate">{order.product}</td>
                          <td className="px-5 py-4 text-sm text-ink font-medium" style={{ fontFamily: 'DM Mono, monospace' }}>
                            ${order.total.toLocaleString()}
                          </td>
                          <td className="px-5 py-4">
                            <span className={`text-xs px-2 py-0.5 font-medium border ${STATUS_STYLES[order.status]}`}>
                              {order.status.toUpperCase()}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-xs text-muted-fg">{order.date}</td>
                          <td className="px-5 py-4">
                            <button className="text-xs text-muted-fg hover:text-ink transition-colors underline underline-offset-2">View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ── CUSTOMERS (placeholder) ───────────────────────── */}
            {activeSection === 'customers' && (
              <div>
                <h1 className="text-xl font-semibold text-ink mb-6">Customers</h1>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { label: 'Total Customers', value: '8,429' },
                    { label: 'New This Month', value: '342' },
                    { label: 'Returning Rate', value: '68.4%' },
                  ].map(s => (
                    <div key={s.label} className="bg-surface border border-border p-5 text-center">
                      <div className="text-2xl font-semibold text-ink mb-1" style={{ fontFamily: 'DM Mono, monospace' }}>{s.value}</div>
                      <div className="text-xs text-muted-fg">{s.label}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-surface border border-border p-8 text-center text-muted-fg text-sm">
                  Customer management interface — coming soon.
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

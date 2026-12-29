import { useState } from 'react'
import { Link, NavLink, Outlet, useOutletContext } from 'react-router-dom'
import { Coffee, LayoutDashboard, Package, Tags, ClipboardList, CalendarDays, BadgePercent, MessageSquare, Settings, Search, Plus, Pencil, Trash2, Check, X, Menu, ExternalLink } from 'lucide-react'
import { useShop } from '../../context/useShop'
import { Button, Field, EmptyState } from '../../components/common/Primitives'
import { formatCurrency } from '../../utils/currency'

const money = formatCurrency
const navItems = [
  ['Overview', '/admin', LayoutDashboard], ['Products', '/admin/products', Package],
  ['Categories', '/admin/categories', Tags], ['Orders', '/admin/orders', ClipboardList],
  ['Reservations', '/admin/reservations', CalendarDays], ['Offers', '/admin/offers', BadgePercent],
  ['Reviews', '/admin/reviews', MessageSquare], ['Settings', '/admin/settings', Settings],
]

function useNotify() {
  return useOutletContext()?.notify || (() => {})
}

export function AdminLayout({ notify }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <div className="min-h-screen bg-cream text-coffee">
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-coffee/10 bg-white px-4 sm:px-6 lg:hidden">
      <Link to="/admin" className="flex items-center gap-2 font-display text-xl"><Coffee className="text-caramel" size={19} />Brew & Bean <span className="font-sans text-xs text-coffee/45">admin</span></Link>
      <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle admin menu" className="rounded-full p-2 hover:bg-cream">{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
    </header>
    <div className="mx-auto flex min-h-screen max-w-[1600px]">
      <aside className={`fixed inset-y-16 left-0 z-30 w-64 border-r border-coffee/10 bg-white p-5 transition-transform lg:sticky lg:top-0 lg:block lg:h-screen lg:translate-x-0 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Link to="/admin" className="hidden items-center gap-2 font-display text-2xl text-espresso lg:flex"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-caramel"><Coffee size={18} /></span>Brew & Bean</Link>
        <p className="mb-3 mt-8 text-[10px] font-semibold tracking-[.2em] text-coffee/40 uppercase">Workspace</p>
        <nav className="space-y-1">{navItems.map(([name, to, Icon]) => <NavLink key={name} to={to} end={to === '/admin'} onClick={() => setMenuOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${isActive ? 'bg-espresso text-cream' : 'text-coffee/70 hover:bg-cream hover:text-espresso'}`}><Icon size={17} />{name}</NavLink>)}</nav>
        <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-cream p-4"><p className="text-xs font-semibold">Local demo mode</p><p className="mt-1 text-[11px] leading-4 text-coffee/60">Changes save in this browser only. This is not secure authentication.</p><Link to="/" className="mt-3 inline-flex items-center gap-1 text-xs text-caramel">Back to storefront <ExternalLink size={12} /></Link></div>
      </aside>
      {menuOpen && <button aria-label="Close admin menu" onClick={() => setMenuOpen(false)} className="fixed inset-16 z-20 bg-espresso/30 lg:hidden" />}
      <div className="min-w-0 flex-1">
        <header className="hidden h-16 items-center justify-between border-b border-coffee/10 bg-white px-8 lg:flex"><p className="text-sm font-medium text-coffee/65">Brew & Bean · Local admin</p><Link to="/" className="text-xs text-caramel hover:text-coffee">View storefront ↗</Link></header>
        <main className="p-4 sm:p-7 lg:p-9"><div className="mb-6 rounded-2xl border border-caramel/25 bg-[#fbf1e5] px-4 py-3 text-xs leading-5 text-coffee/75"><strong className="text-coffee">Demonstration dashboard.</strong> No real login or payment processing. All changes are saved to LocalStorage on this device.</div><Outlet context={{ notify }} /></main>
      </div>
    </div>
  </div>
}

function AdminTitle({ eyebrow = 'Store management', title, description, action }) {
  return <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="text-[10px] font-semibold tracking-[.2em] text-caramel uppercase">{eyebrow}</p><h1 className="mt-1 font-display text-4xl text-espresso">{title}</h1>{description && <p className="mt-2 text-sm text-coffee/55">{description}</p>}</div>{action}</div>
}

function Metric({ label, value, foot, accent = false }) {
  return <div className={`rounded-2xl p-5 ${accent ? 'bg-espresso text-cream' : 'bg-white'}`}><p className={`text-xs ${accent ? 'text-cream/60' : 'text-coffee/55'}`}>{label}</p><p className="mt-2 font-display text-4xl">{value}</p>{foot && <p className={`mt-2 text-[11px] ${accent ? 'text-caramel' : 'text-green-800'}`}>{foot}</p>}</div>
}

export function AdminDashboard() {
  const { products, orders, reservations } = useShop()
  const paidOrders = orders.filter((order) => order.status !== 'Cancelled')
  const revenue = paidOrders.reduce((sum, order) => sum + Number(order.total), 0)
  const recentOrders = orders.slice(0, 5)
  const bars = [34, 58, 42, 76, 52, 88, 65]
  return <div><AdminTitle title="Good morning, barista." description="Here’s the little picture of your shop today." />
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Menu items" value={products.length} foot={`${products.filter((p) => p.available).length} currently available`} /><Metric label="Demo orders" value={orders.length} foot={`${orders.filter((o) => o.status === 'Received').length} new orders`} accent /><Metric label="Reservations" value={reservations.length} foot={`${reservations.filter((r) => r.status === 'Pending').length} need a reply`} /><Metric label="Demo revenue" value={money(revenue)} foot="From locally saved orders" /></div>
    <div className="mt-6 grid gap-5 xl:grid-cols-[1.4fr_.8fr]">
      <section className="rounded-2xl bg-white p-5 sm:p-7"><div className="flex items-start justify-between"><div><h2 className="font-display text-2xl text-espresso">A week's rhythm</h2><p className="mt-1 text-xs text-coffee/50">Illustrative sample activity</p></div><span className="rounded-full bg-cream px-3 py-1 text-[10px]">Last 7 days</span></div><div className="mt-8 flex h-48 items-end justify-between gap-3 border-b border-coffee/10 pb-2">{bars.map((height, i) => <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><div className="w-full max-w-10 rounded-t-lg bg-caramel/75 transition hover:bg-caramel" style={{ height: `${height}%` }} title={`Sample ${height} orders`} /><span className="text-[10px] text-coffee/45">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span></div>)}</div></section>
      <section className="rounded-2xl bg-white p-5 sm:p-7"><h2 className="font-display text-2xl text-espresso">Popular picks</h2><div className="mt-5 space-y-4">{[...products].sort((a, b) => Number(b.popular) - Number(a.popular)).slice(0, 5).map((product, index) => <div key={product.id} className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-xs text-caramel">{String(index + 1).padStart(2, '0')}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{product.name}</p><p className="text-[10px] text-coffee/45">{product.category}</p></div><span className="text-xs text-coffee/55">★ {product.rating}</span></div>)}</div></section>
    </div>
    <section className="mt-6 rounded-2xl bg-white p-5 sm:p-7"><div className="mb-4 flex items-center justify-between"><h2 className="font-display text-2xl text-espresso">Recent orders</h2><Link to="/admin/orders" className="text-xs text-caramel hover:text-coffee">All orders →</Link></div>{recentOrders.length ? <div className="overflow-x-auto"><table className="w-full min-w-[600px] text-left text-sm"><thead className="text-xs text-coffee/45"><tr><th className="pb-3">Order</th><th className="pb-3">Customer</th><th className="pb-3">Items</th><th className="pb-3">Status</th><th className="pb-3 text-right">Total</th></tr></thead><tbody>{recentOrders.map((order) => <tr key={order.id} className="border-t border-coffee/8"><td className="py-3 font-medium">{order.id}</td><td>{order.customer}</td><td>{order.items.reduce((sum, item) => sum + item.quantity, 0)}</td><td><span className="rounded-full bg-cream px-2.5 py-1 text-xs">{order.status}</span></td><td className="text-right">{money(order.total)}</td></tr>)}</tbody></table></div> : <p className="py-8 text-center text-sm text-coffee/50">Your demo orders will appear here.</p>}</section>
  </div>
}

const blankProduct = { name: '', category: '', description: '', price: '', rating: '4.8', popular: '80', image: '', available: true, featured: false }

export function ProductManagement() {
  const { products, setProducts, categories } = useShop()
  const notify = useNotify()
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(blankProduct)
  const [search, setSearch] = useState('')
  const reset = () => { setEditing(null); setForm(blankProduct) }
  const save = (event) => {
    event.preventDefault()
    const item = { ...form, id: editing || `p-${Date.now()}`, price: Number(form.price), rating: Number(form.rating), popular: Number(form.popular), available: Boolean(form.available), featured: Boolean(form.featured) }
    setProducts((previous) => editing ? previous.map((product) => product.id === editing ? item : product) : [item, ...previous])
    notify(editing ? 'Product updated.' : 'Product added to the menu.')
    reset()
  }
  const edit = (product) => { setEditing(product.id); setForm({ ...product, price: String(product.price), rating: String(product.rating), popular: String(product.popular) }); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const upload = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { notify('Choose an image file.'); return }
    if (file.size > 900000) { notify('Choose an image under 900 KB for local storage.'); return }
    const reader = new FileReader()
    reader.onload = () => setForm((previous) => ({ ...previous, image: reader.result }))
    reader.onerror = () => notify('The image could not be read. Please try again.')
    reader.readAsDataURL(file)
  }
  const filtered = products.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase()))
  return <div><AdminTitle title="Products" description="Keep your menu fresh and full of good things." action={<Button onClick={() => { reset(); document.getElementById('product-editor')?.scrollIntoView({ behavior: 'smooth' }) }}><Plus size={16} /> Add product</Button>} />
    <form id="product-editor" onSubmit={save} className="mb-6 rounded-2xl bg-white p-5 sm:p-7"><h2 className="mb-5 font-display text-2xl text-espresso">{editing ? 'Edit product' : 'Add a product'}</h2><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"><Field label="Product name" name="product-name" value={form.name} required onChange={(e) => setForm({ ...form, name: e.target.value })} /><label className="block text-sm font-medium">Category<select required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="mt-2 w-full rounded-xl border border-coffee/15 bg-white px-4 py-3 text-sm"><option value="">Choose category</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><Field label="Price (₹)" name="product-price" type="number" min="1" step="1" value={form.price} required onChange={(e) => setForm({ ...form, price: e.target.value })} /><Field label="Rating" name="product-rating" type="number" min="0" max="5" step="0.1" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} /><Field label="Popularity score" name="product-popularity" type="number" min="0" max="100" value={form.popular} onChange={(e) => setForm({ ...form, popular: e.target.value })} /><label className="block text-sm font-medium">Image URL or upload<input value={form.image.startsWith?.('data:') ? '' : form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://images.unsplash.com/..." className="mt-2 w-full rounded-xl border border-coffee/15 px-4 py-3 text-sm" /><input type="file" accept="image/*" onChange={upload} className="mt-2 block w-full text-xs" /></label><Field as="textarea" label="Description" name="product-description" value={form.description} required maxLength={180} onChange={(e) => setForm({ ...form, description: e.target.value })} className="sm:col-span-2" /></div><div className="mt-4 flex flex-wrap gap-5 text-sm"><label className="flex items-center gap-2"><input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} className="accent-caramel" />Available</label><label className="flex items-center gap-2"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="accent-caramel" />Feature on home</label></div><div className="mt-5 flex gap-3"><Button type="submit">{editing ? 'Save changes' : 'Add to menu'}</Button>{editing && <Button variant="outline" onClick={reset}>Cancel</Button>}</div></form>
    <div className="mb-4 flex max-w-sm items-center gap-2 rounded-full border border-coffee/15 bg-white px-4"><Search size={16} className="text-coffee/40" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products" className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none" /></div>
    <div className="overflow-x-auto rounded-2xl bg-white p-4 sm:p-6"><table className="w-full min-w-[720px] text-left text-sm"><thead className="text-xs text-coffee/45"><tr><th className="pb-4">Product</th><th className="pb-4">Category</th><th className="pb-4">Price</th><th className="pb-4">Availability</th><th className="pb-4 text-right">Actions</th></tr></thead><tbody>{filtered.map((product) => <tr key={product.id} className="border-t border-coffee/8"><td className="py-3"><p className="font-medium">{product.name}</p><p className="text-[11px] text-coffee/45">★ {product.rating}</p></td><td>{product.category}</td><td>{money(product.price)}</td><td><button onClick={() => { setProducts((all) => all.map((item) => item.id === product.id ? { ...item, available: !item.available } : item)); notify('Availability updated.') }} className={`rounded-full px-3 py-1 text-xs ${product.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{product.available ? 'Available' : 'Hidden'}</button></td><td><div className="flex justify-end gap-2"><button onClick={() => edit(product)} aria-label={`Edit ${product.name}`} className="rounded-full p-2 hover:bg-cream"><Pencil size={15} /></button><button onClick={() => { if (window.confirm(`Delete ${product.name}?`)) { setProducts((all) => all.filter((item) => item.id !== product.id)); notify('Product deleted.') } }} aria-label={`Delete ${product.name}`} className="rounded-full p-2 text-red-700 hover:bg-red-50"><Trash2 size={15} /></button></div></td></tr>)}</tbody></table>{!filtered.length && <p className="py-8 text-center text-sm text-coffee/50">No matching products.</p>}</div>
  </div>
}

export function CategoryManagement() {
  const { categories, setCategories, products, setProducts } = useShop()
  const notify = useNotify()
  const [name, setName] = useState('')
  const [editing, setEditing] = useState('')
  const [editName, setEditName] = useState('')
  const add = (event) => { event.preventDefault(); const value = name.trim(); if (!value) return; if (categories.some((item) => item.toLowerCase() === value.toLowerCase())) { notify('That category already exists.'); return } setCategories((items) => [...items, value]); setName(''); notify('Category added.') }
  const saveEdit = (oldName) => { const value = editName.trim(); if (!value) return; setCategories((all) => all.map((item) => item === oldName ? value : item)); setProducts((all) => all.map((item) => item.category === oldName ? { ...item, category: value } : item)); setEditing(''); notify('Category updated.') }
  return <div><AdminTitle title="Categories" description="Organize the menu your way." /><form onSubmit={add} className="mb-6 flex max-w-xl gap-3"><input required value={name} onChange={(e) => setName(e.target.value)} placeholder="New category name" className="min-w-0 flex-1 rounded-full border border-coffee/15 bg-white px-5 text-sm outline-none focus:border-caramel" /><Button type="submit"><Plus size={16} /> Add</Button></form><div className="max-w-3xl overflow-hidden rounded-2xl bg-white">{categories.map((category) => <div key={category} className="flex flex-wrap items-center justify-between gap-3 border-b border-coffee/8 px-5 py-4 last:border-0">{editing === category ? <div className="flex flex-1 gap-2"><input value={editName} onChange={(e) => setEditName(e.target.value)} className="min-w-0 flex-1 rounded-lg border px-3 py-2 text-sm" /><button onClick={() => saveEdit(category)} className="text-green-800"><Check size={18} /></button><button onClick={() => setEditing('')} className="text-coffee/50"><X size={18} /></button></div> : <><div><p className="font-medium">{category}</p><p className="text-xs text-coffee/50">{products.filter((p) => p.category === category).length} menu items</p></div><div className="flex gap-2"><button onClick={() => { setEditing(category); setEditName(category) }} className="rounded-full p-2 hover:bg-cream" aria-label={`Edit ${category}`}><Pencil size={15} /></button><button onClick={() => { if (products.some((p) => p.category === category)) { notify('Move or delete products in this category first.'); return } if (window.confirm(`Delete the ${category} category?`)) { setCategories((all) => all.filter((item) => item !== category)); notify('Category deleted.') } }} className="rounded-full p-2 text-red-700 hover:bg-red-50" aria-label={`Delete ${category}`}><Trash2 size={15} /></button></div></>}</div>)}</div></div>
}

export function OrderManagement() {
  const { orders, setOrders } = useShop()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const notify = useNotify()
  const statuses = ['Received', 'Preparing', 'Ready', 'Completed', 'Cancelled']
  const filtered = orders.filter((order) => (status === 'All' || order.status === status) && `${order.id} ${order.customer} ${order.email}`.toLowerCase().includes(query.toLowerCase()))
  return <div><AdminTitle title="Orders" description="Keep every cup moving in the right direction." /><div className="mb-4 flex flex-col gap-3 sm:flex-row"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search order, customer or email" className="h-11 flex-1 rounded-full border border-coffee/15 bg-white px-5 text-sm outline-none focus:border-caramel" /><select value={status} onChange={(e) => setStatus(e.target.value)} className="h-11 rounded-full border border-coffee/15 bg-white px-4 text-sm"><option>All</option>{statuses.map((item) => <option key={item}>{item}</option>)}</select></div>
    <div className="space-y-3">{filtered.map((order) => <details key={order.id} className="rounded-2xl bg-white p-5"><summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3"><span><strong>{order.id}</strong><small className="ml-3 text-coffee/50">{order.customer}</small></span><span className="flex items-center gap-3"><strong>{money(order.total)}</strong><span className="rounded-full bg-cream px-3 py-1 text-xs">{order.status}</span></span></summary><div className="mt-5 border-t border-coffee/10 pt-4"><div className="grid gap-2 text-sm sm:grid-cols-2"><p>Email: {order.email}</p><p>Phone: {order.phone}</p><p>Fulfillment: {order.fulfillment}</p><p>Date: {new Date(order.date).toLocaleString()}</p><p className="sm:col-span-2">Items: {order.items.map((item) => `${item.quantity} × ${item.name} (${money(item.price)})`).join(', ')}</p></div><div className="mt-4 flex flex-wrap gap-2"><label className="sr-only" htmlFor={`status-${order.id}`}>Update status for {order.id}</label><select id={`status-${order.id}`} value={order.status} onChange={(e) => { setOrders((all) => all.map((item) => item.id === order.id ? { ...item, status: e.target.value } : item)); notify('Order status updated.') }} className="rounded-full border border-coffee/15 bg-white px-4 py-2 text-xs">{statuses.map((item) => <option key={item}>{item}</option>)}</select><Button variant="outline" className="min-h-9 px-4 py-2 text-xs" onClick={() => { setOrders((all) => all.map((item) => item.id === order.id ? { ...item, status: 'Cancelled' } : item)); notify('Order cancelled.') }}>Cancel order</Button></div></div></details>)}{!filtered.length && <EmptyState title="No orders found" text="New demo orders will show up here after checkout." />}</div>
  </div>
}

export function ReservationManagement() {
  const { reservations, setReservations } = useShop()
  const notify = useNotify()
  const changeStatus = (id, status) => { setReservations((all) => all.map((item) => item.id === id ? { ...item, status } : item)); notify(`Reservation ${status.toLowerCase()}.`) }
  return <div><AdminTitle title="Reservations" description="A warm welcome starts before they arrive." />{reservations.length ? <div className="grid gap-4 lg:grid-cols-2">{reservations.map((item) => <article key={item.id} className="rounded-2xl bg-white p-5"><div className="flex items-start justify-between gap-2"><div><p className="text-xs tracking-wider text-caramel">{item.id}</p><h2 className="mt-1 font-display text-2xl text-espresso">{item.name}</h2></div><span className="rounded-full bg-cream px-3 py-1 text-xs">{item.status}</span></div><div className="mt-4 grid grid-cols-2 gap-2 text-xs text-coffee/65"><p>{item.date} · {item.time}</p><p>{item.guests} guests</p><p>{item.email}</p><p>{item.phone}</p><p className="col-span-2">{item.requests || 'No special requests'}</p></div><div className="mt-5 flex gap-2"><Button variant="caramel" className="min-h-9 px-4 py-2 text-xs" onClick={() => changeStatus(item.id, 'Approved')}><Check size={14} /> Approve</Button><Button variant="outline" className="min-h-9 px-4 py-2 text-xs" onClick={() => changeStatus(item.id, 'Rejected')}><X size={14} /> Reject</Button></div></article>)}</div> : <EmptyState title="No table requests yet" text="Customer reservations will appear here." />}</div>
}

const blankOffer = { title: '', description: '', code: '', discount: 10, type: 'percentage', active: true }
export function OfferManagement() {
  const { offers, setOffers } = useShop()
  const notify = useNotify()
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(blankOffer)
  const submit = (event) => { event.preventDefault(); const code = form.code.trim().toUpperCase(); if (offers.some((offer) => offer.code.toLowerCase() === code.toLowerCase() && offer.id !== editing)) { notify('Coupon code must be unique.'); return } const item = { ...form, code, discount: form.type === 'bogo' ? 100 : Number(form.discount), id: editing || `o-${Date.now()}` }; setOffers((all) => editing ? all.map((offer) => offer.id === editing ? item : offer) : [item, ...all]); setForm(blankOffer); setEditing(null); notify(editing ? 'Offer updated.' : 'Offer created.') }
  return <div><AdminTitle title="Offers & coupons" description="A small perk can make someone's day." /><form onSubmit={submit} className="mb-6 rounded-2xl bg-white p-5 sm:p-7"><h2 className="mb-4 font-display text-2xl">{editing ? 'Edit offer' : 'Create offer'}</h2><div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><Field label="Offer title" name="offer-title" value={form.title} required onChange={(e) => setForm({ ...form, title: e.target.value })} /><Field label="Coupon code" name="offer-code" value={form.code} required onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} /><label className="block text-sm font-medium">Offer type<select value={form.type || 'percentage'} onChange={(e) => setForm({ ...form, type: e.target.value })} className="mt-2 w-full rounded-xl border border-coffee/15 bg-white px-4 py-3 text-sm"><option value="percentage">Percentage off</option><option value="bogo">Buy one, get one drink</option></select></label><Field label="Discount percentage" name="offer-discount" type="number" min="1" max="100" value={form.type === 'bogo' ? 100 : form.discount} disabled={form.type === 'bogo'} required={form.type !== 'bogo'} onChange={(e) => setForm({ ...form, discount: e.target.value })} /><Field as="textarea" label="Description" name="offer-description" value={form.description} required onChange={(e) => setForm({ ...form, description: e.target.value })} /></div><label className="mt-4 inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="accent-caramel" />Active on customer site</label><div className="mt-4 flex gap-3"><Button type="submit">{editing ? 'Save offer' : 'Create offer'}</Button>{editing && <Button variant="outline" onClick={() => { setEditing(null); setForm(blankOffer) }}>Cancel</Button>}</div></form><div className="grid grid-cols-1 gap-4 md:grid-cols-2">{offers.map((offer) => <article key={offer.id} className="rounded-2xl bg-white p-5"><div className="flex justify-between gap-3"><div><span className="text-xs font-semibold text-caramel">{offer.type === 'bogo' ? 'BUY 1, GET 1' : `${offer.discount}% · ${offer.code}`}</span><h3 className="mt-2 font-display text-2xl text-espresso">{offer.title}</h3></div><span className={`h-fit rounded-full px-3 py-1 text-[10px] ${offer.active ? 'bg-green-100 text-green-800' : 'bg-cream text-coffee/55'}`}>{offer.active ? 'Active' : 'Paused'}</span></div><p className="mt-2 text-sm leading-5 text-coffee/60">{offer.description}</p><div className="mt-4 flex gap-2"><Button variant="outline" className="min-h-9 px-4 py-2 text-xs" onClick={() => { setEditing(offer.id); setForm({ ...offer, type: offer.type || 'percentage' }) }}>Edit</Button><Button variant="outline" className="min-h-9 px-4 py-2 text-xs" onClick={() => { if (window.confirm('Delete this offer?')) { setOffers((all) => all.filter((item) => item.id !== offer.id)); notify('Offer deleted.') } }}>Delete</Button></div></article>)}</div></div>
}

export function ReviewManagement() {
  const { reviews, setReviews } = useShop()
  const notify = useNotify()
  return <div><AdminTitle title="Customer reviews" description="Share the kind words that make the day." /><div className="space-y-4">{reviews.map((review) => <article key={review.id} className="rounded-2xl bg-white p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm text-caramel">{'★'.repeat(Number(review.rating))}</p><h2 className="mt-2 font-display text-2xl text-espresso">{review.name}</h2></div><span className={`rounded-full px-3 py-1 text-xs ${review.approved ? 'bg-green-100 text-green-800' : 'bg-cream text-coffee/60'}`}>{review.approved ? 'Visible on site' : 'Hidden'}</span></div><p className="mt-3 text-sm leading-6 text-coffee/65">“{review.text}”</p><div className="mt-4 flex gap-2"><Button variant="outline" className="min-h-9 px-4 py-2 text-xs" onClick={() => { setReviews((all) => all.map((item) => item.id === review.id ? { ...item, approved: !item.approved } : item)); notify(review.approved ? 'Review hidden.' : 'Review approved.') }}>{review.approved ? 'Hide review' : 'Approve review'}</Button><Button variant="outline" className="min-h-9 px-4 py-2 text-xs" onClick={() => { if (window.confirm('Delete this review?')) { setReviews((all) => all.filter((item) => item.id !== review.id)); notify('Review deleted.') } }}>Delete</Button></div></article>)}</div></div>
}

export function SettingsManagement() {
  const { settings, setSettings } = useShop()
  const notify = useNotify()
  const [form, setForm] = useState(settings)
  const submit = (event) => { event.preventDefault(); setSettings(form); notify('Website settings saved.') }
  return <div><AdminTitle title="Website settings" description="Keep your shop details up to date across the storefront." /><form onSubmit={submit} className="max-w-3xl rounded-2xl bg-white p-5 sm:p-8"><div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{[['Shop name', 'shopName'], ['Logo image URL', 'logo'], ['Phone', 'phone'], ['Email', 'email'], ['Address', 'address'], ['Opening hours', 'hours'], ['Instagram URL', 'instagram'], ['Facebook URL', 'facebook']].map(([label, key]) => <Field key={key} label={label} name={`setting-${key}`} value={form[key] || ''} required={key !== 'logo'} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className={['address', 'hours'].includes(key) ? 'sm:col-span-2' : ''} />)}</div><p className="mt-3 text-xs text-coffee/50">Use a public image URL for the customer-facing logo. Leave blank to use the coffee mark.</p><Button type="submit" className="mt-6">Save settings</Button></form></div>
}

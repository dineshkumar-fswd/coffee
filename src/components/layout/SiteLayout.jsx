import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Camera, Coffee, Menu, ShoppingBag, X } from 'lucide-react'
import { useShop } from '../../context/useShop'
import { Button } from '../common/Primitives'
import { CartDrawer } from '../cart/CartDrawer'
import { FREE_DELIVERY_THRESHOLD, formatCurrency } from '../../utils/currency'

const links = [['Home', '/'], ['Our Story', '/about'], ['Menu', '/menu'], ['Offers', '/offers'], ['Visit Us', '/contact']]
const desktopLinks = [...links, ['Reserve', '/reserve'], ['Gallery', '/gallery']]
const currentYear = new Date().getFullYear()

export function SiteLayout({ notify }) {
  const { totalItems, settings } = useShop()
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  return <div className="min-h-screen bg-cream text-coffee">
    <div className="bg-espresso px-4 py-2 text-center text-[10px] tracking-[0.16em] text-cream sm:text-xs">A LITTLE JOY, DELIVERED — FREE LOCAL DELIVERY ON ORDERS OVER {formatCurrency(FREE_DELIVERY_THRESHOLD, 0)}</div>
    <header className="sticky top-0 z-40 border-b border-coffee/8 bg-cream/90 shadow-[0_8px_32px_-28px_rgba(23,36,31,.5)] backdrop-blur-xl">
      <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between gap-3 px-5 max-[360px]:gap-2 max-[360px]:px-3 sm:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-3 max-[360px]:gap-2" aria-label={`${settings.shopName} home`}>
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-espresso text-caramel max-[360px]:h-8 max-[360px]:w-8"><Coffee size={20} />{settings.logo && <img src={settings.logo} alt="" onError={(event) => { event.currentTarget.hidden = true }} className="absolute inset-0 h-full w-full object-cover" />}</span>
          <span className="whitespace-nowrap leading-none"><span className="block font-display text-xl font-semibold text-espresso max-[360px]:text-base sm:text-2xl">{settings.shopName}</span><span className="mt-1 block text-[8px] tracking-[0.18em] text-coffee/55 uppercase max-[360px]:hidden sm:tracking-[0.27em]">Coffee · slowly made</span></span>
        </Link>
        <nav className="hidden items-center gap-1 rounded-2xl border border-coffee/8 bg-white/75 p-1.5 shadow-soft lg:flex" aria-label="Main navigation">
          {desktopLinks.map(([label, to]) => <NavLink key={label} to={to} end={to === '/'} className="group relative isolate rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors duration-300 hover:bg-beige/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel">
            {({ isActive }) => <>
              <span className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-cream' : 'text-coffee/75 group-hover:text-espresso'}`}>{label}</span>
              {isActive && <motion.span layoutId="store-nav-highlight" className="absolute inset-0 -z-0 rounded-xl bg-espresso" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            </>}
          </NavLink>)}
        </nav>
        <div className="flex items-center gap-2 max-[360px]:gap-1">
          <button type="button" onClick={() => setCartOpen(true)} className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-coffee/10 bg-white/70 text-espresso shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-caramel/40 hover:bg-white hover:shadow-md max-[360px]:h-10 max-[360px]:w-10" aria-label={`Shopping cart, ${totalItems} items`} aria-expanded={cartOpen} aria-controls="cart-drawer">
            <ShoppingBag size={19} />{totalItems > 0 && <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-caramel px-1 text-[10px] font-bold text-espresso">{totalItems}</span>}
          </button>
          <span className="hidden sm:block"><Button to="/menu" className="min-h-10 px-5 py-2 text-xs">Order coffee</Button></span>
          <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-coffee/10 bg-white/70 text-espresso shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md max-[360px]:h-10 max-[360px]:w-10 lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && <motion.nav initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={reduceMotion ? undefined : { height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .2 }} className="overflow-hidden border-t border-coffee/10 bg-cream lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-5 py-4 sm:px-8">
            {[...desktopLinks, ['Order history', '/orders'], ['Demo admin', '/admin']].map(([label, to]) =>
              <NavLink key={label} to={to} end={to === '/'} onClick={() => setMenuOpen(false)} className={({ isActive }) => `rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-300 ${isActive ? 'border-espresso bg-espresso text-cream shadow-sm' : 'border-coffee/8 bg-white/70 text-coffee hover:border-caramel/35 hover:bg-white hover:text-espresso'}`}>{label}</NavLink>,
            )}
          </div>
        </motion.nav>}
      </AnimatePresence>
    </header>
    <main><Outlet context={{ notify }} /></main>
    <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    <footer className="mt-20 bg-espresso text-cream">
      <div className="mx-auto grid grid-cols-1 max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div><Link to="/" className="font-display text-3xl">{settings.shopName}</Link><p className="mt-4 max-w-xs text-sm leading-6 text-cream/60">Good coffee asks you to pause. We make space for the little moments, one thoughtful cup at a time.</p><a href={settings.instagram} className="mt-5 inline-flex items-center gap-2 text-sm text-caramel hover:text-cream" target="_blank" rel="noreferrer"><Camera size={16} /> Follow our mornings</a></div>
        <div><p className="mb-4 text-xs tracking-[0.18em] text-caramel uppercase">Explore</p><div className="flex flex-col gap-3 text-sm text-cream/65">{[['Our story', '/about'], ['The menu', '/menu'], ['Offers', '/offers'], ['Our gallery', '/gallery']].map(([text, to]) => <Link key={to} to={to} className="hover:text-cream">{text}</Link>)}</div></div>
        <div><p className="mb-4 text-xs tracking-[0.18em] text-caramel uppercase">Come by</p><p className="text-sm leading-6 text-cream/65">{settings.address}<br />{settings.hours}</p><a className="mt-3 inline-block text-sm text-caramel hover:text-cream" href="https://maps.google.com/?q=28+Willow+Street+Brooklyn+NY" target="_blank" rel="noreferrer">Get directions ↗</a></div>
        <div><p className="mb-4 text-xs tracking-[0.18em] text-caramel uppercase">Say hello</p><a href={`tel:${settings.phone}`} className="block text-sm text-cream/65 hover:text-cream">{settings.phone}</a><a href={`mailto:${settings.email}`} className="mt-2 block text-sm text-cream/65 hover:text-cream">{settings.email}</a><Link to="/contact" className="mt-4 inline-block text-sm text-caramel hover:text-cream">Contact us →</Link></div>
      </div>
      <div className="border-t border-cream/10 px-5 py-5 text-center text-[10px] tracking-wide text-cream/45">© {currentYear} {settings.shopName} · Made with care, served with warmth.</div>
    </footer>
  </div>
}

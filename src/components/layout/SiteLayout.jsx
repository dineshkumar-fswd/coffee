import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { ArrowRight, Camera, Coffee, House, Images, MapPin, ShoppingBag, Utensils } from 'lucide-react'
import { useShop } from '../../context/useShop'
import { Button } from '../common/Primitives'
import { CartDrawer } from '../cart/CartDrawer'
import { CoffeeFlowBackground } from '../common/CoffeeFlow'
import { FlyingSnacksBackground } from '../common/FlyingSnacksBackground'
import { FREE_DELIVERY_THRESHOLD, formatCurrency } from '../../utils/currency'

const desktopLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Cafe', to: '/gallery' },
  { label: 'Bulk order', to: '/bulk-order' },
  { label: 'Contact', to: '/contact' },
]

const mobileBottomLinks = [
  { label: 'Home', to: '/', Icon: House },
  { label: 'Menu', to: '/menu', Icon: Coffee },
  { label: 'Bulk order', to: '/bulk-order', Icon: Utensils },
  { label: 'Gallery', to: '/gallery', Icon: Images },
  { label: 'Contact', to: '/contact', Icon: MapPin },
]

const currentYear = new Date().getFullYear()

function isCurrentLink(to, location) {
  if (to.includes('#')) return location.pathname === '/' && location.hash === to.slice(1)
  return location.pathname === to && !(to === '/' && location.hash)
}

export function SiteLayout({ notify }) {
  const { totalItems, settings } = useShop()
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <div className="relative isolate min-h-screen bg-cream text-coffee">
      <FlyingSnacksBackground />
      {!isHome && <CoffeeFlowBackground />}
      <div className="relative">
        {!isHome && (
          <div className="bg-espresso px-4 py-2 text-center text-[9px] font-bold tracking-[0.12em] text-cream sm:text-[10px]">
            FREE LOCAL DELIVERY ON ORDERS OVER {formatCurrency(FREE_DELIVERY_THRESHOLD, 0)}
          </div>
        )}

        <header className="sticky top-0 z-40 border-b border-coffee/10 bg-cream shadow-[0_8px_30px_-24px_rgba(59,33,24,.45)]">
          <div className="mx-auto flex h-[68px] max-w-[84rem] items-center justify-between gap-2 px-3 sm:h-[84px] sm:px-8">
            <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label={`${settings.shopName} home`}>
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-espresso text-caramel shadow-sm sm:h-10 sm:w-10">
                <Coffee size={18} />
                {settings.logo && (
                  <img
                    src={settings.logo}
                    alt=""
                    onError={(event) => {
                      event.currentTarget.hidden = true
                    }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
              </span>
              <span className="min-w-0 leading-none">
                <span className="block truncate text-base font-extrabold tracking-tight text-espresso sm:text-xl">
                  {settings.shopName}
                </span>
                <span className="mt-1 hidden text-[9px] font-semibold tracking-[0.2em] text-coffee/55 uppercase sm:block">
                  Coffee · snacks · company
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-0.5 rounded-full border border-coffee/10 bg-white/80 p-1.5 shadow-sm lg:flex" aria-label="Main navigation">
              {desktopLinks.map(({ label, to }) => (
                <Link
                  key={label}
                  to={to}
                  aria-current={isCurrentLink(to, location) ? 'page' : undefined}
                  className={`rounded-full px-3.5 py-2.5 text-xs font-bold transition-all duration-200 ${
                    isCurrentLink(to, location) ? 'bg-espresso text-cream shadow-sm' : 'text-coffee/70 hover:bg-beige hover:text-espresso'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-coffee/10 bg-white text-espresso shadow-sm transition-all hover:-translate-y-0.5 hover:border-caramel/50 hover:shadow-md sm:h-11 sm:w-11"
                aria-label={`Shopping cart, ${totalItems} items`}
                aria-expanded={cartOpen}
                aria-controls="cart-drawer"
              >
                <ShoppingBag size={18} />
                {totalItems > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-caramel px-1 text-[10px] font-bold text-white">
                    {totalItems}
                  </span>
                )}
              </button>
              <Button to="/bulk-order" className="min-h-9 rounded-xl px-3 py-1.5 text-xs whitespace-nowrap sm:min-h-11 sm:px-4 sm:py-2">
                Bulk order <ArrowRight size={14} />
              </Button>
            </div>
          </div>
        </header>

        <main>
          <Outlet context={{ notify }} />
        </main>

        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

        <footer className={`${isHome ? 'mt-0' : 'mt-6'} relative z-30 bg-espresso pb-20 text-cream lg:pb-0`}>
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <Link to="/" className="text-xl font-extrabold tracking-tight">{settings.shopName}</Link>
              <p className="mt-3 max-w-sm text-sm leading-6 text-cream/65">
                Thoughtful coffee, freshly made snacks, and a welcoming table in the neighborhood.
              </p>
              <div className="mt-4 flex gap-2">
                <a
                  href={settings.instagram}
                  aria-label="Follow Brew & Bean on Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-espresso transition-colors hover:bg-caramel hover:text-white"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Camera size={16} />
                </a>
                <a
                  href={settings.facebook}
                  aria-label="Follow Brew & Bean on Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-espresso transition-colors hover:bg-caramel hover:text-white"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span aria-hidden="true" className="text-sm font-extrabold">f</span>
                </a>
              </div>
            </div>
            <div>
              <p className="mb-4 text-[10px] font-bold tracking-[0.18em] text-caramel uppercase">Explore</p>
              <div className="grid grid-cols-2 gap-x-5 gap-y-3 text-sm text-cream/70">
                {[
                  ['Menu', '/menu'],
                  ['Our story', '/about'],
                  ['Offers', '/offers'],
                  ['Bulk order', '/bulk-order'],
                  ['Cafe gallery', '/gallery'],
                  ['Contact', '/contact'],
                ].map(([text, to]) => (
                  <Link key={to} to={to} className="hover:text-cream">{text}</Link>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-4 text-[10px] font-bold tracking-[0.18em] text-caramel uppercase">Find us</p>
              <p className="text-sm leading-6 text-cream/70">
                {settings.address}
                <br />
                {settings.hours}
              </p>
              <a className="mt-3 inline-block text-sm text-caramel hover:text-cream" href={`mailto:${settings.email}`}>{settings.email}</a>
              <a className="mt-1 block text-sm text-cream/70 hover:text-cream" href={`tel:${settings.phone}`}>{settings.phone}</a>
            </div>
          </div>
          <div className="border-t border-cream/10 px-5 py-4 text-center text-[10px] text-cream/45">
            © {currentYear} {settings.shopName}. Made for good company.
          </div>
        </footer>

        {/* Always-visible bottom navigation bar on mobile */}
        <nav
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-coffee/10 bg-[#fffaf4]/95 px-1.5 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-10px_28px_-14px_rgba(36,20,15,0.28)] backdrop-blur-xl lg:hidden"
        >
          {mobileBottomLinks.map(({ label, to, Icon }) => {
            const active = isCurrentLink(to, location)
            return (
              <Link
                key={to}
                to={to}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-bold transition-colors ${
                  active ? 'bg-espresso text-cream shadow-sm' : 'text-coffee/70 hover:bg-beige hover:text-espresso'
                }`}
              >
                <Icon size={17} strokeWidth={1.9} aria-hidden="true" />
                <span className="whitespace-nowrap">{label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}

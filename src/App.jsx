import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ShopProvider } from './context/ShopContext'
import { SiteLayout } from './components/layout/SiteLayout'
import { Toast } from './components/common/Primitives'
import {
  AboutPage, BulkOrderPage, CartPage, CheckoutPage, ConfirmationPage, ContactPage, GalleryPage,
  MenuPage, OffersPage, OrdersPage, ProductPage, ReservationPage,
} from './pages/customer/CustomerPages'
import { HomePage } from './pages/customer/HomePage'
import {
  AdminDashboard, AdminLayout, CategoryManagement, OfferManagement, OrderManagement,
  ProductManagement, ReservationManagement, ReviewManagement, SettingsManagement,
} from './pages/admin/AdminPages'

const titles = {
  '/': 'Coffee Makes Everything Better | Brew & Bean',
  '/about': 'Our Story | Brew & Bean',
  '/menu': 'Coffee & More | Brew & Bean',
  '/offers': 'Offers | Brew & Bean',
  '/gallery': 'Our Cafe | Brew & Bean',
  '/contact': 'Visit Us | Brew & Bean',
  '/bulk-order': 'Bulk Snack Orders | Brew & Bean',
  '/reserve': 'Reserve a Table | Brew & Bean',
  '/cart': 'Your Bag | Brew & Bean',
  '/checkout': 'Checkout | Brew & Bean',
  '/orders': 'Order History | Brew & Bean',
  '/admin': 'Local Demo Admin | Brew & Bean',
}

function NotFound() {
  return <section className="mx-auto max-w-3xl px-5 py-24 text-center"><p className="text-xs tracking-[.2em] text-caramel uppercase">A little detour</p><h1 className="mt-3 font-display text-5xl text-espresso">We can’t find that page.</h1><p className="mt-4 text-sm text-coffee/65">Let’s get you back to something good.</p><a href="/" className="mt-7 inline-flex rounded-full bg-espresso px-6 py-3 text-sm text-cream">Back home</a></section>
}

function AppRoutes({ notify, toast, clearToast }) {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  useEffect(() => {
    const path = location.pathname
    document.title = titles[path] || (path.startsWith('/product/') ? 'A Good Cup | Brew & Bean' : 'Brew & Bean')
    const scrollToPage = () => {
      const target = location.hash && document.getElementById(location.hash.slice(1))
      if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
      else window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
    }
    const timer = window.setTimeout(scrollToPage, location.hash ? 240 : 0)
    return () => window.clearTimeout(timer)
  }, [location.pathname, location.hash, reduceMotion])
  return <>
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} initial={reduceMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .2 }}>
        <Routes location={location}>
          <Route element={<SiteLayout notify={notify} />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/confirmation/:id" element={<ConfirmationPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/reserve" element={<ReservationPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/bulk-order" element={<BulkOrderPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="/admin" element={<AdminLayout notify={notify} />}>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<ProductManagement />} />
            <Route path="categories" element={<CategoryManagement />} />
            <Route path="orders" element={<OrderManagement />} />
            <Route path="reservations" element={<ReservationManagement />} />
            <Route path="offers" element={<OfferManagement />} />
            <Route path="reviews" element={<ReviewManagement />} />
            <Route path="settings" element={<SettingsManagement />} />
          </Route>
        </Routes>
      </motion.div>
    </AnimatePresence>
    <AnimatePresence>{toast && <Toast key={toast.id} toast={toast.message} onClose={clearToast} />}</AnimatePresence>
  </>
}

export default function App() {
  const [toast, setToast] = useState(null)
  const notify = useCallback((message) => setToast({ id: Date.now(), message }), [])
  const clearToast = useCallback(() => setToast(null), [])
  useEffect(() => {
    const onStorageError = () => notify('Could not save changes in this browser. Check available storage and privacy settings.')
    window.addEventListener('brew-bean-storage-error', onStorageError)
    return () => window.removeEventListener('brew-bean-storage-error', onStorageError)
  }, [notify])
  return <ShopProvider><AppRoutes notify={notify} toast={toast} clearToast={clearToast} /></ShopProvider>
}

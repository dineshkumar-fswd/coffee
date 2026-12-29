import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react'
import { useShop } from '../../context/useShop'
import { Button, ProductImage, QuantitySelector } from '../common/Primitives'
import { formatCurrency } from '../../utils/currency'

export function CartDrawer({ open, onClose }) {
  const { cart, subtotal, updateCartQuantity, removeFromCart } = useShop()
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!open) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open, onClose])

  return <AnimatePresence>
    {open && <>
      <motion.button type="button" aria-label="Close cart" onClick={onClose}
        initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 cursor-default bg-espresso/45" />
      <motion.aside id="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-heading"
        initial={reduced ? false : { x: '100%' }} animate={{ x: 0 }} exit={reduced ? undefined : { x: '100%' }}
        transition={{ duration: reduced ? 0 : .25, ease: 'easeOut' }}
        className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-md flex-col bg-cream shadow-2xl">
        <div className="flex items-center justify-between border-b border-coffee/10 px-5 py-5">
          <div><p className="text-[10px] tracking-[.2em] text-caramel uppercase">Your little bag</p><h2 id="cart-drawer-heading" className="mt-1 font-display text-3xl text-espresso">A good choice.</h2></div>
          <button onClick={onClose} aria-label="Close cart" className="rounded-full p-2 hover:bg-beige"><X size={20} /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-5">
          {cart.length ? <div className="divide-y divide-coffee/10">{cart.map((item) => <article key={item.key} className="flex gap-3 py-5">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-beige"><ProductImage image={item.image} alt={item.name} /></div>
            <div className="min-w-0 flex-1"><div className="flex justify-between gap-2"><h3 className="truncate font-display text-xl text-espresso">{item.name}</h3><button onClick={() => removeFromCart(item.key)} aria-label={`Remove ${item.name}`} className="text-coffee/45 hover:text-red-700"><Trash2 size={15} /></button></div>
              <p className="mt-1 truncate text-[11px] text-coffee/55">{[item.size, item.temperature, ...(item.extras || [])].filter(Boolean).join(' · ')}</p>
              <div className="mt-3 flex items-center justify-between"><QuantitySelector value={item.quantity} onChange={(value) => updateCartQuantity(item.key, value)} /><span className="text-sm font-semibold">{formatCurrency(item.price * item.quantity)}</span></div>
            </div>
          </article>)}</div> : <div className="flex h-full flex-col items-center justify-center text-center"><span className="flex h-14 w-14 items-center justify-center rounded-full bg-beige"><ShoppingBag size={22} /></span><h3 className="mt-5 font-display text-2xl text-espresso">Your bag is waiting.</h3><p className="mt-2 max-w-xs text-sm text-coffee/60">Find a little something to make today taste better.</p><Button to="/menu" variant="outline" className="mt-5" onClick={onClose}>Explore the menu</Button></div>}
        </div>
        {cart.length > 0 && <div className="border-t border-coffee/10 bg-white px-5 py-5"><div className="flex justify-between text-sm"><span className="text-coffee/65">Subtotal</span><span className="font-semibold">{formatCurrency(subtotal)}</span></div><p className="mt-1 text-[11px] text-coffee/50">Delivery and discounts are calculated at checkout.</p><Button to="/cart" onClick={onClose} className="mt-4 w-full">View your bag <ArrowRight size={15} /></Button><Link to="/checkout" onClick={onClose} className="mt-3 block text-center text-xs text-coffee/55 hover:text-caramel">Go straight to checkout</Link></div>}
      </motion.aside>
    </>}
  </AnimatePresence>
}

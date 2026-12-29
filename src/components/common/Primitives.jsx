import { useEffect } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Minus, Plus, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { photoUrl } from '../../data/seed'
import { formatCurrency } from '../../utils/currency'

const fallbackImage = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="a" x2="1" y2="1"><stop stop-color="#e3e8de"/><stop offset="1" stop-color="#b5c2b0"/></linearGradient></defs><path fill="url(#a)" d="M0 0h800v600H0z"/><path fill="#17241f" d="M260 270h230v150a60 60 0 0 1-60 60h-110a60 60 0 0 1-60-60z"/><path fill="none" stroke="#17241f" stroke-width="28" d="M490 300h60a55 55 0 0 1 0 110h-60"/><path fill="none" stroke="#f6f3ea" stroke-linecap="round" stroke-width="16" d="M330 220c-30-35 25-50 0-90m80 90c-30-35 25-50 0-90"/></svg>',
)}`

export function Button({ children, to, variant = 'dark', className = '', onClick, type = 'button', ...props }) {
  const styles = variant === 'light' ? 'bg-cream text-espresso hover:bg-white'
    : variant === 'outline' ? 'border border-coffee/20 bg-transparent text-coffee hover:border-caramel hover:bg-beige/40'
      : variant === 'caramel' ? 'bg-caramel text-white hover:bg-caramel/85'
        : 'bg-espresso text-cream hover:bg-coffee'
  const classes = `group relative isolate inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-2xl px-6 py-3 text-sm font-semibold tracking-wide shadow-sm shadow-espresso/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-espresso/15 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel disabled:pointer-events-none disabled:opacity-50 ${styles} ${className}`
  const content = <><span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 z-0 w-1/3 -skew-x-12 bg-white/20 transition-transform duration-700 group-hover:translate-x-[440%]" /><span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span></>
  return to ? <Link to={to} className={classes} {...props}>{content}</Link>
    : <button type={type} onClick={onClick} className={classes} {...props}>{content}</button>
}

export function SectionHeading({ eyebrow, title, text, centered = false, className = '' }) {
  return <div className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
    {eyebrow && <p className="mb-3 text-xs font-semibold tracking-[0.24em] text-caramel uppercase">{eyebrow}</p>}
    <h2 className="font-display text-4xl leading-[1.05] text-espresso sm:text-5xl">{title}</h2>
    {text && <p className="mt-4 text-base leading-7 text-coffee/70">{text}</p>}
  </div>
}

export function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.55, delay, ease: 'easeOut' }}>{children}</motion.div>
}

export function ProductImage({ image, alt, className = '' }) {
  return <img src={photoUrl(image || 'photo-1495474472287-4d71bcdd2085')}
    onError={(event) => {
      if (event.currentTarget.dataset.fallback) event.currentTarget.style.visibility = 'hidden'
      else {
        event.currentTarget.dataset.fallback = 'true'
        event.currentTarget.src = fallbackImage
      }
    }} alt={alt} loading="lazy" className={`h-full w-full object-cover ${className}`} />
}

export function ProductCard({ product, onAdd }) {
  const reduced = useReducedMotion()
  return <motion.article whileHover={reduced ? undefined : { y: -5 }}
    className="group overflow-hidden rounded-[1.75rem] border border-coffee/8 bg-white shadow-[0_20px_55px_-36px_rgba(23,36,31,.45)] transition-shadow duration-300 hover:shadow-[0_24px_60px_-34px_rgba(23,36,31,.5)]">
    <Link to={`/product/${product.id}`} className="relative block aspect-[4/3] overflow-hidden bg-beige" aria-label={`View ${product.name}`}>
      <ProductImage image={product.image} alt={product.name} className="transition duration-700 group-hover:scale-105" />
      {product.featured && <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-[10px] font-semibold tracking-widest text-coffee uppercase">Bestseller</span>}
    </Link>
    <div className="p-5">
      <div className="mb-2 flex items-start justify-between gap-3">
        <div><p className="text-[10px] font-semibold tracking-[0.18em] text-caramel uppercase">{product.category}</p>
          <Link to={`/product/${product.id}`} className="mt-1 block font-display text-2xl text-espresso hover:text-caramel">{product.name}</Link></div>
        <span className="pt-1 text-sm font-semibold text-espresso">{formatCurrency(product.price)}</span>
      </div>
      <p className="min-h-10 text-sm leading-5 text-coffee/65">{product.description}</p>
      <Link to={`/product/${product.id}`} className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-coffee/70 hover:text-caramel">View details <ArrowUpRight size={13} /></Link>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-coffee/60">★ {product.rating} <span className="ml-1">· loved locally</span></span>
        <button disabled={!product.available} onClick={() => onAdd(product)} className="flex h-10 w-10 items-center justify-center rounded-full bg-beige text-espresso transition hover:bg-caramel disabled:opacity-40" aria-label={`Add ${product.name} to cart`}><Plus size={18} /></button>
      </div>
    </div>
  </motion.article>
}

export function QuantitySelector({ value, onChange, label = 'Quantity' }) {
  return <div className="inline-flex items-center gap-3 rounded-full border border-coffee/15 px-2 py-1" aria-label={label}>
    <button type="button" onClick={() => onChange(Math.max(1, value - 1))} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-beige" aria-label="Decrease quantity"><Minus size={15} /></button>
    <span className="min-w-4 text-center text-sm font-medium">{value}</span>
    <button type="button" onClick={() => onChange(value + 1)} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-beige" aria-label="Increase quantity"><Plus size={15} /></button>
  </div>
}

export function EmptyState({ title, text, action, to }) {
  return <div className="rounded-3xl border border-dashed border-coffee/20 bg-white/55 px-6 py-16 text-center">
    <p className="font-display text-3xl text-espresso">{title}</p><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-coffee/65">{text}</p>
    {action && <Button to={to || '/menu'} variant="outline" className="mt-6">{action}<ArrowRight size={15} /></Button>}
  </div>
}

export function Toast({ toast, onClose }) {
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(onClose, 3200)
    return () => window.clearTimeout(timer)
  }, [toast, onClose])
  if (!toast) return null
  return <motion.div initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
    role="status" className="fixed bottom-5 left-1/2 z-[100] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center justify-between gap-4 rounded-2xl bg-espresso px-5 py-4 text-sm text-cream shadow-2xl">
    <span>{toast}</span><button onClick={onClose} aria-label="Dismiss notification"><X size={16} /></button>
  </motion.div>
}

export function Field({ label, className = '', as = 'input', ...props }) {
  const id = props.id || props.name || label.toLowerCase().replace(/\s/g, '-')
  const Control = as === 'textarea' ? 'textarea' : 'input'
  return <label htmlFor={id} className={`block text-sm font-medium text-coffee ${className}`}>
    {label}
    <Control {...props} id={id} className={`mt-2 w-full rounded-xl border border-coffee/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-caramel ${Control === 'textarea' ? 'min-h-28' : ''}`} />
  </label>
}

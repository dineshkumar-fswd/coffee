import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useOutletContext, useParams, useSearchParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Clock3, Coffee, MapPin, Plus, Search, ShoppingBag, Sparkles, Star, Trash2 } from 'lucide-react'
import { useShop } from '../../context/useShop'
import { photoUrl } from '../../data/seed'
import { getDiscount } from '../../utils/pricing'
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD, OPTION_PRICE, formatCurrency } from '../../utils/currency'
import { Button, EmptyState, Field, ProductCard, ProductImage, QuantitySelector, Reveal, SectionHeading } from '../../components/common/Primitives'

const galleryPhotos = [
  ['photo-1442512595331-e89e73853f31', 'Morning coffee on the bar'],
  ['photo-1568901346375-23c9450c58cd', 'A house burger with crisp lettuce'],
  ['photo-1554118811-1e0d58224f24', 'The warm cafe interior'],
  ['photo-1473093295043-cdd812d0e601', 'Fresh pesto pasta'],
  ['photo-1501339847302-ac426a4a7cbb', 'Friends gathering at the cafe'],
  ['photo-1544787219-7f47ccb76574', 'A freshly steeped pot of tea'],
]

function useNotify() {
  return useOutletContext()?.notify || (() => {})
}

function validatePhone(event) {
  event.currentTarget.setCustomValidity(
    /^[+0-9(). -]{7,20}$/.test(event.currentTarget.value) ? '' : 'Enter a valid phone number.',
  )
}

function PageIntro({ eyebrow, title, text }) {
  return <section className="border-b border-coffee/8 bg-gradient-to-b from-beige/65 to-cream/30 px-4 py-8 sm:px-8 sm:py-12"><div className="mx-auto max-w-7xl"><p className="text-[10px] font-extrabold tracking-[0.22em] text-caramel uppercase sm:text-xs">{eyebrow}</p><h1 className="mt-2 max-w-3xl font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-espresso sm:text-5xl">{title}</h1>{text && <p className="mt-3 max-w-2xl text-sm leading-6 text-coffee/70 sm:text-base sm:leading-7">{text}</p>}</div></section>
}

export function HomePage() {
  const { products, reviews, offers, addToCart, settings } = useShop()
  const notify = useNotify()
  const reduceMotion = useReducedMotion()
  const featured = products.filter((product) => product.available && product.featured).slice(0, 6)
  const featuredTrack = useRef(null)
  const testimonials = reviews.filter((review) => review.approved).slice(0, 3)
  const special = products.find((product) => product.id === 'p-3' && product.available) || products.find((product) => product.available)
  const comfortFood = products.filter((product) => product.available && ['Burgers', 'Pasta', 'Maggi'].includes(product.category))
  const categoryTiles = [
    { category: 'Latte', title: 'Coffee, your way', subtitle: 'Slow mornings start here.' },
    { category: 'Tea', title: 'A softer steep', subtitle: 'Chai, matcha, and more.' },
    { category: 'Burgers', title: 'Big, juicy, lovely', subtitle: 'Meet your new lunch favorite.' },
    { category: 'Pasta', title: 'Pasta & a pause', subtitle: 'Comfort in every forkful.' },
    { category: 'Maggi', title: 'Noodle o’clock', subtitle: 'A little nostalgic, extra cozy.' },
  ].map((tile) => ({ ...tile, product: products.find((product) => product.category === tile.category && product.available) }))
    .filter((tile) => tile.product)
  const googleReviewsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${settings.shopName} ${settings.address}`)}`
  const scrollFeatured = (direction) => {
    const track = featuredTrack.current
    if (!track) return
    const firstCard = track.querySelector('[data-carousel-card]')
    const distance = firstCard ? firstCard.getBoundingClientRect().width + 20 : track.clientWidth * 0.8
    track.scrollBy({ left: distance * direction, behavior: reduceMotion ? 'auto' : 'smooth' })
  }
  return <div>
    <section className="relative isolate min-h-[650px] overflow-hidden bg-espresso text-cream sm:min-h-[710px]">
      <img src={photoUrl('photo-1442512595331-e89e73853f31', 2000)} alt="A freshly brewed cup in the morning light" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" onError={(e) => { e.currentTarget.style.display = 'none' }} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/95 via-espresso/68 to-espresso/10" />
      <motion.div initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.75 }} className="mx-auto flex min-h-[650px] max-w-7xl items-center px-5 py-20 sm:min-h-[710px] sm:px-8">
        <div className="max-w-2xl">
          <p className="mb-5 flex items-center gap-2 text-xs tracking-[0.24em] text-caramel uppercase"><Sparkles size={15} /> Specialty coffee, made slowly</p>
          <h1 className="font-display text-6xl leading-[.94] text-cream sm:text-8xl">Every cup<br /><em className="font-medium text-caramel">tells a story.</em></h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-cream/75 sm:text-lg">Thoughtfully sourced beans. Patient hands. A welcoming little corner made for the moments that matter.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Button to="/menu" variant="caramel">Order now <ArrowRight size={16} /></Button><Button to="/about" variant="light">Our story</Button></div>
          <div className="mt-12 flex items-center gap-3 text-xs text-cream/70"><div className="flex -space-x-2">{['Maya', 'Daniel', 'Amara'].map((name, i) => <span key={name} className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-espresso text-[9px] font-semibold text-espresso ${['bg-beige', 'bg-caramel', 'bg-cream'][i]}`}>{name[0]}</span>)}</div><span><strong className="text-cream">Loved around the block</strong><br />4.9 average from our regulars</span></div>
        </div>
        <a href="#best-sellers" className="absolute bottom-8 right-8 hidden items-center gap-2 text-[10px] tracking-widest text-cream/70 uppercase sm:flex">Scroll to explore <ArrowDown size={14} /></a>
      </motion.div>
    </section>

    <section className="border-b border-coffee/10 bg-white/75">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-5 py-6 sm:grid-cols-3 sm:px-8">
        {[['01', 'Coffee, brewed fresh', 'Thoughtful beans, every single cup.'], ['02', 'Comfort food, made lovely', 'A proper bite for every kind of day.'], ['03', 'A seat saved for you', 'Drop by, slow down, stay a while.']].map(([number, title, text]) =>
          <div key={number} className="flex items-start gap-4 px-1 py-2 sm:px-3">
            <span className="font-display text-2xl text-caramel">{number}</span>
            <div><h2 className="text-sm font-semibold text-espresso">{title}</h2><p className="mt-1 text-xs leading-5 text-coffee/60">{text}</p></div>
          </div>,
        )}
      </div>
    </section>

    <section id="best-sellers" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <SectionHeading eyebrow="The daily pour" title="Coffee worth slowing down for." text="House-made favorites, pulled to order and finished with a little extra care." />
        <div className="flex items-center gap-3">
          <Button to="/menu?category=Latte" variant="outline">Explore coffee <ArrowRight size={15} /></Button>
          <button type="button" onClick={() => scrollFeatured(-1)} disabled={featured.length < 2} aria-label="Previous coffee favorites" className="flex h-11 w-11 items-center justify-center rounded-xl border border-coffee/15 bg-white text-espresso shadow-sm transition-all hover:-translate-y-0.5 hover:border-caramel hover:bg-beige disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={19} /></button>
          <button type="button" onClick={() => scrollFeatured(1)} disabled={featured.length < 2} aria-label="Next coffee favorites" className="flex h-11 w-11 items-center justify-center rounded-xl bg-espresso text-cream shadow-sm transition-all hover:-translate-y-0.5 hover:bg-coffee disabled:cursor-not-allowed disabled:opacity-40"><ChevronRight size={19} /></button>
        </div>
      </Reveal>
      <div ref={featuredTrack} role="region" aria-label="Coffee favorites" aria-roledescription="carousel" className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-5 pt-2 scroll-smooth sm:-mx-8 sm:px-8">
        {featured.map((product, index) => <Reveal key={product.id} delay={index * .05} className="w-[86%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.333px)]">
          <div data-carousel-card className="h-full"><ProductCard product={product} onAdd={(item) => { addToCart(item); notify(`${item.name} added to your bag`) }} /></div>
        </Reveal>)}
      </div>
    </section>

    {special && <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
      <Reveal>
        <div className="grid grid-cols-1 overflow-hidden rounded-[2.25rem] border border-coffee/10 bg-white shadow-soft md:grid-cols-[1.05fr_.95fr]">
          <div className="relative min-h-[340px] overflow-hidden bg-beige md:min-h-[480px]">
            <ProductImage image={special.image} alt={special.name} className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105" />
            <span className="absolute left-5 top-5 rounded-xl bg-cream/95 px-4 py-2 text-[10px] font-semibold tracking-[.18em] text-coffee uppercase">A neighborhood favorite</span>
          </div>
          <div className="flex flex-col justify-center bg-beige/55 px-7 py-12 sm:px-14 sm:py-16">
            <p className="text-xs font-semibold tracking-[0.2em] text-caramel uppercase">Today's little special</p>
            <h2 className="mt-4 font-display text-5xl text-espresso">{special.name}</h2>
            <p className="mt-4 max-w-md leading-7 text-coffee/70">{special.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <span className="font-display text-3xl text-espresso">{formatCurrency(special.price)}</span>
              <Button variant="dark" onClick={() => { addToCart(special); notify(`${special.name} added to your bag`) }}>Add to bag <Plus size={15} /></Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>}

    <section className="overflow-hidden bg-espresso py-20 text-cream sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <SectionHeading eyebrow="Not just a coffee stop" title="Come hungry. Leave happy." text="Burgers, pasta, and a little bowl of nostalgic comfort—made for long lunches and late-afternoon cravings." className="[&_h2]:text-cream [&_p:last-child]:text-cream/65" />
          <Button to="/menu?category=Burgers" variant="caramel">Explore the food menu <ArrowRight size={15} /></Button>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {comfortFood.map((product, index) => <Reveal key={product.id} delay={index * .08}><ProductCard product={product} onAdd={(item) => { addToCart(item); notify(`${item.name} added to your bag`) }} /></Reveal>)}
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <SectionHeading eyebrow="A little something for everyone" title="Pick your kind of happy." text="From the first espresso to the last forkful, find a new favorite on the menu." />
        <Button to="/menu" variant="outline">See everything <ArrowUpRight size={15} /></Button>
      </Reveal>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {categoryTiles.map((tile, index) => <Reveal key={tile.category} delay={index * .05}>
          <Link to={`/menu?category=${encodeURIComponent(tile.category)}`} className="group relative block aspect-[.82] overflow-hidden rounded-[1.5rem] bg-espresso text-cream shadow-soft sm:aspect-[.72]">
            <ProductImage image={tile.product.image} alt={tile.product.name} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-espresso/95 via-espresso/15 to-transparent transition-opacity duration-300 group-hover:from-espresso/85" />
            <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
              <span className="text-[9px] font-semibold tracking-[.18em] text-caramel uppercase">{tile.category}</span>
              <span className="mt-1 block font-display text-xl leading-tight sm:text-2xl">{tile.title}</span>
              <span className="mt-2 block text-[11px] text-cream/70">{tile.subtitle}</span>
            </span>
          </Link>
        </Reveal>)}
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid grid-cols-1 gap-7 rounded-[2.25rem] border border-coffee/10 bg-white p-5 shadow-soft sm:p-8 lg:grid-cols-[.75fr_1.25fr] lg:p-10">
        <Reveal className="flex flex-col justify-between rounded-[1.75rem] bg-espresso p-7 text-cream sm:p-9">
          <div>
            <p className="text-xs font-semibold tracking-[.2em] text-caramel uppercase">Kind words, warm cups</p>
            <h2 className="mt-4 font-display text-4xl">A little love from our neighbors.</h2>
            <p className="mt-4 text-sm leading-6 text-cream/65">Good coffee brings people together. We’re grateful for every visit, kind word, and shared table.</p>
          </div>
          <div className="mt-8">
            <div className="flex gap-1 text-caramel" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={16} fill="currentColor" />)}</div>
            <a href={googleReviewsUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cream px-5 py-3 text-xs font-semibold text-espresso transition hover:-translate-y-0.5 hover:bg-white">
              Find us on Google <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {testimonials.length ? testimonials.slice(0, 2).map((review, index) =>
            <Reveal key={review.id} delay={index * .08}>
              <article className="flex h-full flex-col justify-between rounded-[1.5rem] bg-cream p-6 transition duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-7">
                <div>
                  <div className="flex gap-1 text-caramel">{Array.from({ length: review.rating }, (_, i) => <Star key={i} size={13} fill="currentColor" />)}</div>
                  <p className="mt-5 font-display text-2xl leading-snug text-espresso">“{review.text}”</p>
                </div>
                <p className="mt-7 flex items-center gap-3 text-xs font-semibold tracking-wider text-coffee/65 uppercase"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-beige font-display text-lg text-coffee">{review.name[0]}</span>{review.name}</p>
              </article>
            </Reveal>,
          ) : <div className="col-span-full flex min-h-52 items-center justify-center rounded-[1.5rem] bg-cream p-8 text-center text-sm text-coffee/65">We’re looking forward to hearing what you think.</div>}
        </div>
      </div>
    </section>

    <section className="bg-beige/65 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <SectionHeading eyebrow="A little something extra" title="Good things are brewing." text="Seasonal sips, sweet treats, and reasons to bring a friend." />
          <Button to="/offers" variant="outline">All our offers <ArrowRight size={15} /></Button>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {offers.filter((offer) => offer.active).slice(0, 3).map((offer, index) =>
            <Reveal key={offer.id} delay={index * .06}>
              <motion.article whileHover={reduceMotion ? undefined : { y: -5 }} className={`h-full overflow-hidden rounded-[1.75rem] p-7 shadow-soft transition-shadow hover:shadow-xl ${index === 1 ? 'bg-espresso text-cream' : 'bg-cream text-espresso'}`}>
                <span className={`inline-flex rounded-lg px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase ${index === 1 ? 'bg-caramel text-white' : 'bg-caramel/20 text-coffee'}`}>{offer.type === 'bogo' ? 'Buy 1, get 1' : `${offer.discount}% off`}</span>
                <h3 className="mt-6 font-display text-3xl">{offer.title}</h3>
                <p className={`mt-2 text-sm leading-6 ${index === 1 ? 'text-cream/65' : 'text-coffee/65'}`}>{offer.description}</p>
                <p className={`mt-6 border-t pt-4 text-[10px] font-semibold tracking-[.18em] ${index === 1 ? 'border-cream/15 text-cream/55' : 'border-coffee/10 text-coffee/55'}`}>USE CODE <strong className="ml-1 text-caramel">{offer.code}</strong></p>
              </motion.article>
            </Reveal>,
          )}
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <div className="grid grid-cols-1 overflow-hidden rounded-[2.25rem] bg-beige/70 md:grid-cols-2">
          <div className="relative min-h-[330px] overflow-hidden sm:min-h-[430px]">
            <ProductImage image="photo-1559496417-e7f25cb247f3" alt="Freshly roasted coffee beans ready for brewing" className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105" />
            <div className="absolute bottom-5 left-5 rounded-2xl bg-cream/95 px-5 py-4 shadow-soft">
              <p className="font-display text-2xl text-espresso">Sourced with care</p>
              <p className="mt-1 text-xs text-coffee/65">Traceable lots. Thoughtful cups.</p>
            </div>
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-16">
            <p className="text-xs font-semibold tracking-[.2em] text-caramel uppercase">Good things take time</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-espresso sm:text-5xl">A little slower. A lot more delicious.</h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-coffee/70">We choose beans with a story, make every drink to order, and bring that same care to the food coming out of our kitchen. Take your time—there’s always room at the table.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/about" variant="dark">Our story <ArrowRight size={15} /></Button>
              <Button to="/reserve" variant="outline">Save me a seat</Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>

    <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
      <Reveal className="mb-9 flex flex-wrap items-end justify-between gap-5">
        <SectionHeading eyebrow="A window into our world" title="A few moments from our table." text="Coffee, comfort food, and the lovely people who make this place." />
        <Button to="/gallery" variant="outline">See the gallery <ArrowRight size={14} /></Button>
      </Reveal>
      <div className="grid auto-rows-[120px] grid-cols-2 gap-3 sm:auto-rows-[155px] sm:grid-cols-3 lg:auto-rows-[190px] lg:grid-cols-4">
        {galleryPhotos.map(([id, alt], index) =>
          <Reveal key={id} delay={index * .04} className={index === 0 || index === 4 ? 'row-span-2' : ''}>
            <Link to="/gallery" aria-label={`View gallery: ${alt}`} className="group relative block h-full min-h-[120px] overflow-hidden rounded-[1.4rem] bg-beige">
              <ProductImage image={id} alt={alt} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
            </Link>
          </Reveal>,
        )}
      </div>
    </section>

    <Newsletter />
  </div>
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const { setPreferences } = useShop()
  const notify = useNotify()
  const submit = (event) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return
    setPreferences((previous) => ({ ...previous, newsletter: [...new Set([...(previous.newsletter || []), email])] }))
    setEmail('')
    notify('You’re on the list. Your next good thing is on its way.')
  }
  return <section className="bg-espresso px-5 py-16 text-cream sm:px-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center"><div><p className="text-xs tracking-[0.2em] text-caramel uppercase">A good note, now and then</p><h2 className="mt-3 font-display text-4xl sm:text-5xl">A little coffee in your inbox.</h2><p className="mt-3 text-sm text-cream/60">New beans, neighborhood news, and the occasional treat.</p></div><form onSubmit={submit} className="flex w-full max-w-md gap-2"><label className="sr-only" htmlFor="newsletter-email">Email address</label><input required type="email" id="newsletter-email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="min-w-0 flex-1 rounded-full border border-cream/20 bg-white/5 px-5 py-3 text-sm text-cream outline-none placeholder:text-cream/45 focus:border-caramel" /><Button type="submit" variant="caramel" className="shrink-0 px-5">Join us</Button></form></div></section>
}

export function AboutPage() {
  return <div><PageIntro eyebrow="Our story" title="Coffee is better when it brings us together." text="A small neighborhood cafe built around good coffee, kind people, and the joy of taking your time." />
    <section className="mx-auto grid grid-cols-1 max-w-7xl gap-8 px-4 py-10 sm:px-8 md:grid-cols-2 md:items-center md:py-14"><div><SectionHeading eyebrow="Since 2016 · Brooklyn, New York" title="A little corner, made with a lot of heart." text="Brew & Bean began with a shared table, a hand-me-down espresso machine, and a belief that the everyday cup could be something special. Our doors opened on Willow Street in 2016. Since then, we've grown into a neighborhood gathering place, but never outgrown the feeling that everyone who walks in is a friend." /><p className="mt-4 text-sm leading-7 text-coffee/70 sm:text-base">Today, our small team brings the same curiosity to every origin, every recipe, and every hello across the counter.</p></div><ProductImage image="photo-1554118811-1e0d58224f24" alt="The welcoming Brew & Bean cafe" className="aspect-[4/3] rounded-[1.75rem] shadow-soft" /></section>
    <section className="bg-white/75 py-10 sm:py-14"><div className="mx-auto grid grid-cols-1 max-w-7xl gap-6 px-4 sm:px-8 md:grid-cols-2"><article className="rounded-3xl border border-coffee/10 bg-cream p-7 sm:p-9"><p className="text-[10px] font-extrabold tracking-[.2em] text-caramel uppercase">Our mission</p><h2 className="mt-3 font-display text-3xl font-extrabold text-espresso sm:text-4xl">Make room for a better daily ritual.</h2><p className="mt-3 text-sm leading-7 text-coffee/70 sm:text-base">We serve genuinely excellent coffee with a generous spirit: paying attention to growers, making time for craft, and giving our neighbors a place to feel at home.</p></article><article className="rounded-3xl bg-espresso p-7 text-cream shadow-soft sm:p-9"><p className="text-[10px] font-extrabold tracking-[.2em] text-caramel uppercase">Our vision</p><h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">A more thoughtful coffee culture.</h2><p className="mt-3 text-sm leading-7 text-cream/75 sm:text-base">One where every cup celebrates its origins, every person is welcomed, and the best moments are the ones we share without rushing.</p></article></div></section>
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14"><SectionHeading centered eyebrow="Our craft" title="From a good farm to your favorite cup" /><div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">{[['01 · Sourced with intention', 'We build long-term relationships with producers who care for their communities and the land.'], ['02 · Roasted for the season', 'Our coffee is roasted in small batches to honor the character of each harvest.'], ['03 · Prepared with patience', 'The baristas dial in each espresso by taste and brew filter coffee fresh to order.']].map(([title, text]) => <article key={title} className="rounded-2xl border border-coffee/10 bg-white/80 p-6 shadow-sm"><h3 className="font-display text-xl font-extrabold text-espresso sm:text-2xl">{title}</h3><p className="mt-2.5 text-sm leading-6 text-coffee/65">{text}</p></article>)}</div></section>
    <section className="mx-auto grid grid-cols-1 max-w-7xl gap-8 px-4 pb-10 sm:px-8 md:grid-cols-2 md:items-center"><ProductImage image="photo-1521017432531-fbd92d768814" alt="A calm corner of the cafe" className="aspect-[4/3] rounded-[1.75rem] shadow-soft" /><div><SectionHeading eyebrow="Our people & place" title="Come as you are. Stay a little." text="Our baristas are curious, thoughtful, and always happy to help you find your next favorite. Planning an event or office gathering? We also prepare fresh bulk coffee & snack spreads." /><div className="mt-6 flex flex-wrap gap-3"><Button to="/bulk-order">Plan a bulk order <ArrowRight size={15} /></Button><Button to="/menu" variant="outline">Explore menu</Button></div></div></section>
  </div>
}

export function MenuPage() {
  const { products, categories, addToCart } = useShop()
  const notify = useNotify()
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedCategory = searchParams.get('category')
  const category = requestedCategory && categories.includes(requestedCategory) ? requestedCategory : 'All'
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('popular')
  const shown = useMemo(() => products.filter((item) => item.available)
    .filter((item) => category === 'All' || item.category === category)
    .filter((item) => `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : b.popular - a.popular), [products, category, query, sort])
  return <div><PageIntro eyebrow="Our products" title="Coffee, snacks & favorites." text="Freshly brewed drinks and kitchen bites made throughout the day." />
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm"><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-coffee/45" /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search coffee, snacks, tea..." className="h-11 w-full rounded-full border border-coffee/15 bg-white pl-10 pr-4 text-sm outline-none focus:border-caramel" /></div>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort menu" className="h-11 shrink-0 rounded-full border border-coffee/15 bg-white px-4 text-sm font-medium text-espresso outline-none focus:border-caramel"><option value="popular">Most loved</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
      </div>
      <div className="product-carousel-track mt-4 flex gap-2 overflow-x-auto pb-1">{['All', ...categories].map((item) => <button key={item} type="button" onClick={() => setSearchParams((previous) => { const next = new URLSearchParams(previous); if (item === 'All') next.delete('category'); else next.set('category', item); return next })} className={`inline-flex h-9 shrink-0 items-center rounded-full px-4 text-xs font-bold transition ${category === item ? 'bg-espresso text-cream shadow-sm' : 'border border-coffee/12 bg-white text-coffee hover:bg-beige'}`}>{item}</button>)}</div>
      {shown.length ? <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">{shown.map((product) => <ProductCard key={product.id} product={product} onAdd={(item) => { addToCart(item); notify(`${item.name} added to your bag`) }} />)}</div> : <div className="mt-8"><EmptyState title="Nothing on the menu just yet" text="Try another search or choose a different category." action="Clear filters" to="/menu" /></div>}
    </section>
  </div>
}

export function ProductPage() {
  const { id } = useParams()
  const { products, addToCart } = useShop()
  const product = products.find((item) => item.id === id)
  const notify = useNotify()
  const [size, setSize] = useState('Regular')
  const [temperature, setTemperature] = useState('Hot')
  const [extras, setExtras] = useState([])
  const [quantity, setQuantity] = useState(1)
  const [instructions, setInstructions] = useState('')
  if (!product) return <section className="mx-auto max-w-7xl px-5 py-16"><EmptyState title="We couldn't find that cup" text="It may have moved off the menu." action="Back to menu" /></section>
  const foodProduct = ['Burgers', 'Pasta', 'Maggi', 'Snacks', 'Desserts'].includes(product.category)
  const extrasChoices = foodProduct ? ['Extra cheese', 'Jalapeños', 'Add avocado', 'House sauce'] : ['Oat milk', 'Vanilla', 'Extra espresso', 'Whipped cream']
  const sizeExtra = foodProduct ? 0 : { Small: 0, Regular: OPTION_PRICE, Large: OPTION_PRICE * 2 }[size]
  const extrasCost = extras.length * OPTION_PRICE
  const unitPrice = Number(product.price) + sizeExtra + extrasCost
  const add = () => { addToCart(product, { size: foodProduct ? '' : size, temperature: foodProduct ? '' : temperature, extras, instructions: instructions.trim(), quantity, price: unitPrice }); notify(`${product.name} added to your bag`) }
  return <section className="mx-auto grid grid-cols-1 max-w-7xl gap-8 px-4 py-8 sm:px-8 md:grid-cols-2 md:items-start md:py-12">
    <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-beige md:sticky md:top-28 md:aspect-[4/5]"><ProductImage image={product.image} alt={product.name} /></div>
    <div className="py-3"><Link to="/menu" className="text-xs text-coffee/60 hover:text-caramel">← Back to menu</Link><p className="mt-7 text-xs tracking-[.2em] text-caramel uppercase">{product.category}</p><h1 className="mt-2 font-display text-5xl text-espresso sm:text-6xl">{product.name}</h1><p className="mt-4 text-sm leading-7 text-coffee/65">{product.description}</p><p className="mt-5 font-display text-3xl text-espresso">{formatCurrency(unitPrice)}</p>
      {!foodProduct && <div className="mt-8 border-t border-coffee/10 pt-6"><p className="mb-3 text-sm font-semibold">Choose a size</p><div className="flex flex-wrap gap-2">{['Small', 'Regular', 'Large'].map((item) => <button key={item} onClick={() => setSize(item)} className={`rounded-xl px-5 py-2 text-sm transition ${size === item ? 'bg-espresso text-cream' : 'bg-white hover:bg-beige'}`}>{item}{item === 'Regular' ? ` +${formatCurrency(OPTION_PRICE)}` : item === 'Large' ? ` +${formatCurrency(OPTION_PRICE * 2)}` : ''}</button>)}</div></div>}
      {!foodProduct && <div className="mt-6"><p className="mb-3 text-sm font-semibold">Serve it</p><div className="flex gap-2">{['Hot', 'Cold'].map((item) => <button key={item} onClick={() => setTemperature(item)} className={`rounded-xl px-5 py-2 text-sm transition ${temperature === item ? 'bg-espresso text-cream' : 'bg-white hover:bg-beige'}`}>{item}</button>)}</div></div>}
      <div className="mt-6"><p className="mb-3 text-sm font-semibold">{foodProduct ? 'Add a little extra' : 'Make it yours'} <span className="font-normal text-coffee/50">· {formatCurrency(OPTION_PRICE)} each</span></p><div className="flex flex-wrap gap-x-5 gap-y-3">{extrasChoices.map((item) => <label key={item} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={extras.includes(item)} onChange={(e) => setExtras(e.target.checked ? [...extras, item] : extras.filter((x) => x !== item))} className="accent-caramel" />{item}</label>)}</div></div>
      <label className="mt-6 block text-sm font-semibold">{foodProduct ? 'A note for the kitchen' : 'A note for the barista'} <textarea value={instructions} onChange={(e) => setInstructions(e.target.value)} maxLength={120} placeholder="Anything we should know?" className="mt-2 min-h-24 w-full rounded-xl border border-coffee/15 bg-white px-4 py-3 text-sm font-normal outline-none focus:border-caramel" /></label>
      <div className="mt-7 flex flex-wrap items-center gap-4"><QuantitySelector value={quantity} onChange={setQuantity} /><Button onClick={add} className="flex-1">Add to bag · {formatCurrency(unitPrice * quantity)} <ShoppingBag size={16} /></Button></div>
    </div>
  </section>
}

export function CartPage() {
  const { cart, updateCartQuantity, removeFromCart, subtotal, offers, preferences, setPreferences } = useShop()
  const [coupon, setCoupon] = useState(preferences.coupon || '')
  const [message, setMessage] = useState('')
  const activeCoupon = offers.find((offer) => offer.active && offer.code.toLowerCase() === (preferences.coupon || '').trim().toLowerCase())
  const discount = getDiscount(cart, activeCoupon, subtotal)
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE
  const total = subtotal - discount + delivery
  const applyCoupon = (event) => {
    event.preventDefault()
    const offer = offers.find((item) => item.active && item.code.toLowerCase() === coupon.trim().toLowerCase())
    if (!offer) { setMessage('That code isn’t active. Please check and try again.'); return }
    setPreferences((previous) => ({ ...previous, coupon: offer.code }))
    setMessage(offer.type === 'bogo'
      ? 'Code applied. Add two drinks to your bag to get the lower-priced drink free.'
      : `${offer.code} applied — ${offer.discount}% off your subtotal.`)
  }
  return <div><PageIntro eyebrow="Your bag" title="A little joy is on its way." text="Take a moment to make sure everything is just right." />
    <section className="mx-auto grid grid-cols-1 max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1.4fr_.8fr]">
      <div>{cart.length === 0 ? <EmptyState title="Your bag is taking a coffee break" text="There’s nothing here yet. We know just the thing." action="Explore the menu" /> : <div className="divide-y divide-coffee/10 rounded-3xl bg-white px-5 sm:px-8">{cart.map((item) => <article key={item.key} className="flex gap-4 py-5">
        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-beige"><ProductImage image={item.image} alt={item.name} /></div>
        <div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-3"><div><h2 className="font-display text-2xl text-espresso">{item.name}</h2><p className="mt-1 text-xs text-coffee/55">{[item.size, item.temperature, ...(item.extras || [])].filter(Boolean).join(' · ')}</p>{item.instructions && <p className="mt-1 text-xs text-coffee/55">Note: {item.instructions}</p>}</div><button onClick={() => removeFromCart(item.key)} aria-label={`Remove ${item.name}`} className="text-coffee/40 hover:text-red-700"><Trash2 size={17} /></button></div><div className="mt-4 flex items-center justify-between"><QuantitySelector value={item.quantity} onChange={(value) => updateCartQuantity(item.key, value)} /><span className="text-sm font-semibold">{formatCurrency(item.price * item.quantity)}</span></div></div>
      </article>)}</div>}</div>
      <aside className="h-fit rounded-3xl bg-white p-6 sm:p-8"><h2 className="font-display text-3xl text-espresso">The little details</h2><div className="mt-6 flex justify-between text-sm"><span className="text-coffee/65">Subtotal</span><span>{formatCurrency(subtotal)}</span></div><div className="mt-3 flex justify-between text-sm"><span className="text-coffee/65">Discount</span><span className="text-green-800">−{formatCurrency(discount)}</span></div><div className="mt-3 flex justify-between text-sm"><span className="text-coffee/65">Local delivery</span><span>{delivery ? formatCurrency(delivery) : 'On us'}</span></div>
        <form onSubmit={applyCoupon} className="mt-5"><label htmlFor="coupon" className="text-xs font-medium">Have a little code?</label><div className="mt-2 flex gap-2"><input id="coupon" value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Enter code" className="min-w-0 flex-1 rounded-full border border-coffee/15 px-4 py-2 text-sm uppercase outline-none focus:border-caramel" /><button className="rounded-full bg-beige px-4 text-xs font-semibold hover:bg-caramel">Apply</button></div>{message && <p role="status" className="mt-2 text-xs text-coffee/65">{message}</p>}</form>
        <div className="mt-5 flex justify-between border-t border-coffee/10 pt-5 font-semibold"><span>Total</span><span>{formatCurrency(total)}</span></div>{subtotal > 0 && subtotal < FREE_DELIVERY_THRESHOLD && <p className="mt-2 text-xs text-coffee/55">Add {formatCurrency(FREE_DELIVERY_THRESHOLD - subtotal)} more for free local delivery.</p>}
        <Button to={cart.length ? '/checkout' : '/menu'} className="mt-6 w-full">{cart.length ? 'Continue to checkout' : 'Find your next favorite'} <ArrowRight size={16} /></Button><Button to="/menu" variant="outline" className="mt-3 w-full">Continue shopping</Button>
      </aside>
    </section>
  </div>
}

export function CheckoutPage() {
  const { cart, subtotal, offers, preferences, setOrders, setCart, setPreferences } = useShop()
  const navigate = useNavigate()
  const notify = useNotify()
  const [fulfillment, setFulfillment] = useState('Pickup')
  const [error, setError] = useState('')
  if (!cart.length) return <section className="mx-auto max-w-7xl px-5 py-16"><EmptyState title="Your bag is empty" text="Add something delicious before checking out." action="Browse the menu" /></section>
  const offer = offers.find((item) => item.active && item.code.toLowerCase() === (preferences.coupon || '').toLowerCase())
  const discount = getDiscount(cart, offer, subtotal)
  const delivery = fulfillment === 'Delivery' && subtotal < FREE_DELIVERY_THRESHOLD ? DELIVERY_FEE : 0
  const placeOrder = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (fulfillment === 'Delivery' && !String(data.get('address') || '').trim()) { setError('Please add a delivery address.'); return }
    const order = {
      id: `BB-${Date.now().toString().slice(-7)}`,
      customer: String(data.get('name')).trim(), email: String(data.get('email')).trim(),
      phone: String(data.get('phone')).trim(), fulfillment, address: String(data.get('address') || ''),
      payment: String(data.get('payment')), items: cart, subtotal, discount, delivery,
      total: subtotal - discount + delivery, status: 'Received', date: new Date().toISOString(),
    }
    setOrders((previous) => [order, ...previous])
    setCart([])
    setPreferences((previous) => ({ ...previous, coupon: '' }))
    notify('Order placed. We can’t wait to make it for you.')
    navigate(`/confirmation/${order.id}`)
  }
  return <div><PageIntro eyebrow="Almost there" title="Let’s make this a good one." text="Demo checkout only — no payment will be processed." />
    <form onSubmit={placeOrder} className="mx-auto grid grid-cols-1 max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1.2fr_.8fr]">
      <div className="space-y-6 rounded-3xl bg-white p-6 sm:p-9">
        <section><h2 className="mb-5 font-display text-3xl text-espresso">Your details</h2><div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><Field label="Full name" name="name" autoComplete="name" required minLength={2} /><Field label="Phone number" name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={20} onChange={validatePhone} /><Field label="Email address" name="email" type="email" autoComplete="email" required className="sm:col-span-2" /></div></section>
        <section className="border-t border-coffee/10 pt-6"><h2 className="mb-4 font-display text-3xl text-espresso">Pickup or delivery</h2><div className="flex gap-3">{['Pickup', 'Delivery'].map((choice) => <button key={choice} type="button" onClick={() => setFulfillment(choice)} className={`rounded-full px-5 py-2 text-sm ${fulfillment === choice ? 'bg-espresso text-cream' : 'bg-cream'}`}>{choice}</button>)}</div>{fulfillment === 'Delivery' && <Field label="Delivery address" name="address" autoComplete="street-address" required className="mt-4" placeholder="Street, apartment, city, ZIP" />}</section>
        <section className="border-t border-coffee/10 pt-6"><h2 className="mb-4 font-display text-3xl text-espresso">Payment method</h2><div className="grid grid-cols-1 gap-3 sm:grid-cols-3">{[['Card · demo', 'card'], ['Pay at pickup', 'pickup'], ['Cash on delivery', 'cash']].map(([label, value]) => <label key={value} className="flex cursor-pointer items-center gap-2 rounded-xl border border-coffee/15 p-3 text-sm"><input type="radio" name="payment" value={value} defaultChecked={value === 'card'} className="accent-caramel" />{label}</label>)}</div><p className="mt-3 text-xs text-coffee/55">This is a portfolio demo. No real payment details are collected.</p></section>
      </div>
      <aside className="h-fit rounded-3xl bg-white p-6 sm:p-8"><h2 className="font-display text-3xl text-espresso">Your order</h2><div className="mt-5 space-y-4">{cart.map((item) => <div key={item.key} className="flex justify-between gap-3 text-sm"><span>{item.quantity} × {item.name}<small className="block text-xs text-coffee/50">{[item.size, item.temperature, ...(item.extras || [])].filter(Boolean).join(' · ')}</small></span><span>{formatCurrency(item.price * item.quantity)}</span></div>)}</div><div className="mt-6 space-y-3 border-t border-coffee/10 pt-5 text-sm"><div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div><div className="flex justify-between"><span>Discount</span><span>−{formatCurrency(discount)}</span></div><div className="flex justify-between"><span>Delivery</span><span>{delivery ? formatCurrency(delivery) : 'On us'}</span></div><div className="flex justify-between border-t border-coffee/10 pt-4 text-base font-semibold"><span>Total</span><span>{formatCurrency(subtotal - discount + delivery)}</span></div></div>{error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}<Button type="submit" className="mt-6 w-full">Place demo order <Check size={16} /></Button></aside>
    </form>
  </div>
}

export function ConfirmationPage() {
  const { id } = useParams()
  const { orders } = useShop()
  const order = orders.find((item) => item.id === id)
  return <section className="mx-auto max-w-3xl px-5 py-20 text-center"><span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-caramel/20 text-coffee"><Check size={28} /></span><p className="mt-6 text-xs tracking-[.2em] text-caramel uppercase">Order received</p><h1 className="mt-3 font-display text-5xl text-espresso">Your coffee moment is in the works.</h1><p className="mt-5 text-coffee/65">{order ? `Order ${order.id} · ${order.fulfillment.toLowerCase()} · ${formatCurrency(order.total)}` : 'Thank you for supporting your neighborhood coffee shop.'}</p><div className="mt-8 flex justify-center gap-3"><Button to="/orders">View order history</Button><Button to="/menu" variant="outline">Keep exploring</Button></div></section>
}

export function OrdersPage() {
  const { orders } = useShop()
  return <div><PageIntro eyebrow="Your visits" title="A little history, a lot of good coffee." text="Your demo orders live on this device." /><section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">{orders.length ? <div className="space-y-4">{orders.map((order) => <article key={order.id} className="rounded-3xl bg-white p-6 sm:flex sm:items-center sm:justify-between"><div><p className="text-xs tracking-widest text-caramel uppercase">{order.id} · {String(order.date).slice(0, 16).replace('T', ' · ')}</p><h2 className="mt-2 font-display text-2xl text-espresso">{order.items.map((item) => `${item.quantity} × ${item.name}`).join(', ')}</h2><p className="mt-2 text-xs text-coffee/55">{order.fulfillment} · {order.payment} · <span className="capitalize">{order.status}</span></p></div><p className="mt-4 font-semibold sm:mt-0">{formatCurrency(order.total)}</p></article>)}</div> : <EmptyState title="No orders just yet" text="Your next favorite cup is only a few clicks away." action="Explore the menu" />}</section></div>
}

export function ReservationPage() {
  const { setReservations, settings } = useShop()
  const notify = useNotify()
  const [success, setSuccess] = useState('')
  const [minDate] = useState(() => new Date().toISOString().slice(0, 10))
  const submit = (event) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const reservation = { ...data, id: `RS-${Date.now().toString().slice(-6)}`, guests: Number(data.guests), status: 'Pending', createdAt: new Date().toISOString() }
    setReservations((previous) => [reservation, ...previous])
    event.currentTarget.reset()
    setSuccess(`Thank you, ${reservation.name}. Your table request is in — we’ll confirm it soon.`)
    notify('Reservation request saved.')
  }
  return <div><PageIntro eyebrow="Save your seat" title="There’s always room at our table." text="Tell us when you’re coming. We’ll have a cozy spot ready." /><section className="mx-auto grid grid-cols-1 max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[.8fr_1.2fr]"><div className="rounded-3xl bg-espresso p-8 text-cream"><Coffee size={25} className="text-caramel" /><h2 className="mt-5 font-display text-4xl">A table, just for you.</h2><p className="mt-4 text-sm leading-6 text-cream/65">For groups of more than six, please give us a call so we can make the right space.</p><p className="mt-8 text-xs tracking-wider text-caramel uppercase">Opening hours</p><p className="mt-2 text-sm">{settings.hours}</p></div><form onSubmit={submit} className="rounded-3xl bg-white p-6 sm:p-9"><h2 className="mb-6 font-display text-3xl text-espresso">Request a reservation</h2><div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><Field label="Your name" name="name" required minLength={2} /><Field label="Email" name="email" type="email" required /><Field label="Phone" name="phone" type="tel" required minLength={7} maxLength={20} onChange={validatePhone} /><Field label="Date" name="date" type="date" min={minDate} required /><label className="block text-sm font-medium">Time<select required name="time" defaultValue="" className="mt-2 w-full rounded-xl border border-coffee/15 bg-white px-4 py-3 text-sm"><option value="" disabled>Select a time</option>{['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'].map((time) => <option key={time}>{time}</option>)}</select></label><label className="block text-sm font-medium">Guests<select name="guests" defaultValue="2" className="mt-2 w-full rounded-xl border border-coffee/15 bg-white px-4 py-3 text-sm">{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>)}</select></label><Field as="textarea" label="Special requests" name="requests" maxLength={240} className="sm:col-span-2" placeholder="A high chair, a sunny spot, a birthday..." /></div>{success && <p role="status" className="mt-4 text-sm text-green-800">{success}</p>}<Button type="submit" className="mt-6">Request a table <ArrowRight size={15} /></Button></form></section></div>
}

export function OffersPage() {
  const { offers } = useShop()
  const notify = useNotify()
  const copy = async (code) => {
    try { await navigator.clipboard.writeText(code); notify(`${code} copied — see you soon!`) }
    catch { notify(`Your code is ${code}`) }
  }
  return <div><PageIntro eyebrow="A little extra" title="Good things are brewing." text="Small treats, seasonal sips, and reasons to share another cup." /><section className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-10"><div className="grid grid-cols-1 gap-5 md:grid-cols-2">{offers.filter((offer) => offer.active).map((offer, index) => <article key={offer.id} className={`relative overflow-hidden rounded-3xl border border-coffee/10 p-7 sm:p-9 ${index % 2 ? 'bg-espresso text-cream shadow-soft' : 'bg-beige text-espresso shadow-sm'}`}><span className="inline-flex rounded-full bg-caramel px-3 py-1 text-[10px] font-extrabold tracking-wider text-espresso uppercase">{offer.type === 'bogo' ? 'BUY 1, GET 1' : `${offer.discount}% OFF`}</span><h2 className="mt-5 max-w-sm font-display text-3xl font-extrabold sm:text-4xl">{offer.title}</h2><p className={`mt-3 max-w-sm text-sm leading-6 ${index % 2 ? 'text-cream/70' : 'text-coffee/70'}`}>{offer.description}</p><button onClick={() => copy(offer.code)} className="mt-6 inline-flex items-center gap-3 rounded-full border border-current/25 px-5 py-2.5 text-xs font-bold tracking-widest transition-colors hover:bg-caramel/20">CODE: {offer.code} <span aria-hidden="true">↗</span></button></article>)}</div><div className="mt-8 rounded-3xl border border-coffee/10 bg-white p-7 text-center shadow-sm sm:p-9"><p className="text-[10px] font-extrabold tracking-[.2em] text-caramel uppercase">Seasonal collection</p><h2 className="mt-2 font-display text-3xl font-extrabold text-espresso">The cozy season edit</h2><p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-coffee/65">Warm spices, rich chocolate, and the kind of drinks that make you want to find your favorite sweater.</p><Button to="/menu" variant="outline" className="mt-5">Explore what’s in season</Button></div></section></div>
}

export function GalleryPage() {
  return <div><PageIntro eyebrow="The little things" title="A few moments from our corner." text="Coffee, community, and all the small moments in between." /><section className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-10"><div className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-3 sm:gap-4">{galleryPhotos.map(([id, alt], index) => <div key={id} className={`group overflow-hidden rounded-2xl border border-coffee/10 bg-beige shadow-sm ${index === 0 || index === 5 ? 'row-span-2' : ''}`}><ProductImage image={id} alt={alt} className="transition duration-700 group-hover:scale-105" /></div>)}</div></section></div>
}

export function ContactPage() {
  const { settings } = useShop()
  const notify = useNotify()
  const [sent, setSent] = useState(false)
  const submit = (event) => { event.preventDefault(); event.currentTarget.reset(); setSent(true); notify('Thanks for reaching out. We’ll be in touch soon.') }
  return <div><PageIntro eyebrow="Come say hello" title="We’d love to hear from you." text="Questions, kind words, or just want to say hi? Our door is always open." /><section className="mx-auto grid grid-cols-1 max-w-7xl gap-6 px-4 py-8 sm:px-8 sm:py-10 lg:grid-cols-[1fr_1fr]"><div className="rounded-3xl border border-coffee/10 bg-white p-6 shadow-sm sm:p-8"><h2 className="font-display text-2xl font-extrabold text-espresso sm:text-3xl">Send a note</h2><form onSubmit={submit} className="mt-5 space-y-4"><Field label="Your name" name="name" required minLength={2} /><Field label="Email address" name="email" type="email" required /><Field as="textarea" label="Your message" name="message" required minLength={10} maxLength={1000} placeholder="Tell us what's on your mind..." />{sent && <p role="status" className="text-sm text-green-800">Your message is ready for our team. Thank you!</p>}<Button type="submit">Send your note <ArrowRight size={15} /></Button></form></div><div className="space-y-5"><div className="rounded-3xl bg-espresso p-6 text-cream shadow-soft sm:p-8"><h2 className="font-display text-2xl font-extrabold sm:text-3xl">Find our little corner</h2><div className="mt-5 space-y-3.5 text-sm text-cream/75"><p className="flex gap-3"><MapPin className="shrink-0 text-caramel" size={18} />{settings.address}</p><p className="flex gap-3"><Clock3 className="shrink-0 text-caramel" size={18} />{settings.hours}</p><p><a className="hover:text-caramel" href={`tel:${settings.phone}`}>{settings.phone}</a></p><p><a className="hover:text-caramel" href={`mailto:${settings.email}`}>{settings.email}</a></p></div><div className="mt-6 flex flex-wrap gap-3"><a href={`https://maps.google.com/?q=${encodeURIComponent(settings.address)}`} target="_blank" rel="noreferrer" className="inline-flex rounded-full bg-caramel px-5 py-2.5 text-xs font-bold text-espresso transition-colors hover:bg-white">Get directions ↗</a><a href={`https://wa.me/${settings.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="inline-flex rounded-full border border-cream/25 px-5 py-2.5 text-xs font-semibold transition-colors hover:bg-white/10">WhatsApp ↗</a></div></div><a href={`https://maps.google.com/?q=${encodeURIComponent(settings.address)}`} target="_blank" rel="noreferrer" className="flex h-48 items-end rounded-3xl border border-coffee/10 bg-[linear-gradient(135deg,#e3e8de,#aebcae)] p-5 text-sm font-medium text-espresso shadow-sm"><span className="rounded-full bg-cream px-5 py-2.5 font-bold shadow-sm">Open Brew & Bean in Maps ↗</span></a></div></section></div>
}

export function BulkOrderPage() {
  const { settings } = useShop()
  const notify = useNotify()
  const [sent, setSent] = useState(false)
  const submit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const details = Object.fromEntries(new FormData(form))
    const subject = `Bulk snack order enquiry - ${details.organization}`
    const body = [
      `Name: ${details.name}`,
      `Organization or event: ${details.organization}`,
      `Email: ${details.email}`,
      `Phone: ${details.phone}`,
      `Event date: ${details.date || 'To be confirmed'}`,
      `Approximate servings: ${details.servings}`,
      `Snack preferences: ${details.snacks}`,
      `Additional details: ${details.notes || 'None'}`,
    ].join('\n')
    window.location.href = `mailto:${settings.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    form.reset()
    setSent(true)
    notify('Your bulk snack enquiry is ready in your email app.')
  }
  return <div>
    <PageIntro eyebrow="Made for sharing" title="Snacks for the whole table." text="Planning a meeting, office breakfast, or special gathering? Tell us what you have in mind and we’ll help you put together a generous spread." />
    <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[.8fr_1.2fr]">
      <aside className="h-fit rounded-2xl bg-espresso p-7 text-cream sm:p-9">
        <p className="text-[10px] font-bold tracking-[0.16em] text-caramel uppercase">Group orders</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight">A little something for everyone.</h2>
        <p className="mt-4 text-sm leading-6 text-cream/70">Share the date, group size, and snacks you’re after. We’ll follow up to confirm availability and pricing.</p>
        <div className="mt-7 space-y-4 border-t border-cream/15 pt-6 text-sm">
          <p><span className="mb-1 block text-[10px] font-bold tracking-widest text-caramel uppercase">Email</span><a href={`mailto:${settings.email}`} className="hover:text-caramel">{settings.email}</a></p>
          <p><span className="mb-1 block text-[10px] font-bold tracking-widest text-caramel uppercase">Call</span><a href={`tel:${settings.phone}`} className="hover:text-caramel">{settings.phone}</a></p>
        </div>
        <p className="mt-7 text-xs leading-5 text-cream/55">Submitting opens a pre-filled email to our team. Your request is sent when you send that email.</p>
      </aside>
      <form onSubmit={submit} className="rounded-2xl border border-coffee/10 bg-white p-6 shadow-soft sm:p-9">
        <h2 className="text-xl font-extrabold text-espresso">Tell us about your order</h2>
        <p className="mt-2 text-sm text-coffee/65">We’ll get back to you with options and a quote.</p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Your name" name="name" autoComplete="name" required minLength={2} />
          <Field label="Organization or event" name="organization" required minLength={2} placeholder="Office meeting, celebration..." />
          <Field label="Email address" name="email" type="email" autoComplete="email" required />
          <Field label="Phone number" name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={20} onChange={validatePhone} />
          <Field label="Event date" name="date" type="date" />
          <Field label="Approximate servings" name="servings" type="number" min="1" step="1" required placeholder="e.g. 25" />
          <label className="block text-sm font-medium text-coffee sm:col-span-2">What would you like?
            <select name="snacks" defaultValue="" required className="mt-2 w-full rounded-xl border border-coffee/15 bg-white px-4 py-3 text-sm outline-none focus:border-caramel">
              <option value="" disabled>Select a snack assortment</option>
              <option>Pastries and baked goods</option>
              <option>Savory snacks</option>
              <option>Mixed sweet and savory</option>
              <option>Help me choose</option>
            </select>
          </label>
          <Field as="textarea" label="Anything else we should know?" name="notes" maxLength={500} className="sm:col-span-2" placeholder="Dietary requirements, delivery timing, or other details" />
        </div>
        {sent && <p role="status" className="mt-4 text-sm text-green-800">Your email app is ready with the request. Send the email to complete your enquiry.</p>}
        <Button type="submit" className="mt-6">Prepare bulk order enquiry <ArrowRight size={15} /></Button>
      </form>
    </section>
  </div>
}

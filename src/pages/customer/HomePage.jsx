import { useRef } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, Clock3, Coffee, Heart, Leaf, MapPin, Plus, Wheat } from 'lucide-react'
import { CoffeeHeroScene } from '../../components/common/CoffeeHeroScene'
import { Button, ProductImage } from '../../components/common/Primitives'
import { useShop } from '../../context/useShop'
import { photoUrl } from '../../data/seed'
import { formatCurrency } from '../../utils/currency'

const cafeHighlights = [
  { title: 'Specialty coffee', to: '/menu?category=Latte', Icon: Coffee },
  { title: 'Freshly baked', to: '/menu?category=Snacks', Icon: Wheat },
  { title: 'Tea & chai', to: '/menu?category=Tea', Icon: Leaf },
  { title: 'Made with care', to: '/about', Icon: Heart },
]

function FavoriteProduct({ product, reduceMotion, onAdd }) {
  return <motion.article
    data-product-slide
    role="group"
    aria-roledescription="slide"
    aria-label={product.name}
    whileHover={reduceMotion ? undefined : { y: -5 }}
    className="group w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl border border-coffee/10 bg-white shadow-sm transition-shadow hover:shadow-soft sm:w-[48%] lg:w-[calc(33.333%-11px)]">
    <Link to={`/product/${product.id}`} className="block">
      <div className="relative aspect-[1.25] overflow-hidden bg-beige">
        <ProductImage image={product.image} alt={product.name} className="transition-transform duration-500 group-hover:scale-105" />
        {product.featured && <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-3 py-1 text-[9px] font-extrabold tracking-[0.14em] text-coffee uppercase">Cafe favorite</span>}
      </div>
      <div className="px-4 pt-4">
        <p className="text-[9px] font-extrabold tracking-[0.16em] text-caramel uppercase">{product.category}</p>
        <h3 className="mt-1 line-clamp-1 text-sm font-extrabold text-espresso">{product.name}</h3>
      </div>
    </Link>
    <div className="flex items-center justify-between gap-3 px-4 pb-4 pt-3">
      <span className="text-sm font-bold text-espresso">{formatCurrency(product.price)}</span>
      <button type="button" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to bag`}
        className="inline-flex h-9 items-center gap-2 rounded-full bg-espresso px-3 text-xs font-bold text-cream transition-colors hover:bg-caramel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel">
        Add <Plus size={14} />
      </button>
    </div>
  </motion.article>
}

export function HomePage() {
  const { products, addToCart, reviews, settings } = useShop()
  const { notify } = useOutletContext() || {}
  const reduceMotion = useReducedMotion()
  const productTrack = useRef(null)
  const carouselProducts = products
    .filter((product) => product.available)
    .sort((first, second) => {
      const firstBakery = ['Snacks', 'Desserts'].includes(first.category) ? 0 : 1
      const secondBakery = ['Snacks', 'Desserts'].includes(second.category) ? 0 : 1
      return firstBakery - secondBakery || Number(second.featured) - Number(first.featured) || (second.popular ?? 0) - (first.popular ?? 0)
    })
    .slice(0, 8)
  const morningProducts = products
    .filter((product) => product.available && !['Burgers', 'Pasta', 'Maggi'].includes(product.category))
    .slice(0, 4)
  const dailyPick = morningProducts[0]
  const featuredReview = reviews.find((review) => review.approved)
  const directionsUrl = `https://maps.google.com/?q=${encodeURIComponent(settings.address)}`

  const addProduct = (product) => {
    addToCart(product)
    notify?.(`${product.name} added to your bag`)
  }

  const scrollProducts = (direction) => {
    const track = productTrack.current
    if (!track) return
    const firstCard = track.querySelector('[data-product-slide]')
    const distance = firstCard ? firstCard.getBoundingClientRect().width + 16 : track.clientWidth * .8
    track.scrollBy({ left: direction * distance, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return <>
    <section className="relative z-30 isolate flex min-h-[calc(100svh-76px)] overflow-hidden bg-espresso text-cream sm:min-h-[calc(100svh-84px)]">
      <video
        aria-hidden="true"
        autoPlay={!reduceMotion}
        loop={!reduceMotion}
        muted
        playsInline
        preload={reduceMotion ? 'none' : 'metadata'}
        poster={photoUrl('photo-1442512595331-e89e73853f31', 2000)}
        src="/media/coffee-process.mp4"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-[#1d100b]/55" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1d100b]/95 via-[#24140f]/80 to-[#24140f]/30" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1d100b]/75 via-transparent to-[#1d100b]/20" />

      <div className="relative z-10 mx-auto grid w-full max-w-[88rem] grid-cols-1 items-center gap-2 px-4 pb-16 pt-5 sm:px-7 md:grid-cols-[.86fr_1.14fr] md:gap-4 lg:min-h-[calc(100svh-84px)] lg:grid-cols-[.85fr_1.15fr] lg:px-10 lg:py-0">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : .65 }}
          className="relative z-10 py-3 md:py-6 lg:py-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-extrabold tracking-[0.2em] text-cream uppercase shadow-sm backdrop-blur-md sm:text-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#d7a16c]" />
            Cafe &amp; coffee
          </span>
          <h1 className="mt-5 max-w-2xl font-serif text-[clamp(2.8rem,6.4vw,6rem)] font-medium leading-[.94] tracking-[-.055em] text-[#fff8ed] sm:mt-6 max-[400px]:text-[2.25rem]">
            Coffee makes
            <br /><span className="coffee-hero-title-gradient italic">everything better.</span>
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-6 text-cream/75 sm:mt-6 sm:text-base sm:leading-7">
            Good coffee, delicious bites, and unforgettable moments. Your happiness starts here.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 max-[400px]:gap-2 sm:mt-8">
            <Button to="/menu" variant="light" className="rounded-full px-5 sm:px-6 max-[400px]:min-h-10 max-[400px]:px-3 max-[400px]:text-xs">
              Explore Our Menu <ArrowRight size={16} />
            </Button>
            <Link to="/about" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/45 bg-white/5 px-5 text-sm font-semibold text-cream backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel sm:px-6 max-[400px]:min-h-10 max-[400px]:px-3 max-[400px]:text-xs">
              Our Story
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: .95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : .75, delay: reduceMotion ? 0 : .12 }}
          className="relative mx-auto w-full max-w-[820px] md:-mr-5 lg:-mr-8">
          <CoffeeHeroScene />
        </motion.div>
      </div>
    </section>

    <section aria-labelledby="cafe-favorites-heading" className="border-t border-coffee/10 bg-[#f4e7da] py-8 sm:py-12">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-7 lg:px-10">
        <nav aria-label="Cafe highlights" className="mb-8 grid grid-cols-2 border-b border-coffee/10 sm:grid-cols-4">
          {cafeHighlights.map(({ title, to, Icon }) => <Link key={title} to={to}
            className="group flex items-center justify-center gap-3 border-b border-coffee/10 px-2 py-4 text-center transition-colors hover:text-caramel sm:border-b-0 sm:border-r sm:last:border-r-0">
            <Icon size={21} strokeWidth={1.6} className="shrink-0 text-caramel transition-transform group-hover:-translate-y-0.5" />
            <span className="text-xs font-semibold text-espresso sm:text-sm">{title}</span>
          </Link>)}
        </nav>

        <div className="grid gap-7 lg:grid-cols-[.72fr_1.28fr] lg:items-stretch lg:gap-9">
          <div className="relative aspect-[4/3] overflow-hidden rounded-t-[11rem] rounded-b-[1.75rem] border border-white/60 bg-beige shadow-soft sm:aspect-[16/9] lg:aspect-auto lg:min-h-[410px]">
            <ProductImage image="photo-1554118811-1e0d58224f24" alt="Warm sunlight on a quiet cafe table" className="absolute inset-0 transition-transform duration-700 hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/15 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-cream sm:bottom-7 sm:left-7">
              <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[9px] font-extrabold tracking-[0.2em] text-cream uppercase backdrop-blur-sm">
                A little pause
              </span>
              <p className="mt-2 font-display text-xl font-bold sm:text-2xl">Made for your moment.</p>
            </div>
          </div>

          <div className="min-w-0">
            <div className="mb-5 flex items-end justify-between gap-3 sm:mb-6">
              <div>
                <p className="mb-2 text-[10px] font-extrabold tracking-[0.2em] text-caramel uppercase">Our specials</p>
                <h2 id="cafe-favorites-heading" className="font-display text-3xl font-extrabold tracking-tight text-espresso sm:text-4xl">
                  Coffee &amp; <span className="coffee-title-gradient italic">favorites</span>
                </h2>
              </div>
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => scrollProducts(-1)} disabled={carouselProducts.length < 2}
                  aria-label="Previous cafe favorites"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-coffee/20 text-espresso transition-colors hover:border-caramel hover:bg-white disabled:cursor-not-allowed disabled:opacity-40">
                  <ChevronLeft size={19} />
                </button>
                <button type="button" onClick={() => scrollProducts(1)} disabled={carouselProducts.length < 2}
                  aria-label="Next cafe favorites"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-coffee/20 text-espresso transition-colors hover:border-caramel hover:bg-white disabled:cursor-not-allowed disabled:opacity-40">
                  <ChevronRight size={19} />
                </button>
              </div>
            </div>

            {carouselProducts.length
              ? <div ref={productTrack} role="region" aria-label="Cafe favorites" aria-roledescription="carousel"
                className="product-carousel-track -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 pt-1">
                {carouselProducts.map((product) => <FavoriteProduct key={product.id} product={product} reduceMotion={reduceMotion}
                  onAdd={addProduct} />)}
              </div>
              : <div className="rounded-2xl border border-dashed border-coffee/20 bg-white/60 p-8 text-center text-sm text-coffee/70">
                No cafe favorites are available right now. Please check the menu again soon.
              </div>}
          </div>
        </div>
      </div>
    </section>

    <section aria-labelledby="cafe-experience-heading" className="mx-auto max-w-[88rem] px-4 py-10 sm:px-7 sm:py-14 lg:px-10">
      <div className="grid gap-5 lg:grid-cols-2">
        <article className="grid overflow-hidden rounded-[1.75rem] border border-white/10 bg-espresso text-cream shadow-soft sm:grid-cols-[1.1fr_.9fr]">
          <div className="flex flex-col items-start justify-center p-6 sm:p-9">
            <p className="text-[10px] font-extrabold tracking-[0.2em] text-caramel uppercase">Why choose us?</p>
            <h2 id="cafe-experience-heading" className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              Good coffee, made with heart.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-cream/75">
              Thoughtful beans, fresh bites, and a friendly table for all the little moments in between.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/about" variant="light" className="min-h-10 rounded-full px-5 py-2 text-xs">
                Learn more <ArrowRight size={14} />
              </Button>
              <Link to="/menu" className="inline-flex min-h-10 items-center rounded-full border border-white/25 px-4 py-2 text-xs font-bold text-cream transition-colors hover:bg-white/10">
                Explore menu
              </Link>
            </div>
          </div>
          <div className="relative min-h-52 overflow-hidden bg-coffee sm:min-h-[310px]">
            <ProductImage image="photo-1461023058943-07fcbe16d735" alt="A freshly made latte" className="absolute inset-0 transition-transform duration-700 hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 to-transparent" />
          </div>
        </article>

        <article className="flex flex-col justify-center rounded-[1.75rem] border border-coffee/10 bg-gradient-to-br from-[#f3e3d1] to-[#ead2b8] p-6 shadow-sm sm:p-9">
          <p className="text-[10px] font-extrabold tracking-[0.2em] text-caramel uppercase">Visit &amp; bulk orders</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-espresso sm:text-4xl">
            Come by or order for your team.
          </h2>
          <div className="my-5 border-y border-coffee/15 py-4">
            <p className="flex items-center gap-2 text-xs font-semibold text-coffee/65"><Clock3 size={15} className="text-caramel" /> Cafe hours</p>
            <p className="mt-2 text-xl font-extrabold leading-snug text-espresso sm:text-2xl">{settings.hours}</p>
          </div>
          <p className="flex items-start gap-2 text-sm leading-6 text-coffee/75">
            <MapPin size={17} className="mt-1 shrink-0 text-caramel" /> {settings.address}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button to="/bulk-order" className="min-h-10 rounded-full px-5 py-2 text-xs">
              Bulk order form <ArrowRight size={14} />
            </Button>
            <a href={directionsUrl} target="_blank" rel="noreferrer"
              className="inline-flex min-h-10 items-center rounded-full border border-coffee/20 bg-white/70 px-5 py-2 text-xs font-bold text-espresso transition-colors hover:bg-white">
              Get directions
            </a>
          </div>
        </article>
      </div>
    </section>

    <section aria-labelledby="morning-heading" className="bg-gradient-to-b from-white/75 to-[#f6ece0]/80 py-12 sm:py-16">
      <div className="mx-auto grid max-w-[88rem] gap-8 px-4 sm:px-7 lg:grid-cols-[.7fr_1.3fr] lg:items-center lg:px-10">
        <div>
          <p className="flex items-center gap-2 text-[10px] font-extrabold tracking-[0.18em] text-caramel uppercase">
            <Coffee size={15} /> Good things, every day
          </p>
          <h2 id="morning-heading" className="mt-3 font-display text-3xl font-extrabold leading-tight text-espresso sm:text-4xl">
            Morning, made happier.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-coffee/70">
            Start your day with a cup of happiness. Find a new favorite or request fresh coffee and snacks in bulk.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {dailyPick && <Button onClick={() => addProduct(dailyPick)} className="min-h-10 rounded-full px-5 py-2 text-xs">
              Add to bag <Plus size={14} />
            </Button>}
            <Button to="/menu" variant="outline" className="min-h-10 rounded-full bg-white/80 px-5 py-2 text-xs">
              View menu <ArrowRight size={14} />
            </Button>
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-extrabold tracking-[0.18em] text-caramel uppercase">A few to fall for</p>
              <h2 className="mt-1 text-xl font-extrabold text-espresso sm:text-2xl">Freshly brewed &amp; baked</h2>
            </div>
            <Link to="/menu" className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-coffee transition-colors hover:text-caramel">
              Full menu <ArrowRight size={13} />
            </Link>
          </div>
          {morningProducts.length
            ? <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {morningProducts.map((product) => <motion.article key={product.id} whileHover={reduceMotion ? undefined : { y: -5 }}
                className="group overflow-hidden rounded-2xl border border-coffee/10 bg-white p-2.5 shadow-sm transition-shadow hover:shadow-soft">
                <Link to={`/product/${product.id}`} className="block">
                  <div className="aspect-square overflow-hidden rounded-xl bg-beige">
                    <ProductImage image={product.image} alt={product.name} className="transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <h3 className="mt-2.5 truncate text-xs font-extrabold text-espresso">{product.name}</h3>
                  <p className="mt-0.5 text-[11px] font-bold text-caramel">{formatCurrency(product.price)}</p>
                </Link>
              </motion.article>)}
            </div>
            : <p className="rounded-2xl border border-dashed border-coffee/20 p-6 text-sm text-coffee/65">Fresh favorites are on their way.</p>}
        </div>
      </div>
    </section>

    {featuredReview && <section className="relative isolate min-h-[260px] overflow-hidden bg-espresso text-cream sm:min-h-[320px]">
      <ProductImage image="photo-1442512595331-e89e73853f31" alt="Coffee shared around a cafe table" className="absolute inset-0 -z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/92 via-espresso/70 to-espresso/20" />
      <motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: .3 }} transition={{ duration: reduceMotion ? 0 : .5 }}
        className="mx-auto flex min-h-[260px] max-w-[88rem] items-center px-6 py-12 sm:min-h-[320px] sm:px-10">
        <div className="max-w-xl rounded-3xl border border-white/10 bg-espresso/45 p-6 backdrop-blur-md sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] font-extrabold tracking-[0.2em] text-caramel uppercase">Kind words from our regulars</p>
            <span aria-label="5 out of 5 stars" className="text-xs tracking-widest text-[#f3c18e]">★★★★★</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-cream sm:text-3xl">A little love, over coffee.</h2>
          <blockquote className="mt-4 text-base leading-7 text-cream/90 sm:text-lg">“{featuredReview.text}”</blockquote>
          <p className="mt-3 text-xs font-bold text-cream/70">— {featuredReview.name}</p>
        </div>
      </motion.div>
    </section>}

    <section aria-label="The Brew and Bean difference" className="border-b border-coffee/10 bg-[#f4e7da]">
      <div className="mx-auto grid max-w-[88rem] grid-cols-1 px-4 py-5 sm:grid-cols-3 sm:px-7 lg:px-10">
        {[
          { title: 'Thoughtful coffee', text: 'Carefully chosen and freshly brewed.', Icon: Coffee },
          { title: 'Fresh from the kitchen', text: 'Good bites made with care.', Icon: Wheat },
          { title: 'A seat for everyone', text: 'Come as you are; stay a little.', Icon: Heart },
        ].map(({ title, text, Icon }) => <div key={title} className="flex items-center gap-3 border-b border-coffee/10 px-3 py-4 last:border-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ead5bc] text-caramel"><Icon size={20} strokeWidth={1.7} /></span>
          <div><h3 className="text-xs font-extrabold text-espresso">{title}</h3><p className="mt-1 text-[10px] leading-4 text-coffee/65">{text}</p></div>
        </div>)}
      </div>
    </section>
  </>
}

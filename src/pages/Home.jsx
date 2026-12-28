import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck } from 'lucide-react'
import { Button } from '../components/ui/Button.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'
import { ShowcaseGrid } from '../components/commerce/ShowcaseGrid.jsx'
import { CategoryCard } from '../components/commerce/CategoryCard.jsx'
import { TrustBar } from '../components/commerce/TrustBar.jsx'
import { ServiceMarquee } from '../components/commerce/ServiceMarquee.jsx'
import { Newsletter } from '../components/commerce/Newsletter.jsx'
import { PetalField } from '../components/decor/Ornaments.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { ScrollVideoHero } from '../components/ScrollVideoHero.jsx'
import { useStore } from '../store/StoreProvider.jsx'
import { useSeo } from '../lib/useSeo.js'

const TABS = [
  { id: 'featured', label: 'Featured' },
  { id: 'new', label: 'New in' },
  { id: 'best', label: 'Best sellers' },
]

/* The two featured customer voices, exactly as supplied — no names, locations
   or ratings beyond the “Verified Customer” label. */
const HIGHLIGHT_REVIEWS = [
  {
    quote: 'The beading is so even, and the bag feels genuinely handmade. I received so many compliments!',
  },
  {
    quote: 'The packaging was beautiful, and the crystal details made the bag feel so special.',
  },
]

export function Home() {
  const { settings, products, categories, collections, t } = useStore()
  const [tab, setTab] = useState('featured')

  useSeo({
    title: `${settings.brandName} — ${settings.brandTagline}`,
    description: settings.hero.subheadline,
    path: '/',
    image: settings.hero.image,
  })

  const shown = products
    .filter((product) =>
      tab === 'new' ? product.newArrival : tab === 'best' ? product.bestSeller : product.featured,
    )
    .slice(0, 8)

  return (
    <>
      {/* ============================== HERO ============================== */}
      <ScrollVideoHero />

      {/* ======================= SERVICE MARQUEE ========================== */}
      <ServiceMarquee />

      {/* ====================== FEATURED PRODUCTS ========================= */}
      <section className="section relative overflow-hidden surface-blush">
        <PetalField density="sparse" showFlorals={false} />
        <div className="shell relative">
          <SectionHeader
            motif="crown"
            eyebrow="Our collection"
            title="Crystal Handbags That Turn Heads"
            subtitle="Discover exquisite crystal handbags that bring elegance, sparkle, and a touch of glamour to every occasion."
          />

          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {TABS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setTab(option.id)}
                className="chip"
                data-active={tab === option.id ? 'true' : 'false'}
              >
                {option.label}
              </button>
            ))}
          </Reveal>

          <div className="mt-10">
            <ShowcaseGrid products={shown} />
          </div>

          <Reveal className="mt-12 flex justify-center">
            <Button to="/shop" variant="secondary" size="lg" iconRight={ArrowRight}>
              {t('common.viewAll')}
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ========================= CATEGORIES ============================= */}
      <section className="section">
        <div className="shell">
          <SectionHeader
            eyebrow="Shop by category"
            title="Find Your Perfect Bags"
            subtitle="From sparkling crystal handbags to elegant evening bags, discover the perfect style for every occasion."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories
              .filter((category) => category.featured)
              .slice(0, 6)
              .map((category, index) => (
                <Reveal key={category.id} delay={index * 60}>
                  <CategoryCard
                    category={category}
                    count={products.filter((p) => p.category === category.id).length}
                  />
                </Reveal>
              ))}
          </div>
          <Reveal className="mt-10 flex justify-center">
            <Button to="/categories" variant="ghost" iconRight={ArrowRight}>
              All categories
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ======================== COLLECTIONS ============================= */}
      <section className="section">
        <div className="shell">
          <SectionHeader
            eyebrow="The signature collections"
            title="Collections to Make You Shine"
            subtitle="Discover crystal handbags for unforgettable evenings, special celebrations, and elegant everyday moments."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {collections.map((collection, index) => (
              <Reveal key={collection.id} delay={index * 70}>
                <Link
                  to={`/collections/${collection.slug}`}
                  className="group grid overflow-hidden rounded-xl2 border border-blush-200 bg-cream-50 card-hover sm:grid-cols-[0.9fr_1.1fr]"
                >
                  <span className="media-zoom block overflow-hidden">
                    <img
                      src={collection.image}
                      alt={collection.name}
                      loading="lazy"
                      className="h-full min-h-[180px] w-full object-cover"
                    />
                  </span>
                  <span className="flex flex-col justify-center gap-2.5 p-6">
                    <span className="font-serif text-[21px] text-blush-900 group-hover:text-blush-700">
                      {collection.name}
                    </span>
                    <span className="body-sm text-pretty">{collection.description}</span>
                    <span className="mt-1 inline-flex items-center gap-1.5 font-sans text-[10.5px] uppercase tracking-[0.2em] text-gold-500">
                      {collection.productIds.length} pieces
                      <ArrowRight size={12} strokeWidth={1.8} className="rtl:rotate-180" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= TRUST BAR ============================== */}
      <section className="shell section-tight">
        <TrustBar
          items={[
            { icon: 'gem', title: 'Quality Materials', body: 'Beautiful crystal details and carefully selected materials.' },
            { icon: 'heart', title: 'Handcrafted with Care', body: 'Thoughtfully crafted crystal handbags with attention to every detail.' },
            { icon: 'package', title: 'Careful Packaging', body: 'Every handbag is packed with care, ready for you or someone special.' },
            { icon: 'truck', title: 'Shipping Information', body: 'Contact us for shipping options and estimated delivery times.' },
          ]}
        />
      </section>

      {/* ======================== TESTIMONIALS ============================ */}
      <section className="section relative overflow-hidden">
        <PetalField density="sparse" showFlorals={false} />
        <div className="shell relative">
          <SectionHeader
            motif="crown"
            eyebrow="Customer love"
            title="Loved for Every Little Detail"
          />
          <p
            className="mt-3 font-sans text-[13px] uppercase tracking-[0.22em] text-white"
            style={{ textShadow: '0 0 3px rgba(42,16,27,0.6), 0 1px 18px rgba(42,16,27,0.95)' }}
          >
            Kind Words from Our Customers
          </p>
          <p className="lede mt-3 max-w-2xl text-pretty">
            Every handbag has a story. Discover what our customers say their favorite crystal pieces.
          </p>
          <div className="mx-auto mt-12 grid w-full max-w-4xl gap-5 md:grid-cols-2">
            {HIGHLIGHT_REVIEWS.map((review, index) => (
              <Reveal key={review.quote} delay={index * 70} className="h-full">
                <figure className="card flex h-full flex-col gap-4 p-6">
                  <blockquote className="font-serif text-[17px] leading-relaxed text-ink-800 text-pretty">
                    “{review.quote}”
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-2 border-t border-blush-200/70 pt-4 font-sans text-[11px] uppercase tracking-[0.16em] text-gold-500">
                    <BadgeCheck size={13} strokeWidth={1.7} />
                    Verified Customer
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================== NEWSLETTER ============================ */}
      <section className="section-tight">
        <div className="shell">
          <Reveal className="relative overflow-hidden rounded-xl2 border border-gold-200 surface-burgundy px-6 py-14 text-center sm:px-14">
            <PetalField density="sparse" showFlorals={false} />
            <div className="relative mx-auto flex max-w-xl flex-col items-center gap-5">
              <p className="eyebrow text-gold-300">✦ A little sparkle in your inbox ✦</p>
              <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.6rem)] leading-tight text-cream-50">
                {settings.newsletter.headline}
              </h2>
              <p className="font-sans text-[13.5px] leading-relaxed text-cream-100/85 text-pretty">
                {settings.newsletter.body}
              </p>
              <div className="w-full pt-1">
                <Newsletter variant="dark" />
              </div>
              <p className="font-sans text-[10.5px] uppercase tracking-[0.2em] text-gold-200/80">
                No spam — just beautiful bags, new arrivals, and occasional offers
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

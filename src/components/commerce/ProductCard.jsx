import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Heart, ShoppingBag } from 'lucide-react'
import { Badge } from '../ui/Badge.jsx'
import { Rating } from '../ui/Rating.jsx'
import { Price } from '../ui/Price.jsx'
import { cx, discountPercent } from '../../lib/format.js'
import { useStore } from '../../store/StoreProvider.jsx'
import { QuickView } from './QuickView.jsx'

function availability(product) {
  if (product.stock == null) return null
  if (product.stock === 0) return { label: 'Out of stock', tone: 'out' }
  if (product.stock <= 3) return { label: `Only ${product.stock} left`, tone: 'gold' }
  return { label: 'In stock', tone: 'soft' }
}

/**
 * The boutique's product card: photography first, everything else quiet.
 * Hover lifts the card, zooms the image and reveals the quick-view control.
 */
export function ProductCard({ product, className = '', priority = false, variant = 'default' }) {
  const showcase = variant === 'showcase'
  const imgFit = showcase ? 'object-contain p-3' : 'object-cover'
  const { addToCart, toggleWishlist, wishlist, categories, t } = useStore()
  const [quickView, setQuickView] = useState(false)
  const saved = wishlist.includes(product.id)
  const off = discountPercent(product.price, product.compareAt)
  const stock = availability(product)
  const category = categories.find((c) => c.id === product.category)
  const hasAltImage = (product.images?.length ?? 0) > 1

  return (
    <>
      <article
        className={cx(
          'card group relative flex flex-col overflow-hidden',
          showcase ? 'showcase-card' : 'card-hover',
          className,
        )}
      >
        <div className="relative">
          <Link
            to={`/product/${product.slug}`}
            className={cx(
              'media-zoom relative block overflow-hidden',
              showcase ? 'showcase-media' : 'bg-blush-100',
            )}
            aria-label={product.name}
          >
            <img
              src={product.images?.[0]}
              alt={product.name}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              className={cx('aspect-[4/5] w-full transition-opacity duration-700', imgFit, hasAltImage && 'group-hover:opacity-0')}
            />
            {hasAltImage && (
              <img
                src={product.images[1]}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className={cx(
                  'absolute inset-0 aspect-[4/5] w-full opacity-0 transition-opacity duration-700 group-hover:opacity-100',
                  imgFit,
                )}
              />
            )}
            {/* soft vignette keeps badges legible on pale photography */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-cream-50/70 to-transparent"
            />
          </Link>

          {/* badges */}
          <div className="pointer-events-none absolute start-3 top-3 flex flex-col items-start gap-1.5">
            {off > 0 && (
              <span className="badge border border-blush-200 bg-cream-50/90 text-blush-700 backdrop-blur-sm">
                Save {off}%
              </span>
            )}
            {product.badge && <Badge tone="gold">{product.badge}</Badge>}
            {!product.badge && product.newArrival && <Badge tone="soft">{t('common.new')}</Badge>}
          </div>

          {/* wishlist */}
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={`${t('common.addToWishlist')} — ${product.name}`}
            aria-pressed={saved}
            className={cx(
              'absolute end-3 top-3 grid h-9 w-9 place-items-center rounded-full border backdrop-blur transition-all duration-300',
              saved
                ? 'border-blush-700 bg-blush-700 text-cream-50'
                : 'border-blush-200 bg-cream-50/85 text-blush-900 hover:border-gold-300',
            )}
          >
            <Heart size={15} strokeWidth={1.7} className={cx(saved && 'animate-pop fill-current')} />
          </button>

          {/* hover actions */}
          <div className="absolute inset-x-3 bottom-3 flex translate-y-3 gap-2 opacity-0 transition-all duration-[400ms] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
            <button
              type="button"
              onClick={() => setQuickView(true)}
              className="btn btn-secondary btn-sm flex-1"
            >
              <Eye size={13} strokeWidth={1.7} />
              {t('common.quickView')}
            </button>
            <button
              type="button"
              onClick={() => addToCart(product.id)}
              aria-label={`${t('common.addToCart')} — ${product.name}`}
              className="btn btn-primary btn-sm flex-1"
            >
              <ShoppingBag size={13} strokeWidth={1.7} />
              {t('common.addToCart')}
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-2 px-5 pb-5 pt-4">
          <div className="flex items-center justify-between gap-3">
            {category && (
              <Link
                to={`/shop?category=${category.slug}`}
                className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold-500 transition-colors hover:text-blush-700"
              >
                {category.name}
              </Link>
            )}
            {stock && (
              <span
                className={cx(
                  'font-sans text-[10px] uppercase tracking-[0.16em]',
                  product.stock === 0 ? 'text-ink-400' : product.stock <= 3 ? 'text-gold-500' : 'text-ink-400',
                )}
              >
                {stock.label}
              </span>
            )}
          </div>

          <h3 className="font-serif text-[18.5px] leading-snug tracking-[0.01em] text-blush-900">
            <Link to={`/product/${product.slug}`} className="transition-colors hover:text-blush-700">
              {product.name}
            </Link>
          </h3>

          <p className="line-clamp-2 font-sans text-[12.5px] leading-relaxed text-ink-500">
            {product.shortDescription}
          </p>

          {product.rating != null && <Rating value={product.rating} count={product.reviewCount} className="mt-0.5" />}

          <div className="mt-auto flex items-end justify-between gap-3 border-t border-blush-200/60 pt-4">
            <Price amount={product.price} compareAt={product.compareAt} size="lg" />
            <button
              type="button"
              onClick={() => addToCart(product.id)}
              className="btn-icon h-9 w-9 shrink-0 md:hidden"
              aria-label={`${t('common.addToCart')} — ${product.name}`}
            >
              <ShoppingBag size={15} strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </article>

      <QuickView product={product} open={quickView} onClose={() => setQuickView(false)} />
    </>
  )
}

/** Responsive grid used by shop, search, wishlist and related products. */
export function ProductGrid({ products, className = '', priorityCount = 4 }) {
  return (
    <div className={cx('grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4', className)}>
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} priority={index < priorityCount} />
      ))}
    </div>
  )
}

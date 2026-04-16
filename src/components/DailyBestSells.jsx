import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DailyBestSellCardSkeleton } from './ProductLoadingSkeletons'
import { getDailyProducts } from '../service/product.service'
import { useCart } from '../context/CartContext.jsx'
import { getOldPrice, getProductDetailPath, getSoldProgress } from '../utils/product'
import '../styles.responsive/DailyBestSells.css'

const TABS = ['Featured', 'Popular', 'New added']

const BADGE_STYLES = {
  'Save 35%': 'bg-emerald-500',
  Sale: 'bg-sky-500',
  'Best sale': 'bg-orange-400',
  'Save 15%': 'bg-pink-500',
  'Save 20%': 'bg-violet-500',
  'Hot deal': 'bg-red-500',
}

const BADGES = Object.keys(BADGE_STYLES)

const StarIcon = () => (
  <svg viewBox="0 0 20 20" className="h-4 w-4 fill-amber-400" aria-hidden="true">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ChevronRight = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const CartIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 4h2l2.1 10.2a1 1 0 001 .8h9.7a1 1 0 001-.8L21 7H7" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="10" cy="19" r="1.3" />
    <circle cx="17" cy="19" r="1.3" />
  </svg>
)

const ProductCard = ({ product, badge, onAdd }) => {
  const navigate = useNavigate()
  const { sold, total, percent } = getSoldProgress(product.discountPercentage)
  const oldPrice = getOldPrice(product.price, product.discountPercentage)
  const badgeStyle = BADGE_STYLES[badge] || 'bg-emerald-500'

  return (
    <article
      onClick={() => navigate(getProductDetailPath(product.id))}
      className="daily-best-sells__card group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#efefef] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.11)]"
    >
      <span className={`absolute left-3 top-3 z-10 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white ${badgeStyle}`}>
        {badge}
      </span>

      <div className="flex h-50 items-center justify-center bg-[#fafafa] px-6 pt-6">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full max-h-42.5 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-[11.5px] font-medium text-[#aaa]">{product.brand || 'Brand'}</p>
        <h3 className="line-clamp-2 text-[14px] font-bold leading-snug text-[#1a1a1a]">
          {product.title}
        </h3>

        <div className="flex items-center gap-1">
          <StarIcon />
          <span className="text-[12px] text-[#bbb]">({product.rating})</span>
        </div>

        <div className="mt-auto flex items-center gap-2">
          <span className="text-[15px] font-bold text-[#22a06b]">${product.price}</span>
          <span className="text-[12px] text-[#bbb] line-through">${oldPrice}</span>
        </div>

        <div className="space-y-1">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#f0f0f0]">
            <div
              className="h-full rounded-full bg-red-500 transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="text-[11.5px] text-[#aaa]">Sold: {sold}/{total}</p>
        </div>

        <button
          onClick={(event) => {
            event.stopPropagation()
            onAdd(product)
          }}
          className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-500 py-2.5 text-[13.5px] font-bold text-white transition-all duration-200 hover:bg-red-600 active:scale-[0.97]"
        >
          <CartIcon />
          Add To Cart
        </button>
      </div>
    </article>
  )
}

const DailyBestSells = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('Featured')
  const [page, setPage] = useState(0)
  const { addToCart } = useCart()
  const VISIBLE = 4
  const scrollRef = useRef(null)

  useEffect(() => {
    getDailyProducts(20).then((data) => {
      setProducts(data)
      setLoading(false)
    })
  }, [])

  useEffect(() => {
    setPage(0)
  }, [activeTab])

  const sortedProducts = useMemo(() => {
    const nextProducts = [...products]

    switch (activeTab) {
      case 'Popular':
        return nextProducts.sort((a, b) => {
          if (b.rating !== a.rating) {
            return b.rating - a.rating
          }

          return (b.stock || 0) - (a.stock || 0)
        })
      case 'New added':
        return nextProducts.sort((a, b) => b.id - a.id)
      case 'Featured':
      default:
        return nextProducts.sort((a, b) => {
          if (b.discountPercentage !== a.discountPercentage) {
            return b.discountPercentage - a.discountPercentage
          }

          return b.rating - a.rating
        })
    }
  }, [activeTab, products])

  const maxPage = Math.max(0, Math.ceil(sortedProducts.length / VISIBLE) - 1)
  const visible = sortedProducts.slice(page * VISIBLE, page * VISIBLE + VISIBLE)

  return (
    <section className="daily-best-sells overflow-hidden bg-white py-14 lg:py-20">
      <div className="daily-best-sells__container mx-auto max-w-360 px-4 lg:px-6">
        <div className="daily-best-sells__header mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="daily-best-sells__title text-[26px] font-extrabold tracking-tight text-[#111]">Daily Best Sells</h2>
          <nav className="daily-best-sells__tabs flex flex-wrap items-center gap-6 text-[14px] font-semibold text-[#555]">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`cursor-pointer text-[18px] font-bold transition-colors duration-200 hover:text-[#22a06b] ${activeTab === tab ? 'text-[#22a06b]' : 'text-[#4a4a4a]'}`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        <div className="daily-best-sells__layout grid grid-cols-1 gap-5 xl:grid-cols-[350px_minmax(0,1fr)]">
          <div className="daily-best-sells__banner relative min-h-135 overflow-hidden rounded-2xl bg-[#3d4a2e] xl:min-h-0">
            <img
              src="https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80"
              alt="Bring nature"
              className="h-full w-full object-cover opacity-70"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <h3 className="text-[32px] font-extrabold leading-tight text-white">
                Bring nature<br />into your<br />home
              </h3>
              <button className="mt-6 inline-flex w-fit cursor-pointer items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-[13px] font-bold text-white transition-all duration-200 hover:bg-red-600 active:scale-[0.97]">
                Shop Now →
              </button>
            </div>
          </div>

          <div className="daily-best-sells__products relative min-w-0" ref={scrollRef}>
            {loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <DailyBestSellCardSkeleton key={i} />
                ))}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {visible.map((product, i) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      badge={BADGES[i % BADGES.length]}
                      onAdd={addToCart}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  className="absolute left-2 top-1/2 z-10 grid h-8 w-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[#e0e0e0] bg-white shadow-sm transition hover:bg-[#f5f5f5] disabled:opacity-30"
                >
                  <ChevronLeft />
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
                  disabled={page === maxPage}
                  className="absolute right-2 top-1/2 z-10 grid h-8 w-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[#e0e0e0] bg-white shadow-sm transition hover:bg-[#f5f5f5] disabled:opacity-30"
                >
                  <ChevronRight />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default DailyBestSells

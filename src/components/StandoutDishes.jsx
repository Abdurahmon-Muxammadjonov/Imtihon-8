import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { StandoutDishSkeleton } from './ProductLoadingSkeletons'
import { getStandoutDishes } from '../service/product.service'
import { getProductDetailPath } from '../utils/product'
import '../styles.responsive/StandoutDishes.css'

const ITEMS_PER_PAGE = 3

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ArrowLeftIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4">
    <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ArrowRightIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4">
    <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const DishCard = ({ product }) => {
  const navigate = useNavigate()

  return (
    <article
      onClick={() => navigate(getProductDetailPath(product.id))}
      className="standout-dishes__card relative cursor-pointer overflow-hidden rounded-[26px] bg-white px-8 pb-10 pt-9 shadow-[0_18px_45px_rgba(0,0,0,0.06)] transition hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(0,0,0,0.09)]"
    >
      <button
        onClick={(event) => event.stopPropagation()}
        className="absolute right-0 top-0 grid h-16 w-16 place-items-center rounded-bl-[26px] bg-[#ff3d2f] text-white"
        type="button"
        aria-label="Save dish"
      >
        <HeartIcon />
      </button>

      <div className="flex justify-center">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-56 w-56 rounded-full object-cover shadow-[0_10px_24px_rgba(0,0,0,0.12)]"
          loading="lazy"
        />
      </div>

      <div className="mt-8">
        <h3 className="text-[18px] font-bold text-[#111]">{product.title}</h3>
        <p className="mt-2 text-[14px] text-[#666]">
          {product.description?.length > 44 ? `${product.description.slice(0, 44)}...` : product.description}
        </p>
      </div>
    </article>
  )
}

const StandoutDishes = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)

  useEffect(() => {
    let isMounted = true

    const loadItems = async () => {
      try {
        const products = await getStandoutDishes(12)
        if (isMounted) {
          setItems(products)
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadItems()

    return () => {
      isMounted = false
    }
  }, [])

  const totalPages = Math.max(1, Math.ceil(items.length / ITEMS_PER_PAGE))

  const visibleItems = useMemo(() => {
    const startIndex = page * ITEMS_PER_PAGE
    return items.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [items, page])

  if (loading) {
    return (
      <section className="standout-dishes bg-white py-24">
        <div className="standout-dishes__container mx-auto max-w-300 px-4 lg:px-8">
          <div className="standout-dishes__header flex items-end justify-between gap-6">
            <div>
              <p className="text-[15px] font-bold uppercase tracking-[0.28em] text-[#ef6b6b]">Special Dishes</p>
              <h2 className="mt-5 max-w-140 text-[54px] font-bold leading-[1.15] tracking-[-1.5px] text-[#0f0f0f]">
                Standout Dishes
                <br />
                From Our Menu
              </h2>
            </div>
          </div>

          <div className="standout-dishes__grid mt-14 grid gap-8 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <StandoutDishSkeleton key={index} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="standout-dishes bg-white py-24">
      <div className="standout-dishes__container mx-auto max-w-300 px-4 lg:px-8">
        <div className="standout-dishes__header flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[15px] font-bold uppercase tracking-[0.28em] text-[#ef6b6b]">Special Dishes</p>
            <h2 className="mt-5 max-w-140 text-[54px] font-bold leading-[1.15] tracking-[-1.5px] text-[#0f0f0f]">
              Standout Dishes
              <br />
              From Our Menu
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <button
              onClick={() => setPage((current) => Math.max(0, current - 1))}
              disabled={page === 0}
              className="grid h-16 w-16 place-items-center rounded-full bg-[#f3f3f3] text-[#666] transition hover:bg-[#ebebeb] disabled:cursor-not-allowed disabled:opacity-60"
              type="button"
              aria-label="Previous dishes"
            >
              <ArrowLeftIcon />
            </button>
            <button
              onClick={() => setPage((current) => Math.min(totalPages - 1, current + 1))}
              disabled={page === totalPages - 1}
              className="grid h-16 w-16 place-items-center rounded-full bg-[#ff3d2f] text-white transition hover:bg-[#ef3427] disabled:cursor-not-allowed disabled:opacity-60"
              type="button"
              aria-label="Next dishes"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <div className="standout-dishes__grid mt-14 grid gap-8 lg:grid-cols-3">
          {visibleItems.map((product) => (
            <DishCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default StandoutDishes
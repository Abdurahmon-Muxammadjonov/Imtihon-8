import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { DealCardSkeleton } from './ProductLoadingSkeletons'
import { getDealsOfTheDay } from '../service/product.service'
import { getOldPrice, getProductDetailPath } from '../utils/product'
import '../styles.responsive/DealsOfTheDay.css'

const ArrowRightIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.1">
    <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const CartIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 4h2l2.1 10.2a1 1 0 001 .8h9.7a1 1 0 001-.8L21 7H7" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="10" cy="19" r="1.3" />
    <circle cx="17" cy="19" r="1.3" />
  </svg>
)

const StarIcon = () => (
  <svg viewBox="0 0 20 20" className="h-4 w-4 fill-[#f4b63d]" aria-hidden="true">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

const DealCard = ({ product, onAdd }) => {
  const navigate = useNavigate()
  const oldPrice = getOldPrice(product.price, product.discountPercentage)

  return (
    <article
      onClick={() => navigate(getProductDetailPath(product.id))}
      className="deals-of-the-day__card group relative pb-26 cursor-pointer transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="h-87.5 overflow-hidden rounded-[26px] bg-[#f3f3f3] shadow-[0_12px_35px_rgba(0,0,0,0.05)]">
        <img
          src={product.images?.[0] || product.thumbnail}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="absolute -bottom-18 left-7 right-7 rounded-[20px] bg-white p-7 shadow-[0_18px_35px_rgba(0,0,0,0.08)] transition duration-300 group-hover:shadow-[0_22px_42px_rgba(0,0,0,0.12)]">
        <h3 className="line-clamp-2 text-[17px] font-bold leading-6 text-[#243547] transition-colors duration-300 group-hover:text-red-500">
          {product.title}
        </h3>

        <div className="mt-3 flex items-center gap-2 text-[13px] text-[#9d9d9d]">
          <StarIcon />
          <span>({product.rating})</span>
        </div>

        <p className="mt-2 text-[14px] text-[#8a8a8a]">
          By <span className="text-[#58b88f] transition-colors duration-300 group-hover:text-[#2c9d74]">{product.brand || 'NestFood'}</span>
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="flex items-end gap-2">
            <span className="text-[17px] font-bold text-[#58b88f]">${product.price}</span>
            <span className="text-[14px] text-[#b9b9b9] line-through">${oldPrice}</span>
          </div>

          <button
            onClick={(event) => {
              event.stopPropagation()
              onAdd(product)
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#ff4a3d] px-4 py-2.5 text-[14px] font-semibold text-white transition duration-300 hover:bg-[#eb3d31] active:scale-[0.98]"
            type="button"
          >
            <CartIcon />
            Add
          </button>
        </div>
      </div>
    </article>
  )
}

const DealsOfTheDay = () => {
  const { addToCart } = useCart()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const loadItems = async () => {
      try {
        const data = await getDealsOfTheDay(4)
        if (isMounted) {
          setItems(data)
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

  return (
    <section className="deals-of-the-day bg-white py-24">
      <div className="deals-of-the-day__container mx-auto max-w-300 px-4 lg:px-8">
        <div className="deals-of-the-day__header flex items-center justify-between gap-6">
          <h2 className="deals-of-the-day__title text-[44px] font-bold tracking-[-1.2px] text-[#243547]">Deals Of The Day</h2>
          <Link
            to="/products"
            className="inline-flex cursor-pointer items-center gap-2 text-[16px] font-medium text-[#7d7d7d] transition duration-300 hover:text-red-500"
          >
            <span>All Deals</span>
            <ArrowRightIcon />
          </Link>
        </div>

        {loading ? (
          <div className="deals-of-the-day__grid mt-12 grid gap-8 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <DealCardSkeleton key={index} />
            ))}
          </div>
        ) : (
          <div className="deals-of-the-day__grid mt-12 grid gap-x-8 gap-y-18 md:grid-cols-2 xl:grid-cols-4">
            {items.map((product) => (
              <DealCard key={product.id} product={product} onAdd={addToCart} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default DealsOfTheDay
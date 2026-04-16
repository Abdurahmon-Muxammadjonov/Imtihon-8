import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { getProducts } from '../service/product.service'
import { getOldPrice, getProductDetailPath } from '../utils/product'
import '../styles.responsive/Cart.css'

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
    <path d="M5 7h14" strokeLinecap="round" />
    <path d="M9 7V5.5h6V7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 9.5v8" strokeLinecap="round" />
    <path d="M12 9.5v8" strokeLinecap="round" />
    <path d="M16 9.5v8" strokeLinecap="round" />
    <path d="M6.5 7l.8 11a1.8 1.8 0 001.8 1.7h5.8a1.8 1.8 0 001.8-1.7l.8-11" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const PopularProductCard = ({ product, onAdd }) => {
  const navigate = useNavigate()
  const oldPrice = getOldPrice(product.price, product.discountPercentage)

  return (
    <article
      onClick={() => navigate(getProductDetailPath(product.id))}
      className="cart-page__popular-card cursor-pointer rounded-lg border border-[#efefef] bg-white p-4 transition hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)]"
    >
      <div className="flex h-58 items-center justify-center rounded-lg border border-[#f4f4f4] bg-white p-5">
        <img src={product.thumbnail} alt={product.title} className="h-full max-h-42 w-auto object-contain" loading="lazy" />
      </div>
      <p className="mt-4 text-center text-[12px] text-[#9b9b9b] capitalize">{product.category}</p>
      <h3 className="mx-auto mt-2 max-w-52 text-center text-[15px] font-semibold leading-6 text-[#202020] line-clamp-2">
        {product.title}
      </h3>
      <div className="mt-3 flex items-center justify-center gap-2">
        <span className="text-[16px] font-bold text-[#ef4b43]">${product.price}</span>
        <span className="text-[12px] text-[#b8b8b8] line-through">${oldPrice}</span>
      </div>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onAdd(product)
        }}
        className="mt-4 w-full rounded-md bg-[#ef4b43] py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#e33d35]"
      >
        Add To Cart
      </button>
    </article>
  )
}

const Cart = () => {
  const navigate = useNavigate()
  const {
    items,
    addToCart,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    subtotal,
  } = useCart()
  const [popularProducts, setPopularProducts] = useState([])
  const [loadingProducts, setLoadingProducts] = useState(true)

  useEffect(() => {
    let isMounted = true

    const loadProducts = async () => {
      try {
        const data = await getProducts()
        if (isMounted) {
          const products = data?.products || []
          setPopularProducts(
            [...products]
              .sort((first, second) => second.rating - first.rating)
              .slice(0, 4),
          )
        }
      } finally {
        if (isMounted) {
          setLoadingProducts(false)
        }
      }
    }

    loadProducts()

    return () => {
      isMounted = false
    }
  }, [])

  const shipping = items.length > 0 ? 0 : 0
  const grandTotal = useMemo(() => subtotal + shipping, [shipping, subtotal])

  return (
    <main className="cart-page bg-white pb-20">
      <section className="bg-red-500 py-8 text-white">
        <div className="mx-auto flex max-w-300 items-center justify-between px-4 lg:px-8">
          <p className="text-sm font-medium">Cart</p>
          <div className="text-sm text-white/90">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span>Cart</span>
          </div>
        </div>
      </section>

      <section className="cart-page__table-wrap mx-auto max-w-300 px-4 py-10 lg:px-8 lg:py-12">
        <div className="rounded-sm border border-[#ececec] bg-white shadow-[0_10px_25px_rgba(0,0,0,0.03)]">
          <div className="hidden grid-cols-[minmax(0,2fr)_1fr_1fr_1fr_70px] gap-4 border-b border-[#f0f0f0] bg-[#f7f7f7] px-6 py-4 text-[13px] font-semibold text-[#404040] md:grid">
            <span>Product</span>
            <span>Price</span>
            <span>Quantity</span>
            <span>Total</span>
            <span className="text-center">Action</span>
          </div>

          {items.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="text-[18px] font-semibold text-[#222]">Cart bo‘sh</p>
              <p className="mt-3 text-[14px] text-[#8a8a8a]">Mahsulot qo‘shsangiz shu yerda ko‘rinadi.</p>
              <Link
                to="/products"
                className="mt-6 inline-flex rounded-md bg-[#ef4b43] px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-[#e33d35]"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <>
              {items.map((item) => {
                const lineTotal = Number(item.price || 0) * item.qty

                return (
                  <div
                    key={item.id}
                    className="grid gap-4 border-b border-[#f3f3f3] px-6 py-5 md:grid-cols-[minmax(0,2fr)_1fr_1fr_1fr_70px] md:items-center"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-15 w-15 shrink-0 items-center justify-center rounded-lg border border-[#f2f2f2] bg-white p-2">
                        <img src={item.thumbnail} alt={item.title} className="h-full w-full object-contain" loading="lazy" />
                      </div>
                      <div>
                        <h3 className="text-[14px] font-medium text-[#2d2d2d]">{item.title}</h3>
                      </div>
                    </div>

                    <p className="text-[14px] text-[#666]">${Number(item.price || 0).toFixed(2)}</p>

                    <div>
                      <div className="inline-flex items-center overflow-hidden rounded-md border border-[#ececec] bg-white">
                        <button
                          type="button"
                          onClick={() => decrementQuantity(item.id)}
                          className="grid h-8 w-8 place-items-center text-[#666] transition hover:bg-[#f8f8f8]"
                        >
                          -
                        </button>
                        <span className="min-w-8 text-center text-[13px] text-[#555]">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => incrementQuantity(item.id)}
                          className="grid h-8 w-8 place-items-center text-[#666] transition hover:bg-[#f8f8f8]"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <p className="text-[14px] text-[#666]">${lineTotal.toFixed(2)}</p>

                    <div className="flex md:justify-center">
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-[#7d7d7d] transition hover:text-[#ef4b43]"
                        aria-label={`Remove ${item.title}`}
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </div>
                )
              })}

              <div className="flex flex-col gap-5 px-6 py-5 md:flex-row md:items-center md:justify-between">
                <Link to="/products" className="text-[13px] text-[#6e6e6e] underline underline-offset-4 hover:text-[#ef4b43]">
                  Continue Shopping
                </Link>

                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  <div className="rounded-md border border-[#efefef] bg-[#fafafa] px-4 py-3 text-[13px] text-[#5f5f5f]">
                    <span className="font-semibold text-[#202020]">Subtotal:</span> ${subtotal.toFixed(2)}
                    <span className="mx-2 text-[#d6d6d6]">|</span>
                    <span className="font-semibold text-[#202020]">Total:</span> ${grandTotal.toFixed(2)}
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/checkout')}
                    className="rounded-md bg-[#ef4b43] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#e33d35]"
                  >
                    Check Out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="cart-page__popular mx-auto max-w-300 px-4 pb-10 lg:px-8">
        <div className="text-center">
          <h2 className="text-[36px] font-bold text-[#232323]">Popular Products</h2>
          <p className="mx-auto mt-4 max-w-150 text-[14px] leading-7 text-[#9a9a9a]">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua minim veniam nostrud.
          </p>
        </div>

        {loadingProducts ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-96 animate-pulse rounded-lg border border-[#efefef] bg-white" />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {popularProducts.map((product) => (
              <PopularProductCard key={product.id} product={product} onAdd={addToCart} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Cart
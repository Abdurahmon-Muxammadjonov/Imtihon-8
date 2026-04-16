import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { getProducts } from '../service/product.service'
import { formatCategoryLabel, getOldPrice, getProductDetailPath } from '../utils/product'
import '../styles.responsive/Product.css'

const ITEMS_PER_PAGE = 9

const normalizeCategory = (value) => (value || '').replace(/\s|&/g, '-').toLowerCase()

const SidebarSection = ({ title, children }) => (
  <div className="rounded-[22px] border border-[#ececec] bg-white p-6">
    <h2 className="border-b border-[#efefef] pb-4 text-[20px] font-bold text-[#222]">{title}</h2>
    <div className="pt-5">{children}</div>
  </div>
)

const ProductCard = ({ product, onAdd }) => {
  const navigate = useNavigate()
  const oldPrice = getOldPrice(product.price, product.discountPercentage)

  return (
    <article
      onClick={() => navigate(getProductDetailPath(product.id))}
      className="product-page__card cursor-pointer rounded-2xl border border-[#ededed] bg-white p-4 transition hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)]"
    >
      <div className="product-page__card-media flex h-54 items-center justify-center rounded-xl bg-[#fafafa] p-4">
        <img src={product.thumbnail} alt={product.title} className="product-page__card-image h-full max-h-42 w-auto object-contain" />
      </div>
      <p className="product-page__card-category mt-4 text-[12px] text-[#9a9a9a]">{formatCategoryLabel(product.category)}</p>
      <h3 className="product-page__card-title mt-2 line-clamp-2 min-h-12 text-[15px] font-semibold leading-6 text-[#1a1a1a]">{product.title}</h3>
      <div className="product-page__card-rating mt-2 flex items-center gap-1 text-[12px] text-[#bbb]">
        <span className="text-amber-400">★★★★★</span>
        <span>({product.rating})</span>
      </div>
      <div className="product-page__card-price mt-3 flex items-center gap-2">
        <span className="text-[16px] font-bold text-red-500">${product.price}</span>
        <span className="text-[13px] text-[#bbb] line-through">${oldPrice}</span>
      </div>
      <button
        onClick={(event) => {
          event.stopPropagation()
          onAdd(product)
        }}
        className="product-page__card-button mt-4 w-full rounded-xl bg-red-500 py-2.5 text-[13px] font-bold text-white transition hover:bg-red-600"
      >
        Add To Cart
      </button>
    </article>
  )
}

const Product = () => {
  const { addToCart } = useCart()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const [page, setPage] = useState(1)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  useEffect(() => {
    let isMounted = true

    const loadProducts = async () => {
      try {
        const data = await getProducts()
        if (isMounted) {
          setProducts(data.products || [])
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadProducts()

    return () => {
      isMounted = false
    }
  }, [])

  const categories = useMemo(() => {
    const grouped = new Map()

    products.forEach((product) => {
      const key = normalizeCategory(product.category)
      grouped.set(key, {
        label: formatCategoryLabel(product.category),
        value: key,
        count: (grouped.get(key)?.count || 0) + 1,
      })
    })

    return [...grouped.values()].sort((first, second) => {
      if (second.count !== first.count) {
        return second.count - first.count
      }

      return first.label.localeCompare(second.label)
    })
  }, [products])

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) {
      return products
    }

    return products.filter((product) => normalizeCategory(product.category) === selectedCategory)
  }, [products, selectedCategory])

  const sortedProducts = useMemo(() => {
    const items = [...filteredProducts]

    switch (sortBy) {
      case 'price-low':
        return items.sort((first, second) => first.price - second.price)
      case 'price-high':
        return items.sort((first, second) => second.price - first.price)
      case 'rating':
        return items.sort((first, second) => second.rating - first.rating)
      case 'title':
        return items.sort((first, second) => first.title.localeCompare(second.title))
      default:
        return items
    }
  }, [filteredProducts, sortBy])

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / ITEMS_PER_PAGE))

  useEffect(() => {
    setPage(1)
  }, [selectedCategory, sortBy])

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages)
    }
  }, [page, totalPages])

  const paginatedProducts = useMemo(() => {
    const startIndex = (page - 1) * ITEMS_PER_PAGE
    return sortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [page, sortedProducts])

  const pageNumbers = useMemo(() => {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }, [totalPages])

  if (loading) {
    return (
      <main className="product-page bg-[#fafafa] pb-20">
        <section className="bg-red-500 py-8 text-white">
          <div className="mx-auto flex max-w-300 items-center justify-between px-4 lg:px-8">
            <p className="text-sm font-medium">Shop</p>
            <div className="text-sm text-white/90">Home - Shop</div>
          </div>
        </section>
        <div className="mx-auto mt-10 grid max-w-300 gap-8 px-4 lg:grid-cols-[270px_minmax(0,1fr)] lg:px-8">
          <div className="h-155 animate-pulse rounded-3xl bg-white" />
          <div className="h-155 animate-pulse rounded-3xl bg-white" />
        </div>
      </main>
    )
  }

  return (
    <main className="product-page bg-[#fafafa] pb-20">
      <section className="bg-red-500 py-8 text-white">
        <div className="mx-auto flex max-w-300 items-center justify-between px-4 lg:px-8">
          <p className="text-sm font-medium">Shop</p>
          <div className="text-sm text-white/90">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">-</span>
            <span>Shop</span>
          </div>
        </div>
      </section>

      <section className={`product-page__content mx-auto mt-10 grid max-w-300 gap-8 px-4 lg:px-8 ${isSidebarOpen ? 'lg:grid-cols-[270px_minmax(0,1fr)]' : 'lg:grid-cols-1'}`}>
        {isSidebarOpen && (
          <aside className="product-page__sidebar space-y-6">
            <SidebarSection title="Product Category">
              <div className="space-y-3 text-[13px] text-[#666]">
                {categories.map((category) => (
                  <label key={category.value} className="flex cursor-pointer items-center justify-between">
                    <span className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedCategory === category.value}
                        onChange={() => setSelectedCategory(selectedCategory === category.value ? '' : category.value)}
                        className="h-4.5 w-4.5 rounded border-[#ddd] text-red-500 focus:ring-red-500"
                      />
                      <span>{category.label}</span>
                    </span>
                    <span>[{category.count}]</span>
                  </label>
                ))}
              </div>
            </SidebarSection>
          </aside>
        )}

        <div className="product-page__body space-y-6">
          <div className="product-page__toolbar flex flex-col gap-4 rounded-2xl border border-[#ececec] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 text-[14px] text-[#666]">
              <button
                onClick={() => setIsSidebarOpen((current) => !current)}
                className={`grid h-14 w-14 place-items-center rounded-2xl transition ${isSidebarOpen ? 'bg-[#fff1f0] text-red-500 hover:bg-[#ffe7e4]' : 'border border-[#ececec] bg-white text-[#222] hover:border-red-200 hover:bg-[#fafafa]'}`}
                aria-label={isSidebarOpen ? 'Hide category sidebar' : 'Show category sidebar'}
                type="button"
              >
                {isSidebarOpen ? (
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                    <rect x="4" y="5" width="4" height="4" rx="1" />
                    <rect x="10" y="5" width="4" height="4" rx="1" />
                    <rect x="16" y="5" width="4" height="4" rx="1" />
                    <rect x="4" y="10" width="4" height="4" rx="1" />
                    <rect x="10" y="10" width="4" height="4" rx="1" />
                    <rect x="16" y="10" width="4" height="4" rx="1" />
                    <rect x="4" y="15" width="4" height="4" rx="1" />
                    <rect x="10" y="15" width="4" height="4" rx="1" />
                    <rect x="16" y="15" width="4" height="4" rx="1" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M4 5h16l-6 7v5l-4 2v-7L4 5z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
              <p>We found {sortedProducts.length} items for you!</p>
            </div>

            <div className="flex items-center gap-3 text-[14px] text-[#666]">
              <span>Sort By :</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="rounded-lg border border-[#e5e5e5] px-3 py-2 text-[14px] text-[#555] outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="title">Name</option>
              </select>
            </div>
          </div>

          {paginatedProducts.length === 0 ? (
            <div className="rounded-3xl border border-[#ececec] bg-white p-10 text-center text-[#888]">
              No products found.
            </div>
          ) : (
            <>
              <div className={`product-page__grid grid gap-5 sm:grid-cols-2 ${isSidebarOpen ? 'xl:grid-cols-3' : 'xl:grid-cols-4'}`}>
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onAdd={addToCart} />
                ))}
              </div>

              <div className="flex items-center justify-center gap-2 pt-2 text-[14px]">
                <button
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={page === 1}
                  className="rounded-lg border border-[#ececec] bg-white px-4 py-2 text-[#777] transition hover:border-red-500 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>

                {pageNumbers.map((pageNumber) => (
                  <button
                    key={pageNumber}
                    onClick={() => setPage(pageNumber)}
                    className={`h-9 min-w-9 rounded-lg border px-3 transition ${page === pageNumber ? 'border-red-500 bg-red-500 text-white' : 'border-[#ececec] bg-white text-[#777] hover:border-red-500 hover:text-red-500'}`}
                  >
                    {pageNumber}
                  </button>
                ))}

                <button
                  onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                  disabled={page === totalPages}
                  className="rounded-lg border border-[#ececec] bg-white px-4 py-2 text-[#777] transition hover:border-red-500 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  )
}

export default Product

import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { getProductById, getRelatedProducts } from '../service/product.service'
import { formatCategoryLabel, getOldPrice, getProductDetailPath, getProductImages } from '../utils/product'
import '../styles.responsive/ProductDetailPage.css'

const tabs = ['Description', 'Information', 'Review']

const StarRating = ({ rating }) => {
  const stars = Math.round(rating || 0)

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index} className={index < stars ? 'text-amber-400' : 'text-[#ddd]'}>★</span>
      ))}
      <span className="ml-2 text-[13px] text-[#888]">({Number(rating || 0).toFixed(1)} Review)</span>
    </div>
  )
}

const DetailRow = ({ label, value }) => (
  <div className="flex flex-wrap gap-2 text-[14px] leading-7">
    <span className="min-w-28 font-semibold text-[#222]">{label}:</span>
    <span className="text-[#666]">{value}</span>
  </div>
)

const RelatedCard = ({ product, onAdd }) => {
  const navigate = useNavigate()
  const oldPrice = getOldPrice(product.price, product.discountPercentage)

  return (
    <article
      onClick={() => navigate(getProductDetailPath(product.id))}
      className="product-detail-page__related-card cursor-pointer rounded-2xl border border-[#ededed] bg-white p-4 transition hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)]"
    >
      <div className="flex h-48 items-center justify-center rounded-xl bg-[#fafafa] p-4">
        <img src={product.thumbnail} alt={product.title} className="h-full max-h-40 w-auto object-contain" />
      </div>
      <p className="mt-4 text-[12px] text-[#9a9a9a]">{product.category}</p>
      <h3 className="mt-2 line-clamp-2 text-[15px] font-semibold leading-6 text-[#1a1a1a]">{product.title}</h3>
      <div className="mt-3 flex items-center gap-2">
        <span className="text-[16px] font-bold text-red-500">${product.price}</span>
        <span className="text-[13px] text-[#bbb] line-through">${oldPrice}</span>
      </div>
      <button
        onClick={(event) => {
          event.stopPropagation()
          onAdd(product)
        }}
        className="mt-4 w-full rounded-xl bg-red-500 py-2.5 text-[13px] font-bold text-white transition hover:bg-red-600"
      >
        Add To Cart
      </button>
    </article>
  )
}

const ProductDetailPage = () => {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('Description')

  useEffect(() => {
    let isMounted = true

    const loadProduct = async () => {
      setLoading(true)

      try {
        const data = await getProductById(id)
        const related = await getRelatedProducts(Number(id), data.category, 4)

        if (isMounted) {
          setProduct(data)
          setRelatedProducts(related)
          setActiveImage(data.images?.[0] || data.thumbnail)
          setQuantity(1)
        }
      } catch {
        if (isMounted) {
          setProduct(null)
          setRelatedProducts([])
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadProduct()

    return () => {
      isMounted = false
    }
  }, [id])

  const imageList = useMemo(() => {
    return getProductImages(product)
  }, [product])

  const oldPrice = product ? getOldPrice(product.price, product.discountPercentage) : '0.00'

  const categoryTitle = formatCategoryLabel(product?.category)

  const detailRows = product
    ? [
        { label: 'Brand', value: product.brand || 'Foodzy' },
        { label: 'Category', value: categoryTitle },
        { label: 'Stock', value: `${product.stock} items` },
        { label: 'SKU', value: product.sku || `SKU-${product.id}` },
        { label: 'Weight', value: product.weight ? `${product.weight} g` : '250 g' },
        { label: 'Warranty', value: product.warrantyInformation || 'Fresh quality guarantee' },
      ]
    : []

  const handleAddToCart = (item, count = 1) => {
    Array.from({ length: count }).forEach(() => addToCart(item))
  }

  if (loading) {
    return (
      <main className="product-detail-page bg-[#fafafa] pb-20">
        <section className="bg-red-500 py-8 text-white">
          <div className="mx-auto max-w-300 px-4 lg:px-8">
            <p className="text-sm font-medium">Product</p>
          </div>
        </section>
        <div className="mx-auto mt-10 grid max-w-300 gap-8 px-4 lg:grid-cols-[270px_minmax(0,1fr)] lg:px-8">
          <div className="h-155 animate-pulse rounded-3xl bg-white" />
          <div className="h-155 animate-pulse rounded-3xl bg-white" />
        </div>
      </main>
    )
  }

  if (!product) {
    return (
      <main className="product-detail-page bg-[#fafafa] pb-20">
        <section className="bg-red-500 py-8 text-white">
          <div className="mx-auto flex max-w-300 items-center justify-between px-4 lg:px-8">
            <p className="text-sm font-medium">Product</p>
            <Link to="/" className="text-sm text-white/90">Home - Product</Link>
          </div>
        </section>
        <div className="mx-auto max-w-300 px-4 py-20 text-center lg:px-8">
          <h1 className="text-[32px] font-bold text-[#1a1a1a]">Product topilmadi</h1>
          <Link to="/" className="mt-6 inline-flex rounded-xl bg-red-500 px-6 py-3 font-semibold text-white">Bosh sahifaga qaytish</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="product-detail-page bg-[#fafafa] pb-20">
      <section className="bg-red-500 py-8 text-white">
        <div className="mx-auto flex max-w-300 items-center justify-between px-4 lg:px-8">
          <p className="text-sm font-medium">Product</p>
          <div className="text-sm text-white/90">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">-</span>
            <span>Product</span>
          </div>
        </div>
      </section>

      <section className="product-detail-page__content mx-auto mt-10 grid max-w-300 gap-8 px-4 lg:grid-cols-[270px_minmax(0,1fr)] lg:px-8">
        <aside className="product-detail-page__sidebar space-y-6">
          <div className="rounded-3xl border border-[#ececec] bg-white p-6">
            <h2 className="text-[18px] font-bold text-[#1b1b1b]">Product Category</h2>
            <div className="mt-5 space-y-3 text-[14px] text-[#666]">
              <div className="flex items-center justify-between rounded-xl bg-[#fafafa] px-4 py-3">
                <span>{categoryTitle}</span>
                <span className="text-[#aaa]">[{product.stock}]</span>
              </div>
              {(product.tags || []).slice(0, 4).map((tag) => (
                <div key={tag} className="flex items-center justify-between rounded-xl bg-[#fafafa] px-4 py-3">
                  <span>{tag}</span>
                  <span className="text-[#aaa]">[{Math.max(4, product.stock - 2)}]</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#ececec] bg-white p-6">
            <h2 className="text-[18px] font-bold text-[#1b1b1b]">Product Tags</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {(product.tags || ['organic', 'fresh', 'healthy']).map((tag) => (
                <span key={tag} className="rounded-full bg-[#f5f5f5] px-3 py-2 text-[13px] text-[#666]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </aside>

        <div className="product-detail-page__body space-y-8">
          <div className="product-detail-page__hero-card rounded-3xl border border-[#ececec] bg-white p-6 lg:p-8">
            <div className="product-detail-page__hero-grid grid gap-8 xl:grid-cols-[420px_minmax(0,1fr)]">
              <div>
                <div className="flex h-105 items-center justify-center rounded-3xl bg-[#fafafa] p-8">
                  <img src={activeImage || product.thumbnail} alt={product.title} className="h-full max-h-80 w-auto object-contain" />
                </div>
                <div className="product-detail-page__thumbs mt-4 grid grid-cols-5 gap-3">
                  {imageList.slice(0, 5).map((image) => (
                    <button
                      key={image}
                      onClick={() => setActiveImage(image)}
                      className={`flex h-20 items-center justify-center rounded-2xl border p-2 transition ${activeImage === image ? 'border-red-500 bg-red-50' : 'border-[#ececec] bg-white'}`}
                    >
                      <img src={image} alt={product.title} className="h-full max-h-14 w-auto object-contain" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h1 className="text-[32px] font-bold leading-tight text-[#1a1a1a]">{product.title}</h1>
                <p className="mt-3 text-[15px] leading-7 text-[#777]">{product.description}</p>

                <div className="mt-4">
                  <StarRating rating={product.rating} />
                </div>

                <div className="mt-6 space-y-3">
                  {detailRows.map((item) => (
                    <DetailRow key={item.label} label={item.label} value={item.value} />
                  ))}
                </div>

                <div className="mt-8 flex items-end gap-3">
                  <span className="text-[34px] font-extrabold text-red-500">${product.price}</span>
                  <span className="pb-1 text-[18px] text-[#b8b8b8] line-through">${oldPrice}</span>
                </div>

                <div className="mt-6 rounded-2xl bg-[#fafafa] p-4 text-[14px] text-[#666]">
                  <p>Shipping: {product.shippingInformation || 'Free shipping on orders over $50'}</p>
                  <p className="mt-2">Availability: {product.availabilityStatus || 'In Stock'}</p>
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="inline-flex w-fit items-center rounded-xl border border-[#ececec]">
                    <button
                      onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                      className="px-4 py-3 text-lg text-[#444]"
                    >
                      -
                    </button>
                    <span className="min-w-12 text-center text-[15px] font-semibold text-[#222]">{quantity}</span>
                    <button
                      onClick={() => setQuantity((value) => Math.min(product.stock || 10, value + 1))}
                      className="px-4 py-3 text-lg text-[#444]"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => handleAddToCart(product, quantity)}
                    className="rounded-xl bg-red-500 px-8 py-3.5 text-[14px] font-bold text-white transition hover:bg-red-600"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="product-detail-page__tabs-card rounded-3xl border border-[#ececec] bg-white p-6 lg:p-8">
            <div className="flex flex-wrap gap-6 border-b border-[#f0f0f0] pb-4">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-[15px] font-semibold transition ${activeTab === tab ? 'text-red-500' : 'text-[#222]'}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === 'Description' && (
              <div className="pt-6 text-[14px] leading-8 text-[#777]">
                <p>{product.description}</p>
                <p className="mt-4">This product is carefully selected for fresh taste, clean ingredients, and reliable everyday quality.</p>
              </div>
            )}

            {activeTab === 'Information' && (
              <div className="space-y-2 pt-6">
                <DetailRow label="Return Policy" value={product.returnPolicy || '7 day return policy'} />
                <DetailRow label="Minimum Order" value={product.minimumOrderQuantity || 1} />
                <DetailRow label="Dimensions" value={product.dimensions ? `${product.dimensions.width} x ${product.dimensions.height} x ${product.dimensions.depth}` : 'Standard pack size'} />
              </div>
            )}

            {activeTab === 'Review' && (
              <div className="space-y-4 pt-6">
                {(product.reviews?.length ? product.reviews : [{ reviewerName: 'Foodzy Customer', comment: 'Very good quality product and fast delivery.', rating: product.rating }]).map((review, index) => (
                  <div key={`${review.reviewerName}-${index}`} className="rounded-2xl bg-[#fafafa] p-4">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-[15px] font-semibold text-[#222]">{review.reviewerName}</h3>
                      <span className="text-amber-400">{'★'.repeat(Math.round(review.rating || 4))}</span>
                    </div>
                    <p className="mt-2 text-[14px] leading-7 text-[#777]">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <section>
            <div className="mb-6 text-center">
              <h2 className="text-[32px] font-bold text-[#1a1a1a]">Popular Products</h2>
              <p className="mt-2 text-[14px] text-[#888]">Selected products similar to this item.</p>
            </div>

            <div className="product-detail-page__related-grid grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {relatedProducts.map((item) => (
                <RelatedCard key={item.id} product={item} onAdd={handleAddToCart} />
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}

export default ProductDetailPage

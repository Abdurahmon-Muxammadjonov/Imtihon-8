import { useEffect, useMemo, useState } from 'react'
import { useFormik } from 'formik'
import { Link } from 'react-router-dom'
import * as Yup from 'yup'
import { useCart } from '../context/CartContext.jsx'
import '../styles.responsive/Checkout.css'

const paymentLogos = ['VISA', 'Master', 'PayPal', 'Skrill', 'Maestro']

const checkoutSchema = Yup.object({
  email: Yup.string().email('Email format noto‘g‘ri').required('Email majburiy'),
  password: Yup.string().when('$accountType', {
    is: 'register',
    then: (schema) => schema.min(6, 'Parol kamida 6 ta belgidan iborat bo‘lsin').required('Parol majburiy'),
    otherwise: (schema) => schema.notRequired(),
  }),
  firstName: Yup.string().min(2, 'Ism juda qisqa').required('Ism majburiy'),
  lastName: Yup.string().min(2, 'Familiya juda qisqa').required('Familiya majburiy'),
  address: Yup.string().min(6, 'Manzilni to‘liqroq kiriting').required('Manzil majburiy'),
  city: Yup.string().notOneOf(['City'], 'Shaharni tanlang').required('Shahar majburiy'),
  postCode: Yup.string().min(4, 'Post code noto‘g‘ri').required('Post code majburiy'),
  country: Yup.string().notOneOf(['Country'], 'Davlatni tanlang').required('Davlat majburiy'),
  region: Yup.string().notOneOf(['Region/State'], 'Regionni tanlang').required('Region majburiy'),
  notes: Yup.string().max(300, 'Izoh 300 belgidan oshmasin'),
})

const SuccessBadge = ({ visible }) => (
  <div className={`pointer-events-none fixed inset-0 z-50 flex items-center justify-center px-4 transition-all duration-500 ${visible ? 'visible bg-black/20 opacity-100' : 'invisible opacity-0'}`}>
    <div className={`w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-[0_18px_45px_rgba(0,0,0,0.18)] transition-all duration-500 ${visible ? 'scale-100 translate-y-0' : 'translate-y-4 scale-95'}`}>
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf9f0] text-[30px]">
        ✅
      </div>
      <h3 className="mt-4 text-[24px] font-bold text-[#202020]">Buyurtma qabul qilindi</h3>
      <p className="mt-2 text-[14px] leading-6 text-[#727272]">
        Ma’lumotlaringiz muvaffaqiyatli yuborildi. Tez orada siz bilan bog‘lanamiz.
      </p>
    </div>
  </div>
)

const Checkout = () => {
  const { items, subtotal, clearCart } = useCart()
  const [accountType, setAccountType] = useState('register')
  const [checkoutOption, setCheckoutOption] = useState('new')
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [deliveryMethod, setDeliveryMethod] = useState('free')
  const [showSuccess, setShowSuccess] = useState(false)

  const deliveryCharge = useMemo(() => (deliveryMethod === 'flat' ? 5 : 0), [deliveryMethod])
  const total = useMemo(() => subtotal + deliveryCharge, [deliveryCharge, subtotal])

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      address: '',
      city: 'City',
      postCode: '',
      country: 'Country',
      region: 'Region/State',
      notes: '',
    },
    validationSchema: checkoutSchema,
    validateOnBlur: true,
    validateOnChange: true,
    context: { accountType },
    onSubmit: (_, { resetForm, setSubmitting }) => {
      if (items.length === 0) {
        setSubmitting(false)
        return
      }

      setShowSuccess(true)
      clearCart()
      resetForm()
      setSubmitting(false)
    },
  })

  useEffect(() => {
    if (!showSuccess) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setShowSuccess(false)
    }, 2600)

    return () => window.clearTimeout(timer)
  }, [showSuccess])

  const getFieldError = (fieldName) => (formik.touched[fieldName] && formik.errors[fieldName] ? formik.errors[fieldName] : '')

  return (
    <main className="checkout-page bg-white pb-20">
      <SuccessBadge visible={showSuccess} />
      <section className="bg-red-500 py-8 text-white">
        <div className="mx-auto flex max-w-300 items-center justify-between px-4 lg:px-8">
          <p className="text-sm font-medium">Checkout</p>
          <div className="text-sm text-white/90">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span>Checkout</span>
          </div>
        </div>
      </section>

      <section className="checkout-page__content mx-auto max-w-300 px-4 py-10 lg:px-8 lg:py-12">
        <form onSubmit={formik.handleSubmit}>
        <div className="checkout-page__grid grid gap-6 xl:grid-cols-[310px_minmax(0,1fr)]">
          <aside className="checkout-page__sidebar space-y-6">
            <div className="rounded-sm border border-[#ececec] bg-white p-5 shadow-[0_8px_22px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between border-b border-[#f0f0f0] pb-4">
                <h2 className="text-[18px] font-bold text-[#252525]">Summary</h2>
              </div>

              <div className="space-y-3 pt-4 text-[13px] text-[#707070]">
                <div className="flex items-center justify-between">
                  <span>Sub-Total</span>
                  <span className="font-medium text-[#252525]">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Delivery Charge</span>
                  <span className="font-medium text-[#252525]">${deliveryCharge.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#f0f0f0] pt-4 text-[15px] font-semibold text-[#252525]">
                <span>Total Amount</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <div className="mt-5 space-y-4 border-t border-[#f0f0f0] pt-5">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-[#f0f0f0] bg-white p-2">
                      <img src={item.thumbnail} alt={item.title} className="h-full w-full object-contain" loading="lazy" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 text-[13px] font-medium text-[#303030]">{item.title}</h3>
                      <div className="mt-1 flex items-center gap-2 text-[12px]">
                        <span className="font-semibold text-[#1fb16b]">${Number(item.price).toFixed(2)}</span>
                        <span className="text-[#b8b8b8] line-through">${(item.price / (1 - item.discountPercentage / 100)).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-sm border border-[#ececec] bg-white p-5 shadow-[0_8px_22px_rgba(0,0,0,0.03)]">
              <h2 className="text-[18px] font-bold text-[#252525]">Delivery Method</h2>
              <p className="mt-3 text-[12px] leading-6 text-[#8b8b8b]">
                Please select the preferred shipping method to use on this order.
              </p>
              <div className="mt-4 space-y-3 text-[13px] text-[#585858]">
                <label className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2">
                    <input type="radio" name="deliveryMethod" checked={deliveryMethod === 'free'} onChange={() => setDeliveryMethod('free')} className="text-red-500 focus:ring-red-500" />
                    <span>Free Shipping</span>
                  </span>
                  <span>Rate - $0.00</span>
                </label>
                <label className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2">
                    <input type="radio" name="deliveryMethod" checked={deliveryMethod === 'flat'} onChange={() => setDeliveryMethod('flat')} className="text-red-500 focus:ring-red-500" />
                    <span>Flat Rate</span>
                  </span>
                  <span>Rate - $5.00</span>
                </label>
              </div>
              <div className="mt-4">
                <p className="mb-2 text-[13px] text-[#555]">Add Comments About Your Order</p>
                <textarea
                  name="notes"
                  value={formik.values.notes}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="h-24 w-full rounded-sm border border-[#ececec] px-3 py-3 text-[13px] text-[#666] outline-none"
                />
                <p className="mt-1 text-[12px] text-[#ef6a6a]">{getFieldError('notes')}</p>
              </div>
            </div>

            <div className="rounded-sm border border-[#ececec] bg-white p-5 shadow-[0_8px_22px_rgba(0,0,0,0.03)]">
              <h2 className="text-[18px] font-bold text-[#252525]">Payment Method</h2>
              <p className="mt-3 text-[12px] leading-6 text-[#8b8b8b]">
                Please select the preferred payment method to use on this order.
              </p>
              <div className="mt-4 space-y-3 text-[13px] text-[#585858]">
                <label className="flex items-center gap-2">
                  <input type="radio" name="paymentMethod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="text-red-500 focus:ring-red-500" />
                  <span>Cash On Delivery</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="paymentMethod" checked={paymentMethod === 'online'} onChange={() => setPaymentMethod('online')} className="text-red-500 focus:ring-red-500" />
                  <span>PayPal</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="paymentMethod" checked={paymentMethod === 'bank'} onChange={() => setPaymentMethod('bank')} className="text-red-500 focus:ring-red-500" />
                  <span>Bank Transfer</span>
                </label>
              </div>
            </div>

            <div className="rounded-sm border border-[#ececec] bg-white p-5 shadow-[0_8px_22px_rgba(0,0,0,0.03)]">
              <h2 className="text-[18px] font-bold text-[#252525]">Payment Method</h2>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] font-semibold text-[#7a7a7a]">
                {paymentLogos.map((logo) => (
                  <span key={logo} className="rounded border border-[#ececec] px-2.5 py-1.5">{logo}</span>
                ))}
              </div>
            </div>
          </aside>

          <section className="checkout-page__main space-y-6">
            <div className="rounded-sm border border-[#ececec] bg-white p-5 shadow-[0_8px_22px_rgba(0,0,0,0.03)]">
              <h2 className="text-[20px] font-bold text-[#252525]">New Customer</h2>
              <p className="mt-2 text-[13px] font-medium text-[#454545]">Checkout Options</p>
              <div className="mt-4 flex flex-wrap items-center gap-6 text-[13px] text-[#666]">
                <label className="flex items-center gap-2">
                  <input type="radio" name="accountType" checked={accountType === 'register'} onChange={() => setAccountType('register')} className="text-red-500 focus:ring-red-500" />
                  <span>Register Account</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="accountType" checked={accountType === 'guest'} onChange={() => setAccountType('guest')} className="text-red-500 focus:ring-red-500" />
                  <span>Guest Account</span>
                </label>
              </div>
              <p className="mt-4 max-w-180 text-[12px] leading-6 text-[#8a8a8a]">
                By creating an account you will be able to shop faster, be up to date on an order status, and keep track of the orders you have previously made.
              </p>
              <button type="button" className="mt-5 rounded-md bg-[#ef4b43] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#e33d35]">
                Continue
              </button>
            </div>

            <div className="rounded-sm border border-[#ececec] bg-white p-5 shadow-[0_8px_22px_rgba(0,0,0,0.03)]">
              <h2 className="text-[20px] font-bold text-[#252525]">Returning Customer</h2>
              <div className="mt-4 grid gap-4">
                <div>
                  <label className="mb-2 block text-[13px] text-[#555]">Email Address</label>
                  <input
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    type="email"
                    placeholder="Enter your email address"
                    className={`w-full rounded-sm border px-4 py-3 text-[13px] text-[#666] outline-none ${getFieldError('email') ? 'border-[#ef6a6a]' : 'border-[#ececec]'}`}
                  />
                  <p className="mt-1 text-[12px] text-[#ef6a6a]">{getFieldError('email')}</p>
                </div>
                <div>
                  <label className="mb-2 block text-[13px] text-[#555]">Password</label>
                  <input
                    name="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    type="password"
                    placeholder="Enter your password"
                    className={`w-full rounded-sm border px-4 py-3 text-[13px] text-[#666] outline-none ${getFieldError('password') ? 'border-[#ef6a6a]' : 'border-[#ececec]'}`}
                  />
                  <p className="mt-1 text-[12px] text-[#ef6a6a]">{getFieldError('password')}</p>
                </div>
                <div className="flex items-center gap-4">
                  <button type="button" className="rounded-md bg-[#ef4b43] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#e33d35]">
                    Login
                  </button>
                  <button type="button" className="text-[12px] font-medium text-[#666] underline underline-offset-4 hover:text-[#ef4b43]">
                    Forgot Password?
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-[#ececec] bg-white p-5 shadow-[0_8px_22px_rgba(0,0,0,0.03)]">
              <h2 className="text-[20px] font-bold text-[#252525]">Billing Details</h2>
              <p className="mt-3 text-[13px] font-medium text-[#454545]">Checkout Options</p>
              <div className="mt-4 flex flex-wrap items-center gap-6 text-[13px] text-[#666]">
                <label className="flex items-center gap-2">
                  <input type="radio" name="checkoutOption" checked={checkoutOption === 'new'} onChange={() => setCheckoutOption('new')} className="text-red-500 focus:ring-red-500" />
                  <span>I want to use an existing address</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="checkoutOption" checked={checkoutOption === 'existing'} onChange={() => setCheckoutOption('existing')} className="text-red-500 focus:ring-red-500" />
                  <span>I want to use new address</span>
                </label>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[13px] text-[#555]">First Name*</label>
                  <input name="firstName" value={formik.values.firstName} onChange={formik.handleChange} onBlur={formik.handleBlur} placeholder="Enter your first name" className={`w-full rounded-sm border px-4 py-3 text-[13px] text-[#666] outline-none ${getFieldError('firstName') ? 'border-[#ef6a6a]' : 'border-[#ececec]'}`} />
                  <p className="mt-1 text-[12px] text-[#ef6a6a]">{getFieldError('firstName')}</p>
                </div>
                <div>
                  <label className="mb-2 block text-[13px] text-[#555]">Last Name*</label>
                  <input name="lastName" value={formik.values.lastName} onChange={formik.handleChange} onBlur={formik.handleBlur} placeholder="Enter your last name" className={`w-full rounded-sm border px-4 py-3 text-[13px] text-[#666] outline-none ${getFieldError('lastName') ? 'border-[#ef6a6a]' : 'border-[#ececec]'}`} />
                  <p className="mt-1 text-[12px] text-[#ef6a6a]">{getFieldError('lastName')}</p>
                </div>
                <div className="md:col-span-2">
                  <label className="mb-2 block text-[13px] text-[#555]">Address</label>
                  <input name="address" value={formik.values.address} onChange={formik.handleChange} onBlur={formik.handleBlur} placeholder="Address Line 1" className={`w-full rounded-sm border px-4 py-3 text-[13px] text-[#666] outline-none ${getFieldError('address') ? 'border-[#ef6a6a]' : 'border-[#ececec]'}`} />
                  <p className="mt-1 text-[12px] text-[#ef6a6a]">{getFieldError('address')}</p>
                </div>
                <div>
                  <label className="mb-2 block text-[13px] text-[#555]">City *</label>
                  <select name="city" value={formik.values.city} onChange={formik.handleChange} onBlur={formik.handleBlur} className={`w-full rounded-sm border px-4 py-3 text-[13px] text-[#666] outline-none ${getFieldError('city') ? 'border-[#ef6a6a]' : 'border-[#ececec]'}`}>
                    <option>City</option>
                    <option>Tashkent</option>
                    <option>Samarkand</option>
                    <option>Bukhara</option>
                  </select>
                  <p className="mt-1 text-[12px] text-[#ef6a6a]">{getFieldError('city')}</p>
                </div>
                <div>
                  <label className="mb-2 block text-[13px] text-[#555]">Post Code</label>
                  <input name="postCode" value={formik.values.postCode} onChange={formik.handleChange} onBlur={formik.handleBlur} placeholder="Post Code" className={`w-full rounded-sm border px-4 py-3 text-[13px] text-[#666] outline-none ${getFieldError('postCode') ? 'border-[#ef6a6a]' : 'border-[#ececec]'}`} />
                  <p className="mt-1 text-[12px] text-[#ef6a6a]">{getFieldError('postCode')}</p>
                </div>
                <div>
                  <label className="mb-2 block text-[13px] text-[#555]">Country *</label>
                  <select name="country" value={formik.values.country} onChange={formik.handleChange} onBlur={formik.handleBlur} className={`w-full rounded-sm border px-4 py-3 text-[13px] text-[#666] outline-none ${getFieldError('country') ? 'border-[#ef6a6a]' : 'border-[#ececec]'}`}>
                    <option>Country</option>
                    <option>Uzbekistan</option>
                    <option>Kazakhstan</option>
                    <option>Kyrgyzstan</option>
                  </select>
                  <p className="mt-1 text-[12px] text-[#ef6a6a]">{getFieldError('country')}</p>
                </div>
                <div>
                  <label className="mb-2 block text-[13px] text-[#555]">Region / State</label>
                  <select name="region" value={formik.values.region} onChange={formik.handleChange} onBlur={formik.handleBlur} className={`w-full rounded-sm border px-4 py-3 text-[13px] text-[#666] outline-none ${getFieldError('region') ? 'border-[#ef6a6a]' : 'border-[#ececec]'}`}>
                    <option>Region/State</option>
                    <option>Tashkent Region</option>
                    <option>Fergana</option>
                    <option>Andijan</option>
                  </select>
                  <p className="mt-1 text-[12px] text-[#ef6a6a]">{getFieldError('region')}</p>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  disabled={items.length === 0 || formik.isSubmitting}
                  className="rounded-md bg-[#ef4b43] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#e33d35] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Place Order
                </button>
              </div>
            </div>
          </section>
        </div>
        </form>
      </section>
    </main>
  )
}

export default Checkout
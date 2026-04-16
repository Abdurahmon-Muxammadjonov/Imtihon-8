import { useEffect, useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import foodgo from '../assets/foodgo.svg'
import foodgoBack from '../assets/foodgoback.png'
import g1 from '../assets/go1.svg'
import go2 from '../assets/go2.svg'
import go3 from '../assets/go3.svg'
import go4 from '../assets/go4.svg'
import go5 from '../assets/go5.svg'
import '../styles.responsive/SubscribeBanner.css'

const features = [
  {
    title: 'Best prices & offers',
    subtitle: 'Orders $50 or more',
    icon: g1,
  },
  {
    title: 'Free delivery',
    subtitle: '24/7 amazing services',
    icon: go2,
  },
  {
    title: 'Great daily deal',
    subtitle: 'When you sign up',
    icon: go3,
  },
  {
    title: 'Wide assortment',
    subtitle: 'Mega Discounts',
    icon: go4,
  },
  {
    title: 'Easy returns',
    subtitle: 'Within 30 days',
    icon: go5,
  },
]

const subscribeSchema = Yup.object({
  email: Yup.string()
    .email('Email format noto‘g‘ri')
    .matches(/@/, 'Email ichida @ bo‘lishi kerak')
    .required('Email kiritish majburiy'),
})

const SubscribeBanner = () => {
  const [showSuccess, setShowSuccess] = useState(false)

  const formik = useFormik({
    initialValues: {
      email: '',
    },
    validationSchema: subscribeSchema,
    onSubmit: (values, { resetForm, setSubmitting }) => {
      console.log('Subscribed email:', values.email)
      setShowSuccess(true)
      resetForm()
      setSubmitting(false)
    },
  })

  useEffect(() => {
    if (!showSuccess) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => {
      setShowSuccess(false)
    }, 2600)

    return () => window.clearTimeout(timeoutId)
  }, [showSuccess])

  const hasError = formik.touched.email && formik.errors.email

  return (
    <section className="subscribe-banner bg-white py-18">
      <div className="subscribe-banner__container mx-auto max-w-345 px-3 sm:px-4 lg:px-6">
        <div className="subscribe-banner__card mx-auto w-full overflow-hidden rounded-[26px] bg-[#111] shadow-[0_18px_40px_rgba(0,0,0,0.16)]">
          <div
            className="subscribe-banner__hero relative grid min-h-80 items-center overflow-hidden px-6 py-6 sm:px-8 lg:h-80 lg:grid-cols-[1fr_580px] lg:px-14"
            style={{ backgroundImage: `url(${foodgoBack})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(130,116,76,0.92)_0%,rgba(33,30,22,0.8)_42%,rgba(13,13,13,0.96)_100%)]" />

            <div className="relative z-10 -translate-y-2 max-w-160">
              <h2 className="max-w-152.5 text-[34px] font-bold leading-[1.08] tracking-[-0.8px] text-white sm:text-[42px] lg:text-[50px]">
                Stay home & get your daily needs from our shop
              </h2>
              <p className="mt-5 text-[16px] text-white/65 sm:text-[18px]">
                Start Your Daily Shopping with <span className="text-[#89c37c]">Nest Mart</span>
              </p>

              <form onSubmit={formik.handleSubmit} className="subscribe-banner__form relative mt-6 max-w-115">
                <div className="subscribe-banner__form-row flex overflow-hidden rounded-full bg-white p-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.18)]">
                  <div className="flex flex-1 items-center gap-3 px-5 text-[#bbb]">
                    <span className="text-[15px]">✈</span>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Your email address"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className="w-full bg-transparent text-[15px] text-[#666] outline-none placeholder:text-[#aaa]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-[#ff7b5c] px-8 py-4 text-[18px] font-semibold text-white transition duration-300 hover:bg-[#ff6b49] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                    disabled={formik.isSubmitting}
                  >
                    Subscribe
                  </button>
                </div>

                <div className="relative mt-3 min-h-6 pl-4">
                  <p
                    className={`text-[14px] text-[#ffb3a2] transition-all duration-300 ${
                      hasError ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
                    }`}
                  >
                    {hasError ? formik.errors.email : ' '}
                  </p>
                </div>

                <div
                  className={`pointer-events-none absolute left-0 top-[calc(100%+10px)] rounded-2xl bg-[#8fd28b] px-5 py-3 text-[14px] font-semibold text-[#173217] shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition-all duration-500 ${
                    showSuccess ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                  }`}
                >
                  Siz obuna bo‘ldingiz ✅
                </div>
              </form>
            </div>

            <div className="relative hidden h-full items-end justify-end lg:flex">
              <img
                src={foodgo}
                alt="Delivery groceries"
                className="pointer-events-none relative z-10 h-auto w-full max-w-127.5 -translate-y-2 object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="subscribe-banner__features mt-6 grid gap-0.75 rounded-[18px] bg-white p-0.75 md:grid-cols-2 xl:grid-cols-5">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="subscribe-banner__feature flex min-h-24 items-center gap-4 rounded-2xl bg-[#f7f8fb] px-6 py-5 transition duration-300 hover:bg-white"
            >
              <div className="flex h-15 w-15 shrink-0 items-center justify-center">
                <img
                  src={feature.icon}
                  alt=""
                  className="h-13 w-13 object-contain"
                  loading="lazy"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="text-[18px] font-semibold leading-tight text-[#2a2a2a]">{feature.title}</h3>
                <p className="mt-1 text-[14px] font-medium text-[#a5a5a5]">{feature.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SubscribeBanner
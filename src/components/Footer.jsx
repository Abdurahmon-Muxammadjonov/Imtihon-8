import { Link } from 'react-router-dom'
import foodLogo from '../assets/food2.svg'
import '../styles.responsive/Footer.css'

const contactItems = [
  {
    label: 'address',
    text: '51 Green St.Huntington ohio beach ontario, NY 11746 KY 4783, USA.',
  },
  {
    label: 'email',
    text: 'example@email.com',
  },
  {
    label: 'phone',
    text: '+91 123 4567890',
  },
]

const footerLinks = {
  Company: ['About Us', 'Delivery Information', 'Privacy Policy', 'Terms & Conditions', 'contact Us', 'Support Center'],
  Category: ['Dairy & Bakery', 'Fruits & Vegetable', 'Snack & Spice', 'Juice & Drinks', 'Chicken & Meat', 'Fast Food'],
}

const galleryImages = [
  'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&q=80',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&q=80',
  'https://images.unsplash.com/photo-1603046891744-761ec6704c1a?w=200&q=80',
  'https://images.unsplash.com/photo-1461354464878-ad92f492a5a0?w=200&q=80',
]

const ContactIcon = ({ label }) => {
  if (label === 'address') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M12 21s6-5.2 6-11a6 6 0 10-12 0c0 5.8 6 11 6 11z" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="10" r="2.2" />
      </svg>
    )
  }

  if (label === 'email') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M4 6h16v12H4z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 8l8 5 8-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path d="M6.5 4.5h3l1.4 3.6-1.8 1.8a15.2 15.2 0 006 6l1.8-1.8 3.6 1.4v3a1.5 1.5 0 01-1.6 1.5A16.4 16.4 0 014 6.1 1.5 1.5 0 015.5 4.5z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const SocialIcon = ({ kind }) => {
  if (kind === 'facebook') {
    return <span className="text-[17px] font-medium">f</span>
  }

  if (kind === 'x') {
    return <span className="text-[16px] font-medium">X</span>
  }

  if (kind === 'dribbble') {
    return (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M7 7.5c3 2 6.5 6.8 7.8 11" strokeLinecap="round" />
        <path d="M16.9 8.6c-2.2.5-6.4.9-10.4.4" strokeLinecap="round" />
        <path d="M6.6 15.5c2.4-1.5 6.9-2.2 10.8-1.3" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="4.5" y="4.5" width="15" height="15" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

const SendIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
    <path d="M20.7 3.3L3.9 10.5a.8.8 0 00.1 1.5l6.4 1.9 1.9 6.4a.8.8 0 001.5.1l7.2-16.8a.8.8 0 00-1-1.1zm-7.4 15.1l-1.3-4.2a.8.8 0 00-.5-.5l-4.2-1.3 10.1-4.3-4.1 10.3z" />
  </svg>
)

const AppleOutline = () => (
  <svg viewBox="0 0 90 90" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M50 18c1.6-6 6.9-10.2 13.4-10.4-1 6-6.3 10.3-13.4 10.4z" />
    <path d="M43.5 28.5c5.2 0 7.4 2.8 11 2.8 3.5 0 5.7-2.8 10.2-2.8 5.2 0 10.7 3.4 12.9 9.8-9.8 5.4-8.2 19.3 2.1 23.6-2.4 6.7-8.1 15.1-15.4 15.2-3.8.1-6.2-2.4-10.6-2.4-4.5 0-7 2.4-10.8 2.3-7.2-.1-12.5-7.7-14.9-14.3-3.4-9-2.8-22.2 7.2-30.2 3.1-2.5 6.6-4 8.3-4z" />
  </svg>
)

const ChiliOutline = () => (
  <svg viewBox="0 0 110 80" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M78 16c.9-6.5 5.4-11.8 11.8-14" />
    <path d="M78 16c-6.7-.7-12.8 1.2-17.5 5.3" strokeLinecap="round" />
    <path d="M18 56c0-12.5 10.2-22.7 22.8-22.7 2.4 0 4.8.4 7 1.1 5.5-8.4 15.2-13.8 26.2-13.8 5.9 0 11.4 1.6 16.2 4.5-4.7 18-19.5 31.9-38 36.2C37.8 64.7 18 64.4 18 56z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 57.5c6.5 7.4 19.8 8.7 34.5 5.8" strokeLinecap="round" />
  </svg>
)

const Footer = () => {
  return (
    <footer className="footer relative overflow-hidden border-t border-[#efefef] bg-[#fbfbfd] text-[#202020]">
      <div className="pointer-events-none absolute -left-5 top-33 hidden h-18 w-18 text-[#dedede] lg:block">
        <AppleOutline />
      </div>
      <div className="pointer-events-none absolute right-8 top-0 hidden h-10 w-10 text-[#dedede] lg:block">
        <AppleOutline />
      </div>
      <div className="pointer-events-none absolute bottom-4 right-45 hidden h-16 w-24 text-[#dedede] lg:block">
        <ChiliOutline />
      </div>

      <div className="footer__grid mx-auto grid max-w-300 gap-10 px-4 py-14 lg:grid-cols-[1.45fr_0.75fr_0.75fr_1.25fr] lg:px-8 xl:gap-16 xl:py-16">
        <div className="footer__brand max-w-88.75">
          <img src={foodLogo} alt="Foodzy" className="h-12.5 w-auto" />
          <p className="mt-4 max-w-82.5 text-[14px] leading-7 text-[#6d6d6d]">
            FoodTrove is the biggest market of grocery products. Get your daily needs from our store.
          </p>
          <div className="footer__contacts mt-7 space-y-4 text-[14px] text-[#6d6d6d]">
            {contactItems.map((item) => (
              <div key={item.label} className="flex items-start gap-3.5">
                <span className="mt-0.5 text-[#e26666]">
                  <ContactIcon label={item.label} />
                </span>
                <p className="max-w-85 leading-7">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {Object.entries(footerLinks).map(([title, items]) => (
          <div key={title} className="footer__links-column">
            <h3 className="text-[18px] font-bold text-[#1b1b1b]">{title}</h3>
            <ul className="mt-5 space-y-4 text-[14px] text-[#6d6d6d]">
              {items.map((item) => (
                <li key={item}>
                  <Link to="/" className="transition hover:text-[#e26666]">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer__newsletter">
          <h3 className="text-[18px] font-bold text-[#1b1b1b]">Subscribe Our Newsletter</h3>
          <div className="mt-5 flex overflow-hidden rounded-xl border border-[#ececec] bg-white shadow-[0_4px_10px_rgba(0,0,0,0.03)]">
            <input
              type="email"
              placeholder="Search here..."
              className="w-full px-4 py-3 text-[14px] text-[#666] outline-none placeholder:text-[#9b9b9b]"
            />
            <button className="grid w-14 place-items-center text-[#1f1f1f] transition hover:text-[#e26666]" type="button" aria-label="Send newsletter form">
              <SendIcon />
            </button>
          </div>

          <div className="mt-6 flex gap-3 text-[#232323]">
            {['facebook', 'x', 'dribbble', 'instagram'].map((item) => (
              <button key={item} className="grid h-8.5 w-8.5 place-items-center rounded-md border border-[#ececec] bg-white transition hover:border-[#e26666] hover:text-[#e26666]" type="button" aria-label={item}>
                <SocialIcon kind={item} />
              </button>
            ))}
          </div>

          <div className="footer__gallery mt-6 grid grid-cols-5 gap-3">
            {galleryImages.map((image) => (
              <img key={image} src={image} alt="Food" className="h-16 w-full rounded-lg object-cover" loading="lazy" />
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom mx-auto max-w-300 border-t border-[#ececec] px-4 py-5 text-center text-[15px] text-[#2b2b2b] lg:px-8">
        © 2025 <span className="text-[#e26666]">Foodzy</span>, All rights reserved.
      </div>
    </footer>
  )
}

export default Footer

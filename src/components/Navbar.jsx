import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import foodLogo from '../assets/food2.svg'
import { useCart } from '../context/CartContext.jsx'
import '../styles.responsive/Navbar.css'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Category', to: '/category' },
  { label: 'Products', to: '/products' },
  { label: 'Pages', to: '/pages' },
  { label: 'Blog', to: '/blog' },
  { label: 'Elements', to: '/elements' },
]

const withDropdown = new Set(['Category', 'Products', 'Pages', 'Blog', 'Elements'])

const ChevronIcon = () => (
  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M6 8l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M5.5 4.5h3l1.2 3.1-1.7 1.7a15.3 15.3 0 006.4 6.4l1.7-1.7 3.1 1.2v3A2.1 2.1 0 0117 20.5C10.1 20.1 3.9 13.9 3.5 7A2.1 2.1 0 015.5 4.5z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
  </svg>
)

const UserIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4.25 w-4.25" fill="none" stroke="currentColor" strokeWidth="1.9">
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 19c1.9-3.8 12.1-3.8 14 0" strokeLinecap="round" />
  </svg>
)

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4.25 w-4.25" fill="none" stroke="currentColor" strokeWidth="1.9">
    <path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const CartIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4.25 w-4.25" fill="none" stroke="currentColor" strokeWidth="1.9">
    <path d="M3 4h2l2.1 10.2a1 1 0 001 .8h9.7a1 1 0 001-.8L21 7H7" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="10" cy="19" r="1.3" />
    <circle cx="17" cy="19" r="1.3" />
  </svg>
)

const BurgerIcon = ({ open }) => (
  <span className={`navbar__burger-icon ${open ? 'is-open' : ''}`} aria-hidden="true">
    <span />
    <span />
    <span />
  </span>
)

const Navbar = () => {
  const { totalCount } = useCart()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('navbar-menu-open', isMobileMenuOpen)

    return () => {
      document.body.classList.remove('navbar-menu-open')
    }
  }, [isMobileMenuOpen])

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="navbar bg-white">
      <div className="navbar__top mx-auto flex h-10.5 max-w-300 items-center justify-between px-4 text-[13px] text-[#262626] lg:px-8">
        <div className="flex items-center">
          <nav className="navbar__desktop-nav hidden items-center gap-9 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="flex items-center gap-1.5 font-medium transition hover:text-[#f0b122]"
              >
                <span>{item.label}</span>
                {withDropdown.has(item.label) && <ChevronIcon />}
              </Link>
            ))}
          </nav>
        </div>
        <p className="hidden items-center gap-2.5 font-medium md:flex">
          <PhoneIcon />
          <span>+123 ( 456 ) ( 7890 )</span>
        </p>
      </div>

      <div className="navbar__main border-y border-[#e7e7e7]">
        <div className="navbar__main-inner mx-auto flex max-w-300 flex-col gap-4 px-4 py-3.5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="navbar__brand-row">
            <button
              type="button"
              className="navbar__mobile-toggle"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((value) => !value)}
            >
              <BurgerIcon open={isMobileMenuOpen} />
            </button>

            <Link to="/" className="flex items-center gap-3" onClick={closeMobileMenu}>
              <img src={foodLogo} alt="Foodzy" className="navbar__logo h-14.5 w-auto" />
            </Link>

            <Link to="/cart" className="navbar__mobile-cart relative flex items-center gap-2.5 hover:text-[#f0b122]" onClick={closeMobileMenu}>
              <CartIcon />
              {totalCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {totalCount}
                </span>
              )}
            </Link>
          </div>

          <Link to="/" className="navbar__desktop-logo flex items-center gap-3">
            <img src={foodLogo} alt="Foodzy" className="h-14.5 w-auto" />
          </Link>

          <div className="navbar__search flex h-12 flex-1 overflow-hidden rounded-md border border-[#bfd7d0] bg-white lg:mx-8 lg:max-w-160">
            <input
              type="text"
              placeholder="Search For items..."
              className="navbar__search-input w-full px-5 text-sm font-normal text-[#444] placeholder:text-[#9b9b9b] focus:outline-none"
            />
            <select className="navbar__search-select border-l border-[#d9dfdf] px-4 text-sm text-[#585858] outline-none">
              <option>All Categories</option>
            </select>
            <button className="navbar__search-button grid w-14 place-items-center bg-[#242424] text-white transition hover:bg-black">
              <SearchIcon />
            </button>
          </div>

          <div className="navbar__actions flex items-center gap-8 text-[15px] font-medium text-[#262626]">
            <Link to="/account" className="flex items-center gap-2.5 hover:text-[#f0b122]"><UserIcon />Account</Link>
            <Link to="/wishlist" className="flex items-center gap-2.5 hover:text-[#f0b122]"><HeartIcon />Wishlist</Link>
            <Link to="/cart" className="relative flex items-center gap-2.5 hover:text-[#f0b122]">
              <CartIcon />
              Cart
              {totalCount > 0 && (
                <span className="absolute -right-3 -top-2.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {totalCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      <div className={`navbar__overlay ${isMobileMenuOpen ? 'is-visible' : ''}`} onClick={closeMobileMenu} />

      <aside className={`navbar__drawer ${isMobileMenuOpen ? 'is-open' : ''}`} aria-hidden={!isMobileMenuOpen}>
        <div className="navbar__drawer-header">
          <img src={foodLogo} alt="Foodzy" className="h-12 w-auto" />
          <button type="button" className="navbar__drawer-close" onClick={closeMobileMenu} aria-label="Close menu">
            ×
          </button>
        </div>

        <nav className="navbar__drawer-nav">
          {navItems.map((item) => (
            <Link key={item.label} to={item.to} className="navbar__drawer-link" onClick={closeMobileMenu}>
              <span>{item.label}</span>
              {withDropdown.has(item.label) && <ChevronIcon />}
            </Link>
          ))}
        </nav>

        <div className="navbar__drawer-actions">
          <Link to="/account" className="navbar__drawer-action" onClick={closeMobileMenu}><UserIcon />Account</Link>
          <Link to="/wishlist" className="navbar__drawer-action" onClick={closeMobileMenu}><HeartIcon />Wishlist</Link>
          <Link to="/cart" className="navbar__drawer-action" onClick={closeMobileMenu}><CartIcon />Cart ({totalCount})</Link>
        </div>

        <p className="navbar__drawer-phone">
          <PhoneIcon />
          <span>+123 ( 456 ) ( 7890 )</span>
        </p>
      </aside>
    </header>
  )
}

export default Navbar

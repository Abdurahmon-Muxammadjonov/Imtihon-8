import { Link } from 'react-router-dom'
import '../styles.responsive/StaticPage.css'

const StaticPage = ({ title, description }) => {
  return (
    <main className="static-page min-h-[60vh] bg-[#fafafa]">
      <section className="bg-red-500 py-8 text-white">
        <div className="mx-auto flex max-w-300 items-center justify-between px-4 lg:px-8">
          <p className="text-sm font-medium">{title}</p>
          <div className="text-sm text-white/90">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">-</span>
            <span>{title}</span>
          </div>
        </div>
      </section>

      <section className="static-page__content mx-auto max-w-300 px-4 py-20 lg:px-8">
        <div className="static-page__card rounded-3xl border border-[#ececec] bg-white p-10 text-center shadow-sm">
          <h1 className="text-[38px] font-extrabold text-[#1a1a1a]">{title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-8 text-[#777]">{description}</p>
          <Link to="/" className="mt-8 inline-flex rounded-xl bg-red-500 px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-red-600">
            Bosh sahifaga qaytish
          </Link>
        </div>
      </section>
    </main>
  )
}

export default StaticPage

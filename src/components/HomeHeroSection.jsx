import heroFood from '../assets/food.svg'
import '../styles.responsive/HomeHeroSection.css'

const HomeHeroSection = () => {
  return (
    <section className="home-hero-section relative bg-[radial-gradient(circle_at_15%_15%,#6f5f3f_0%,#2e2219_35%,#1d1714_100%)]">
      <div className="absolute inset-0 bg-black/35" />
      <img
        src={heroFood}
        alt="Roast Turkey"
        className="home-hero-section__image relative w-full object-cover"
        style={{ maxHeight: '660px', objectPosition: 'center center' }}
      />
    </section>
  )
}

export default HomeHeroSection
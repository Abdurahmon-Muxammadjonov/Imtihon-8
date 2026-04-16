import HomeHeroSection from '../components/HomeHeroSection'
import ProductSection from '../components/ProductSection'
import DailyBestSells from '../components/DailyBestSells'
import StandoutDishes from '../components/StandoutDishes'
import DealsOfTheDay from '../components/DealsOfTheDay'
import WhyChooseUs from '../components/WhyChooseUs'
import SubscribeBanner from '../components/SubscribeBanner'

const homeSections = [
  ProductSection,
  DailyBestSells,
  StandoutDishes,
  DealsOfTheDay,
  WhyChooseUs,
  SubscribeBanner,
]

const HomePage = () => {
  return (
    <main className="bg-[#f7f7f7] text-[#1f1f1f]">
      <HomeHeroSection />

      {homeSections.map((SectionComponent) => (
        <SectionComponent key={SectionComponent.name} />
      ))}
    </main>
  )
}

export default HomePage

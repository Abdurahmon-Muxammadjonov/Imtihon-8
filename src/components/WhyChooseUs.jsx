import sam1 from '../assets/sam1.svg'
import menu from '../assets/menu.svg'
import bur1 from '../assets/bur1.svg'
import '../styles.responsive/WhyChooseUs.css'

const features = [
  {
    title: 'Convenient and Reliable',
    description: 'Whether you dine in, take out, or order delivery, our service is convenient, fast, and reliable, making mealtime hassle-free.',
    icon: sam1,
  },
  {
    title: 'Variety of Options',
    description: 'From hearty meals to light snacks, we offer a wide range of options to suit every taste and craving.',
    icon: menu,
  },
  {
    title: 'Eat Burger',
    description: 'Our burgers are grilled to perfection, with juicy patties and flavorful toppings that make every bite a delicious experience.',
    icon: bur1,
  },
]

const WhyChooseUs = () => {
  return (
    <section className="why-choose-us bg-white py-18">
      <div className="why-choose-us__container mx-auto grid max-w-300 gap-8 px-4 lg:grid-cols-[560px_minmax(0,1fr)] lg:items-start lg:px-8">
        <div className="why-choose-us__image-wrap overflow-hidden rounded-[30px] shadow-[0_18px_45px_rgba(0,0,0,0.06)]">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&q=80"
            alt="Healthy food"
            className="h-full min-h-88 w-full object-cover transition duration-500 hover:scale-105"
            loading="lazy"
          />
        </div>

        <div className="pt-1">
          <h2 className="text-[44px] font-bold leading-[1.12] tracking-[-1.2px] text-[#111] lg:text-[50px]">
            Why People Choose us?
          </h2>

          <div className="why-choose-us__list mt-8 space-y-6">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="why-choose-us__item flex cursor-pointer items-center gap-5 rounded-[22px] border border-[#f0f0f0] bg-white px-7 py-6 shadow-[0_10px_26px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(0,0,0,0.08)]"
              >
                <div className="grid h-17 w-17 shrink-0 place-items-center rounded-full border border-[#f3f3f3] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.05)] transition duration-300 hover:scale-105">
                  <img
                    src={feature.icon}
                    alt=""
                    className="h-10 w-10 object-contain"
                    loading="lazy"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3 className="text-[24px] font-semibold leading-tight text-[#111] transition-colors duration-300 hover:text-red-500">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 max-w-170 text-[16px] leading-8 text-[#4b4b4b]">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
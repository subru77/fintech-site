import Hero from '../components/home/Hero'
import Stats from '../components/home/Stats'
import Ticker from '../components/home/Ticker'
import Products from '../components/home/Products'
import HowItWorks from '../components/home/HowItWorks'
import Integrations from '../components/home/Integrations'
import Industries from '../components/home/Industries'
import Security from '../components/home/Security'
import Testimonial from '../components/home/Testimonial'
import FinalCTA from '../components/home/FinalCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Ticker />
      <Products />
      <HowItWorks />
      <Integrations />
      <Industries />
      <Security />
      <Testimonial />
      <FinalCTA />
    </>
  )
}

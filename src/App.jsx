import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedCategories from './components/FeaturedCategories'
import BestSellingProducts from './components/BestSellingProducts'
import PremiumBanner from './components/PremiumBanner'
import WhyChooseUs from './components/WhyChooseUs'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-svh bg-matte text-white antialiased">
      <Navbar />
      <main>
        <Hero />
        <FeaturedCategories />
        <BestSellingProducts />
        <PremiumBanner />
        <WhyChooseUs />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}

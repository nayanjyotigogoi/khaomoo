import Navbar from '@/components/navbar'
import CartDrawer from '@/components/cart-drawer'
import Footer from '@/components/footer'
import Hero from '@/components/home/hero'
import PickleShowcase from '@/components/home/pickle-showcase'
import KitchenPreview from '@/components/home/kitchen-preview'
import BestSellers from '@/components/home/best-sellers'
import HowItsMadePreview from '@/components/home/how-its-made-preview'
import LiveUpdates from '@/components/home/live-updates'
import Reviews from '@/components/home/reviews'
import FinalCta from '@/components/home/final-cta'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main>
        <Hero />
        <PickleShowcase />
        <KitchenPreview />
        <BestSellers />
        <HowItsMadePreview />
        <LiveUpdates />
        <Reviews />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}

'use client'
import Footer from '@/components/layout/Footer'
import Categories from '@/components/shop/Categories'
import Hero from '@/components/shop/Hero'
import PaymentSection from '@/components/shop/PaymentSection'
import ProductGrid from '@/components/shop/ProductGrid'
import PromoBanner from '@/components/shop/PromoBanner'
import { useRouter } from 'next/navigation'

export default function HomePage() {
  const router = useRouter()

  function handleCategorySelect(cat: string) {
    if (cat && cat !== 'all') {
      router.push(`/categoria/${encodeURIComponent(cat)}`)
    }
  }

  return (
    <>
      <Hero />
      <Categories onSelect={handleCategorySelect} selected="all" />
      <ProductGrid category="all" />
      <PromoBanner onSelectCategory={handleCategorySelect} />
      <PaymentSection />
      <Footer />
    </>
  )
}

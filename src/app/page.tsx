'use client'
import { Suspense, useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Hero from '@/components/shop/Hero'
import Categories from '@/components/shop/Categories'
import ProductGrid from '@/components/shop/ProductGrid'
import PromoBanner from '@/components/shop/PromoBanner'
import PaymentSection from '@/components/shop/PaymentSection'
import Footer from '@/components/layout/Footer'

function HomeContent() {
  const searchParams = useSearchParams()
  const catParam = searchParams.get('cat') || 'all'
  const [selectedCategory, setSelectedCategory] = useState<string>(catParam)

  useEffect(() => {
    setSelectedCategory(catParam)
  }, [catParam])

  return (
    <>
      <Hero />
      <Categories onSelect={setSelectedCategory} selected={selectedCategory} />
      <ProductGrid category={selectedCategory} />
      <PromoBanner onSelectCategory={setSelectedCategory} />
      <PaymentSection />
      <Footer />
    </>
  )
}

export default function HomePage() {
  return (
    <Suspense>
      <HomeContent />
    </Suspense>
  )
}

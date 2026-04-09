'use client'
import Footer from '@/components/layout/Footer'
import ProductCard from '@/components/shop/ProductCard'
import { useAdmin } from '@/lib/adminStore'
import { CATEGORIES } from '@/lib/products'

export default function CategoryPage({ params }: { params: { cat: string } }) {
  const categoryName = decodeURIComponent(params.cat)
  const { products } = useAdmin()

  const isValidCategory = CATEGORIES.includes(categoryName)
  const filtered = isValidCategory
    ? products.filter((p) => p.category === categoryName)
    : []

  return (
    <>
      <section className="max-w-screen-xl mx-auto px-6 pt-12 pb-20">
        {/* Header */}
        <div className="mb-10">
          <p className="text-xs text-brand-gray3 uppercase tracking-widest mb-2">Categoría</p>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight">{categoryName}</h1>
          <p className="text-sm text-brand-gray3 mt-2">{filtered.length} producto{filtered.length !== 1 ? 's' : ''}</p>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-brand-gray3">
            <div className="text-6xl mb-5">📦</div>
            <p className="font-display text-xl font-bold">No hay productos en esta categoría</p>
            <p className="text-sm mt-2">Pronto añadiremos más artículos.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
      <Footer />
    </>
  )
}

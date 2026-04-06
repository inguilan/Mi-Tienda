'use client'
import { useAdmin } from '@/lib/adminStore'
import ProductCard from './ProductCard'

export default function ProductGrid({ category }: { category: string }) {
  const { products } = useAdmin()
  const filtered = category === 'all' ? products : products.filter((p) => p.category === category)

  return (
    <section className="section-container" id="productos">
      <div className="flex justify-between items-end mb-10">
        <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
          {category === 'all' ? 'Destacados' : category}
        </h2>
        {category !== 'all' && (
          <span className="text-sm text-brand-gray3">{filtered.length} productos</span>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-brand-gray3">
          <div className="text-5xl mb-4">🔍</div>
          <p className="font-display text-lg font-bold">No hay productos en esta categoría</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}

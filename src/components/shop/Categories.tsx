'use client'
import { CATEGORIES, CATEGORY_ICONS } from '@/lib/products'

interface CategoriesProps {
  onSelect: (cat: string) => void
  selected: string
}

const CATEGORY_COUNTS: Record<string, string> = {
  Ropa: '120+ items',
  Belleza: '85 items',
  Vitaminas: '60 items',
  Tecnología: '95 items',
  Accesorios: '70 items',
}

export default function Categories({ onSelect, selected }: CategoriesProps) {
  return (
    <section className="section-container pb-0" id="categorias">
      <div className="flex justify-between items-end mb-10">
        <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">Categorías</h2>
        <button
          onClick={() => onSelect('all')}
          className="text-sm text-brand-gray3 underline underline-offset-4 hover:text-brand-black transition-colors bg-transparent border-none cursor-pointer"
        >
          Ver todo →
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`
              border rounded-2xl p-6 text-center cursor-pointer transition-all duration-200 bg-brand-white
              ${selected === cat
                ? 'border-brand-black -translate-y-1 shadow-sm'
                : 'border-brand-gray2 hover:border-brand-black hover:-translate-y-1'
              }
            `}
          >
            <span className="text-3xl block mb-3">{CATEGORY_ICONS[cat]}</span>
            <div className="font-display text-sm font-bold">{cat}</div>
            <div className="text-xs text-brand-gray3 mt-1">{CATEGORY_COUNTS[cat]}</div>
          </button>
        ))}
      </div>
    </section>
  )
}

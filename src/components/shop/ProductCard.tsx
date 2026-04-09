'use client'
import { Product } from '@/types'
import { useCart } from '@/lib/store'
import { formatPrice } from '@/lib/utils'
import { Heart, ShoppingCart } from 'lucide-react'
import { useState } from 'react'

const BADGE_STYLES: Record<string, string> = {
  promo: 'bg-red-600 text-white',
  new: 'bg-brand-green text-white',
  agotado: 'bg-brand-gray3 text-white',
}
const BADGE_LABELS: Record<string, string> = {
  promo: 'PROMO',
  new: 'NUEVO',
  agotado: 'AGOTADO',
}

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, toggleCart } = useCart()
  const [wished, setWished] = useState(false)

  function handleAdd(e: React.MouseEvent) {
    e.stopPropagation()
    if (!product.stock) return
    addItem(product, product.colors[0], product.sizes[0])
    toggleCart()
  }

  return (
    <div className="product-card group">
      {/* Image */}
      <div className="relative bg-brand-gray rounded-2xl aspect-[3/4] overflow-hidden mb-4 transition-colors duration-300 group-hover:bg-brand-gray2">
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
            </svg>
          </div>
        )}

        {/* Badges */}
        {!product.stock && (
          <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-brand-gray3 text-white tracking-wider">
            AGOTADO
          </span>
        )}
        {product.stock && product.badge && (
          <span className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wider ${BADGE_STYLES[product.badge]}`}>
            {BADGE_LABELS[product.badge]}
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={(e) => { e.stopPropagation(); setWished(!wished) }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer border-none"
        >
          <Heart size={14} fill={wished ? '#c0392b' : 'none'} stroke={wished ? '#c0392b' : '#0a0a0a'} />
        </button>
      </div>

      {/* Info */}
      <div className="text-xs text-brand-gray3 mb-1 uppercase tracking-wide">{product.brand}</div>
      <div className="font-display text-sm font-bold leading-snug mb-2">{product.name}</div>

      <div className="flex items-center gap-2 mb-3">
        <span className="font-semibold text-base">{formatPrice(product.price)}</span>
        {product.oldPrice && (
          <span className="text-sm text-brand-gray3 line-through">{formatPrice(product.oldPrice)}</span>
        )}
      </div>

      {/* Colors */}
      {product.colors.length > 1 && (
        <div className="flex gap-1 mb-3">
          {product.colors.slice(0, 3).map((c) => (
            <span key={c} className="text-[10px] text-brand-gray3 bg-brand-gray px-2 py-0.5 rounded-full">{c}</span>
          ))}
          {product.colors.length > 3 && <span className="text-[10px] text-brand-gray3">+{product.colors.length - 3}</span>}
        </div>
      )}

      {/* Actions */}
      <div className="product-actions flex gap-2">
        <button
          onClick={handleAdd}
          disabled={!product.stock}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer border-none
            ${product.stock ? 'bg-brand-black text-white hover:opacity-75' : 'bg-brand-gray2 text-brand-gray3 cursor-not-allowed'}`}
        >
          <ShoppingCart size={13} />
          {product.stock ? 'Agregar' : 'Sin stock'}
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); setWished(!wished) }}
          className="w-10 h-10 rounded-full border border-brand-gray2 flex items-center justify-center hover:border-brand-black transition-colors cursor-pointer bg-transparent"
        >
          <Heart size={14} fill={wished ? '#c0392b' : 'none'} stroke={wished ? '#c0392b' : '#0a0a0a'} />
        </button>
      </div>
    </div>
  )
}

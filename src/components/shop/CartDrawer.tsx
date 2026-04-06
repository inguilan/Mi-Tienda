'use client'
import { useCart } from '@/lib/store'
import { formatPrice } from '@/lib/utils'
import { X, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import CheckoutModal from './CheckoutModal'

export default function CartDrawer() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, total, clearCart } = useCart()
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
          onClick={toggleCart}
        />
      )}

      {/* Drawer */}
      <aside
        className={`fixed right-0 top-0 bottom-0 w-full max-w-sm bg-brand-white border-l border-brand-gray2 z-50 flex flex-col transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-5 border-b border-brand-gray2">
          <h3 className="font-display text-lg font-extrabold">Mi carrito</h3>
          <button onClick={toggleCart} className="bg-transparent border-none cursor-pointer text-brand-gray3 hover:text-brand-black transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-brand-gray3 gap-4">
              <ShoppingBag size={48} strokeWidth={1} />
              <p className="font-display font-bold">Tu carrito está vacío</p>
              <button onClick={toggleCart} className="btn-primary text-sm">Ver productos</button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item, i) => (
                <div key={`${item.id}-${i}`} className="flex gap-4 items-start py-4 border-b border-brand-gray2 last:border-0">
                  <div className="w-16 h-20 bg-brand-gray rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                    {item.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm font-bold leading-tight truncate">{item.name}</p>
                    {item.selectedColor && item.selectedColor !== 'Único' && (
                      <p className="text-xs text-brand-gray3 mt-0.5">{item.selectedColor}</p>
                    )}
                    {item.selectedSize && (
                      <p className="text-xs text-brand-gray3">Talla: {item.selectedSize}</p>
                    )}
                    <p className="text-sm font-semibold mt-1">{formatPrice(item.price)}</p>
                    {/* Quantity */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-full border border-brand-gray2 flex items-center justify-center hover:border-brand-black transition-colors cursor-pointer bg-transparent"
                      >
                        <Minus size={10} />
                      </button>
                      <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-full border border-brand-gray2 flex items-center justify-center hover:border-brand-black transition-colors cursor-pointer bg-transparent"
                      >
                        <Plus size={10} />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-brand-gray3 hover:text-brand-black transition-colors cursor-pointer bg-transparent border-none mt-1"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-brand-gray2">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-brand-gray3">Total</span>
              <span className="font-display text-xl font-extrabold">{formatPrice(total())}</span>
            </div>
            <button
              onClick={() => { toggleCart(); setCheckoutOpen(true) }}
              className="w-full btn-primary text-center justify-center"
            >
              Pagar ahora →
            </button>
            <button
              onClick={clearCart}
              className="w-full text-xs text-brand-gray3 mt-3 bg-transparent border-none cursor-pointer hover:text-brand-black transition-colors"
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </aside>

      <CheckoutModal isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </>
  )
}

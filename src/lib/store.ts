import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem, Product } from '@/types'

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, color?: string, size?: string) => void
  removeItem: (id: number) => void
  updateQuantity: (id: number, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  total: () => number
  count: () => number
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, color, size) => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.id === product.id && i.selectedColor === color && i.selectedSize === size
          )
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === product.id && i.selectedColor === color && i.selectedSize === size
                  ? { ...i, quantity: i.quantity + 1 }
                  : i
              ),
            }
          }
          return {
            items: [...state.items, { ...product, quantity: 1, selectedColor: color, selectedSize: size }],
          }
        })
      },

      removeItem: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: quantity <= 0
            ? state.items.filter((i) => i.id !== id)
            : state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
        })),

      clearCart: () => set({ items: [] }),

      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      total: () => get().items.reduce((acc, item) => acc + item.price * item.quantity, 0),

      count: () => get().items.reduce((acc, item) => acc + item.quantity, 0),
    }),
    { name: 'mitienda-cart' }
  )
)

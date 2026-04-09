import { Product } from '@/types'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PRODUCTS } from './products'

interface AdminStore {
  products: Product[]
  isAuthenticated: boolean
  whatsappNumber: string
  storeName: string
  promoActive: boolean
  login: (password: string) => boolean
  logout: () => void
  addProduct: (product: Omit<Product, 'id'>) => void
  updateProduct: (id: number, updates: Partial<Product>) => void
  deleteProduct: (id: number) => void
  toggleStock: (id: number) => void
  setWhatsapp: (number: string) => void
  setStoreName: (name: string) => void
  setPromo: (active: boolean) => void
}

export const useAdmin = create<AdminStore>()(
  persist(
    (set, get) => ({
      products: PRODUCTS,
      isAuthenticated: false,
      whatsappNumber: '+57 300 000 0000',
      storeName: 'MiTienda',
      promoActive: true,

      login: (password) => {
        if (password === 'Guzman2026') {
          set({ isAuthenticated: true })
          return true
        }
        return false
      },

      logout: () => set({ isAuthenticated: false }),

      addProduct: (product) =>
        set((state) => ({
          products: [
            ...state.products,
            { ...product, id: Date.now() },
          ],
        })),

      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),

      updateProduct: (id, updates) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        })),

      toggleStock: (id) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, stock: !p.stock } : p)),
        })),

      setWhatsapp: (number) => set({ whatsappNumber: number }),
      setStoreName: (name) => set({ storeName: name }),
      setPromo: (active) => set({ promoActive: active }),
    }),
    { name: 'mitienda-admin' }
  )
)

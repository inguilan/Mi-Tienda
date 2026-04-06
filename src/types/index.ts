export interface Product {
  id: number
  name: string
  brand: string
  category: string
  price: number
  oldPrice?: number
  emoji: string
  badge?: 'promo' | 'new' | 'agotado'
  stock: boolean
  colors: string[]
  sizes: string[]
  description: string
  images: string[]
}

export interface CartItem extends Product {
  quantity: number
  selectedColor?: string
  selectedSize?: string
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  paymentMethod: 'nequi' | 'bancolombia'
  customer: {
    name: string
    phone: string
    address: string
  }
  status: 'pending' | 'paid' | 'shipped' | 'delivered'
  createdAt: string
}

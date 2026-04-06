import type { Metadata } from 'next'
import { DM_Sans, Syne } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import CartDrawer from '@/components/shop/CartDrawer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500'],
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'MiTienda - Moda, Belleza y Tecnología',
  description: 'Tu tienda online de confianza en Colombia. Ropa, cremas, vitaminas, tecnología y más.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${dmSans.variable} ${syne.variable} font-sans bg-brand-white text-brand-black`}>
        <Navbar />
        <main>{children}</main>
        <CartDrawer />
        <WhatsAppButton />
      </body>
    </html>
  )
}

'use client'
import Link from 'next/link'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { useCart } from '@/lib/store'
import { useState } from 'react'

const NAV_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Ropa', href: '/?cat=Ropa' },
  { label: 'Belleza', href: '/?cat=Belleza' },
  { label: 'Tecnología', href: '/?cat=Tecnología' },
  { label: 'Vitaminas', href: '/?cat=Vitaminas' },
]

export default function Navbar() {
  const { count, toggleCart } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-brand-white/95 backdrop-blur-md border-b border-brand-gray2">
      <nav className="max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-display text-xl font-extrabold tracking-tight no-underline text-brand-black">
          ◆ MITIENDA
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8 list-none">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-sm font-medium tracking-wide text-brand-black no-underline transition-opacity hover:opacity-50"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <button
            onClick={toggleCart}
            className="relative flex items-center justify-center w-10 h-10 rounded-full border border-brand-gray2 hover:border-brand-black transition-colors cursor-pointer bg-transparent"
          >
            <ShoppingBag size={18} />
            {count() > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-black text-brand-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {count()}
              </span>
            )}
          </button>

          {/* Mobile menu */}
          <button
            className="md:hidden bg-transparent border-none cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-brand-gray2 bg-brand-white px-6 py-4">
          <ul className="list-none flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-brand-black no-underline"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}

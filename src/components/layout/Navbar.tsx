'use client'
import Link from 'next/link'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { useCart } from '@/lib/store'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Ropa', href: '/categoria/Ropa' },
  { label: 'Belleza', href: '/categoria/Belleza' },
  { label: 'Tecnología', href: '/categoria/Tecnolog%C3%ADa' },
  { label: 'Vitaminas', href: '/categoria/Vitaminas' },
]

function NavLinks({ mobile = false, onLinkClick }: { mobile?: boolean; onLinkClick?: () => void }) {
  const pathname = usePathname()

  return (
    <>
      {NAV_LINKS.map((link) => {
        const isActive =
          link.href === '/'
            ? pathname === '/'
            : pathname.startsWith('/categoria/') && decodeURIComponent(pathname) === decodeURIComponent(link.href)

        return (
          <li key={link.label}>
            <Link
              href={link.href}
              onClick={onLinkClick}
              className={`text-sm no-underline transition-all
                ${mobile ? 'block py-1' : 'tracking-wide'}
                ${isActive
                  ? 'font-extrabold text-brand-black border-b-2 border-brand-black pb-0.5'
                  : 'font-medium text-brand-black hover:opacity-50'
                }`}
            >
              {link.label}
            </Link>
          </li>
        )
      })}
    </>
  )
}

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
          <NavLinks />
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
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
            <NavLinks mobile onLinkClick={() => setMobileOpen(false)} />
          </ul>
        </div>
      )}
    </header>
  )
}

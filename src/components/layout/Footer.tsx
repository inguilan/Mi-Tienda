'use client'
import Link from 'next/link'
import { openWhatsApp } from '@/lib/utils'
import { useAdmin } from '@/lib/adminStore'

export default function Footer() {
  const { whatsappNumber, storeName } = useAdmin()

  return (
    <footer className="bg-brand-black text-white px-6 py-12 mt-16">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="font-display text-xl font-extrabold mb-3">◆ {storeName}</div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Tu destino favorito para moda, belleza y tecnología en Colombia.
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-widest uppercase text-white/40 mb-4">Tienda</h4>
            <ul className="list-none flex flex-col gap-2">
              {['Novedades', 'Promociones', 'Más vendidos', 'Outlet'].map((item) => (
                <li key={item}>
                  <span className="text-sm text-white/60 cursor-pointer hover:text-white transition-colors">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-widest uppercase text-white/40 mb-4">Ayuda</h4>
            <ul className="list-none flex flex-col gap-2">
              {['Envíos', 'Devoluciones', 'Guía de tallas', 'FAQ'].map((item) => (
                <li key={item}>
                  <span className="text-sm text-white/60 cursor-pointer hover:text-white transition-colors">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-widest uppercase text-white/40 mb-4">Contacto</h4>
            <ul className="list-none flex flex-col gap-2">
              <li>
                <button
                  onClick={() => openWhatsApp(whatsappNumber)}
                  className="text-sm text-white/60 hover:text-white transition-colors bg-transparent border-none cursor-pointer text-left"
                >
                  WhatsApp
                </button>
              </li>
              <li><span className="text-sm text-white/60 cursor-pointer hover:text-white transition-colors">Instagram</span></li>
              <li><span className="text-sm text-white/60 cursor-pointer hover:text-white transition-colors">Email</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-5 flex flex-col md:flex-row justify-between gap-2 text-xs text-white/30">
          <span>© 2025 {storeName}. Todos los derechos reservados.</span>
          <span>Hecho con ❤ en Colombia</span>
        </div>
      </div>
    </footer>
  )
}

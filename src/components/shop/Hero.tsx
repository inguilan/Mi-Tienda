'use client'
import { openWhatsApp } from '@/lib/utils'
import { useAdmin } from '@/lib/adminStore'

export default function Hero() {
  const { whatsappNumber } = useAdmin()

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 min-h-[88vh]">
      {/* Left */}
      <div className="flex flex-col justify-center px-8 md:px-12 py-16 border-b md:border-b-0 md:border-r border-brand-gray2">
        <span className="inline-flex self-start bg-brand-black text-white text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-8">
          Nueva colección 2025
        </span>

        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight mb-6">
          Tu estilo,<br />
          <em className="font-normal text-brand-gray3 not-italic">todo</em> en un<br />
          solo lugar
        </h1>

        <p className="text-base text-[#555] leading-relaxed max-w-md mb-10">
          Ropa, belleza, tecnología, vitaminas y más. Envíos a todo Colombia con los mejores precios garantizados.
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Ver catálogo
          </button>
          <button
            onClick={() => openWhatsApp(whatsappNumber)}
            className="btn-secondary"
          >
            Hablar por WhatsApp
          </button>
        </div>

        <div className="flex gap-10 mt-10">
          {[
            { num: '+500', label: 'Productos' },
            { num: '4.9★', label: 'Calificación' },
            { num: '32', label: 'Departamentos' },
          ].map((s) => (
            <div key={s.label} className="flex flex-col">
              <span className="font-display text-3xl font-extrabold tracking-tight">{s.num}</span>
              <span className="text-xs text-brand-gray3 mt-1 tracking-wide">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right visual */}
      <div className="bg-brand-gray grid grid-cols-2 grid-rows-2 gap-0.5 min-h-[400px]">
        <div className="col-span-2 bg-gradient-to-br from-[#f0ede8] to-[#e0ddd6] flex items-center justify-center text-8xl">
          🛍️
        </div>
        <div className="bg-brand-gray2 flex items-center justify-center text-5xl">👗</div>
        <div className="bg-brand-gray2 flex items-center justify-center text-5xl">📱</div>
      </div>
    </section>
  )
}

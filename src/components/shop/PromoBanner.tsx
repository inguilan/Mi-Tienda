'use client'
interface PromoBannerProps {
  onSelectCategory: (cat: string) => void
}

export default function PromoBanner({ onSelectCategory }: PromoBannerProps) {
  return (
    <section className="px-6 mb-16">
      <div className="max-w-screen-xl mx-auto">
        <div className="bg-brand-black text-white rounded-3xl px-8 md:px-12 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight tracking-tight mb-2">
              Hasta 40% off<br />en belleza & cremas
            </h2>
            <p className="text-white/60 text-sm">Ofertas por tiempo limitado. ¡No te quedes sin tu favorito!</p>
          </div>
          <button
            onClick={() => onSelectCategory('Belleza')}
            className="bg-white text-brand-black border-none px-7 py-3.5 rounded-full text-sm font-bold cursor-pointer hover:opacity-85 transition-opacity whitespace-nowrap font-sans"
          >
            Ver ofertas →
          </button>
        </div>
      </div>
    </section>
  )
}

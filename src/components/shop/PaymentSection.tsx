export default function PaymentSection() {
  const badges = [
    { icon: '📲', label: 'Nequi' },
    { icon: '🏛️', label: 'Bancolombia' },
    { icon: '🔒', label: 'Pago 100% seguro' },
    { icon: '📦', label: 'Envío a Colombia' },
    { icon: '↩️', label: 'Devoluciones fáciles' },
  ]

  return (
    <section className="bg-brand-gray border-t border-brand-gray2 px-6 py-12">
      <div className="max-w-screen-xl mx-auto">
        <h3 className="font-display text-lg font-bold mb-1">Métodos de pago seguros</h3>
        <p className="text-sm text-brand-gray3 mb-5">Paga con tu método favorito, 100% seguro y respaldado</p>
        <div className="flex flex-wrap gap-3">
          {badges.map((b) => (
            <div
              key={b.label}
              className="bg-brand-white border border-brand-gray2 rounded-xl px-4 py-2.5 text-sm font-semibold flex items-center gap-2"
            >
              <span className="text-lg">{b.icon}</span>
              {b.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

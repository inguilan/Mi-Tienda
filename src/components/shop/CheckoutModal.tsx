'use client'
import { useState } from 'react'
import { X, CheckCircle } from 'lucide-react'
import { useCart } from '@/lib/store'
import { formatPrice, generateOrderId, openWhatsApp } from '@/lib/utils'
import { useAdmin } from '@/lib/adminStore'

type PayMethod = 'nequi' | 'bancolombia'

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { items, total, clearCart } = useCart()
  const { whatsappNumber } = useAdmin()
  const [payMethod, setPayMethod] = useState<PayMethod>('nequi')
  const [step, setStep] = useState<'form' | 'success'>('form')
  const [form, setForm] = useState({ name: '', phone: '', address: '', email: '' })

  if (!isOpen) return null

  function handleSubmit() {
    if (!form.name || !form.phone || !form.address) return alert('Por favor completa todos los campos')
    const orderId = generateOrderId()
    const msg = `¡Hola! Quiero confirmar mi pedido ${orderId}.\n\nMétodo de pago: ${payMethod === 'nequi' ? 'Nequi' : 'Bancolombia'}\nTotal: ${formatPrice(total())}\nNombre: ${form.name}\nTeléfono: ${form.phone}\nDirección: ${form.address}`
    setStep('success')
    setTimeout(() => openWhatsApp(whatsappNumber, msg), 1000)
    clearCart()
  }

  function handleClose() {
    setStep('form')
    setForm({ name: '', phone: '', address: '', email: '' })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-brand-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="px-7 pt-7 pb-0 flex justify-between items-start">
          <h3 className="font-display text-xl font-extrabold">
            {step === 'form' ? 'Finalizar pedido' : '¡Pedido enviado!'}
          </h3>
          <button onClick={handleClose} className="bg-transparent border-none cursor-pointer text-brand-gray3 hover:text-brand-black transition-colors">
            <X size={20} />
          </button>
        </div>

        {step === 'success' ? (
          <div className="px-7 py-10 text-center">
            <div className="flex justify-center mb-5">
              <CheckCircle size={56} className="text-brand-green" strokeWidth={1.5} />
            </div>
            <p className="font-display text-lg font-bold mb-2">¡Pedido confirmado!</p>
            <p className="text-sm text-brand-gray3 leading-relaxed">
              Te estamos redirigiendo a WhatsApp para confirmar tu pago con {payMethod === 'nequi' ? 'Nequi' : 'Bancolombia'}.
            </p>
            <button onClick={handleClose} className="btn-primary mt-6">Cerrar</button>
          </div>
        ) : (
          <div className="px-7 py-6">
            {/* Payment methods */}
            <p className="text-xs font-bold tracking-widest uppercase text-brand-gray3 mb-3">Método de pago</p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { id: 'nequi' as PayMethod, icon: '📲', label: 'Nequi', color: '#6c1d5f' },
                { id: 'bancolombia' as PayMethod, icon: '🏛️', label: 'Bancolombia', color: '#FDDA24' },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setPayMethod(m.id)}
                  className={`border-2 rounded-2xl p-4 text-center cursor-pointer transition-all bg-transparent font-sans
                    ${payMethod === m.id ? 'border-brand-black bg-brand-gray' : 'border-brand-gray2 hover:border-brand-gray3'}`}
                >
                  <div className="text-3xl mb-1">{m.icon}</div>
                  <div className="text-sm font-bold">{m.label}</div>
                </button>
              ))}
            </div>

            {/* Payment info */}
            <div className="bg-brand-gray rounded-xl p-4 mb-5 text-sm">
              {payMethod === 'nequi' ? (
                <>
                  <p className="font-bold mb-1">Pago con Nequi</p>
                  <p className="text-brand-gray3 text-xs leading-relaxed">
                    Transfiere el valor exacto al número de Nequi registrado. Envía el comprobante por WhatsApp para confirmar tu pedido.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-bold mb-1">Pago con Bancolombia</p>
                  <p className="text-brand-gray3 text-xs leading-relaxed">
                    Realiza la transferencia a la cuenta Bancolombia registrada. Envía el comprobante por WhatsApp para confirmar tu pedido.
                  </p>
                </>
              )}
            </div>

            {/* Form */}
            <div className="flex flex-col gap-4 mb-5">
              {[
                { key: 'name', label: 'Nombre completo', placeholder: 'Tu nombre completo', type: 'text' },
                { key: 'phone', label: 'Teléfono', placeholder: '+57 300 000 0000', type: 'tel' },
                { key: 'address', label: 'Dirección de envío', placeholder: 'Calle, ciudad, departamento', type: 'text' },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-xs font-bold tracking-widest uppercase text-brand-gray3 mb-1.5">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full border-[1.5px] border-brand-gray2 rounded-xl px-4 py-2.5 text-sm font-sans outline-none focus:border-brand-black transition-colors"
                  />
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="flex justify-between items-center mb-4 pt-3 border-t border-brand-gray2">
              <span className="text-sm text-brand-gray3">{items.length} producto(s)</span>
              <span className="font-display text-lg font-extrabold">{formatPrice(total())}</span>
            </div>

            <button onClick={handleSubmit} className="w-full bg-brand-green text-white border-none py-3.5 rounded-full text-sm font-bold cursor-pointer hover:opacity-85 transition-opacity font-sans">
              Confirmar y pagar por WhatsApp ✓
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

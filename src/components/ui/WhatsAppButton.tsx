'use client'
import { useAdmin } from '@/lib/adminStore'
import { openWhatsApp } from '@/lib/utils'

export default function WhatsAppButton() {
  const { whatsappNumber } = useAdmin()

  return (
    <button
      onClick={() => openWhatsApp(whatsappNumber)}
      title="Hablar por WhatsApp"
      className="fixed bottom-8 right-8 z-30 w-14 h-14 rounded-full border-none cursor-pointer flex items-center justify-center text-2xl shadow-lg hover:scale-110 transition-transform"
      style={{ background: '#25D366', boxShadow: '0 4px 20px rgba(37,211,102,0.4)' }}
    >
      💬
    </button>
  )
}

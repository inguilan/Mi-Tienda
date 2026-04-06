export function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(price)
}

export function generateOrderId(): string {
  return 'ORD-' + Date.now().toString(36).toUpperCase()
}

export function openWhatsApp(number: string, message?: string): void {
  const clean = number.replace(/\s+/g, '').replace('+', '')
  const msg = encodeURIComponent(message || '¡Hola! Me interesa hacer un pedido.')
  window.open(`https://wa.me/${clean}?text=${msg}`, '_blank')
}

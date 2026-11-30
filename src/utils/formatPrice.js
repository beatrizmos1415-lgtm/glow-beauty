export function formatPrice(price, currency) {
  if (!Number.isFinite(price) || price <= 0) {
    return 'Preço indisponível'
  }

  try {
    return new Intl.NumberFormat('pt-PT', {
      style: 'currency',
      currency: currency || 'USD'
    }).format(price)
  } catch {
    return `${price.toFixed(2)} ${currency || ''}`
  }
}
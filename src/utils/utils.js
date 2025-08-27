export function formatDate(value, format = 'date') {
  const options = {}

  if (format.includes('date')) {
    options.day = '2-digit'
    options.month = 'long'
    options.year = 'numeric'
  }

  if (format.includes('time')) {
    options.hour = '2-digit'
    options.minute = '2-digit'
    options.second = '2-digit'
  }

  return new Intl.DateTimeFormat('kk-KZ', options).format(new Date(value))
}

export function formatCurrency(number, currency = 'KZT') {
  return new Intl.NumberFormat('kk-KZ', {
    style: 'currency',
    currency
  }).format(number)
}

export const USD_TO_INR_RATE = 85

export function convertLegacyUsdToInr(amount) {
  const converted = Number(amount) * USD_TO_INR_RATE
  return Number.isFinite(converted) ? Math.round(converted / 5) * 5 : 0
}

export function formatCurrency(amount, maximumFractionDigits = 2) {
  const value = Number(amount)
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: maximumFractionDigits === 0 ? 0 : 2,
    maximumFractionDigits,
  }).format(Number.isFinite(value) ? value : 0)
}

export const FREE_DELIVERY_THRESHOLD = convertLegacyUsdToInr(35)
export const DELIVERY_FEE = convertLegacyUsdToInr(4)
export const OPTION_PRICE = convertLegacyUsdToInr(0.75)

export const STORAGE_KEYS = {
  products: 'brew-bean-products', categories: 'brew-bean-categories', cart: 'brew-bean-cart',
  orders: 'brew-bean-orders', reservations: 'brew-bean-reservations', offers: 'brew-bean-offers',
  reviews: 'brew-bean-reviews', settings: 'brew-bean-settings', preferences: 'brew-bean-preferences',
}

export function loadValue(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return fallback
    const parsed = JSON.parse(raw)
    if (Array.isArray(fallback)) {
      const isValid = Array.isArray(parsed) && parsed.every((item) =>
        typeof fallback[0] === 'string'
          ? typeof item === 'string'
          : item !== null && typeof item === 'object' && !Array.isArray(item),
      )
      return isValid ? parsed : fallback
    }
    const isValidObject = parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)
    if (!isValidObject) return fallback
    return Object.entries(fallback).every(([key, value]) => typeof parsed[key] === typeof value)
      ? parsed
      : fallback
  } catch {
    return fallback
  }
}

export function readStoredArray(key) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return null
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.every((item) =>
      item !== null && typeof item === 'object' && !Array.isArray(item),
    ) ? parsed : null
  } catch {
    return null
  }
}

export function saveValue(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    window.dispatchEvent(new CustomEvent('brew-bean-storage-error'))
    return false
  }
}

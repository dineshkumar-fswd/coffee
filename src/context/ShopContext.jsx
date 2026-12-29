import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ShopContext } from './shopContextValue'
import { categories as initialCategories, menuExpansionCategories, menuExpansionProducts, starterOffers, starterProducts, starterReviews, starterSettings } from '../data/seed'
import { convertLegacyUsdToInr } from '../utils/currency'
import { loadValue, readStoredArray, saveValue, STORAGE_KEYS } from '../utils/storage'

const MENU_MIGRATION_KEY = 'brew-bean-menu-expansion'
const CURRENCY_MIGRATION_KEY = 'brew-bean-currency-inr'

function convertPriceFields(item) {
  return {
    ...item,
    ...(Number.isFinite(Number(item.price)) ? { price: convertLegacyUsdToInr(item.price) } : {}),
    ...(Number.isFinite(Number(item.basePrice)) ? { basePrice: convertLegacyUsdToInr(item.basePrice) } : {}),
  }
}

function convertOrderAmounts(order) {
  return {
    ...order,
    ...['subtotal', 'discount', 'delivery', 'total'].reduce((amounts, key) => (
      Number.isFinite(Number(order[key])) ? { ...amounts, [key]: convertLegacyUsdToInr(order[key]) } : amounts
    ), {}),
    items: Array.isArray(order.items) ? order.items.map(convertPriceFields) : order.items,
  }
}

function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => loadValue(STORAGE_KEYS[key], fallback))
  const current = useRef(value)
  const update = useCallback((next) => {
    const resolved = typeof next === 'function' ? next(current.current) : next
    if (!saveValue(STORAGE_KEYS[key], resolved)) return current.current
    current.current = resolved
    setValue(resolved)
    return resolved
  }, [key])
  return [value, update]
}

export function ShopProvider({ children }) {
  const [products, setProducts] = useStoredState('products', starterProducts)
  const [categories, setCategories] = useStoredState('categories', initialCategories)
  const [cart, setCart] = useStoredState('cart', [])
  const [orders, setOrders] = useStoredState('orders', [])
  const [reservations, setReservations] = useStoredState('reservations', [])
  const [offers, setOffers] = useStoredState('offers', starterOffers)
  const [reviews, setReviews] = useStoredState('reviews', starterReviews)
  const [settings, setSettings] = useStoredState('settings', starterSettings)
  const [preferences, setPreferences] = useStoredState('preferences', {})
  const migrationAttempted = useRef(false)

  useEffect(() => {
    if (migrationAttempted.current) return
    migrationAttempted.current = true
    const currencyMigrationPending = loadValue(CURRENCY_MIGRATION_KEY, { version: 0 }).version < 1
    const menuMigrationPending = loadValue(MENU_MIGRATION_KEY, { version: 0 }).version < 1

    const storedProducts = currencyMigrationPending ? readStoredArray(STORAGE_KEYS.products) : null
    const validStoredProducts = storedProducts?.every((product) => Number.isFinite(Number(product.price)))
    let nextProducts = validStoredProducts
      ? storedProducts.map(convertPriceFields)
      : products
    let productsChanged = Boolean(validStoredProducts)

    if (menuMigrationPending) {
      const productIds = new Set(nextProducts.map((product) => product.id))
      const missingProducts = menuExpansionProducts.filter((product) => !productIds.has(product.id))
      if (missingProducts.length) {
        nextProducts = [...nextProducts, ...missingProducts]
        productsChanged = true
      }
    }
    const productsSaved = !productsChanged || setProducts(nextProducts) === nextProducts

    const missingCategories = menuMigrationPending
      ? menuExpansionCategories.filter((category) => !categories.includes(category))
      : []
    const nextCategories = missingCategories.length ? [...categories, ...missingCategories] : categories
    const categoriesSaved = !missingCategories.length || setCategories(nextCategories) === nextCategories

    const storedCart = currencyMigrationPending ? readStoredArray(STORAGE_KEYS.cart) : null
    const nextCart = storedCart?.map(convertPriceFields)
    const cartSaved = !storedCart || setCart(nextCart) === nextCart

    const storedOrders = currencyMigrationPending ? readStoredArray(STORAGE_KEYS.orders) : null
    const nextOrders = storedOrders?.map(convertOrderAmounts)
    const ordersSaved = !storedOrders || setOrders(nextOrders) === nextOrders

    if (productsSaved && categoriesSaved && cartSaved && ordersSaved) {
      if (currencyMigrationPending) saveValue(CURRENCY_MIGRATION_KEY, { version: 1 })
      if (menuMigrationPending) saveValue(MENU_MIGRATION_KEY, { version: 1 })
    }
  }, [products, categories, setProducts, setCategories, setCart, setOrders])

  const addToCart = useCallback((product, options = {}) => {
    const item = {
      ...options, productId: product.id, name: product.name, image: product.image,
      category: product.category, basePrice: Number(product.price),
      price: Number(options.price ?? product.price), quantity: Number(options.quantity ?? 1),
    }
    const token = JSON.stringify([item.productId, item.size, item.temperature, item.extras, item.instructions])
    setCart((previous) => {
      const index = previous.findIndex((entry) =>
        JSON.stringify([entry.productId, entry.size, entry.temperature, entry.extras, entry.instructions]) === token,
      )
      if (index < 0) return [...previous, { ...item, key: `${item.productId}-${Date.now()}` }]
      return previous.map((entry, i) => i === index ? { ...entry, quantity: entry.quantity + item.quantity } : entry)
    })
  }, [setCart])
  const updateCartQuantity = useCallback((key, quantity) => setCart((previous) =>
    quantity <= 0 ? previous.filter((item) => item.key !== key) :
      previous.map((item) => item.key === key ? { ...item, quantity } : item),
  ), [setCart])
  const removeFromCart = useCallback((key) => setCart((previous) => previous.filter((item) => item.key !== key)), [setCart])
  const subtotal = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0)
  const totalItems = cart.reduce((sum, item) => sum + Number(item.quantity), 0)

  const value = useMemo(() => ({
    products, setProducts, categories, setCategories, cart, setCart, addToCart,
    updateCartQuantity, removeFromCart, orders, setOrders, reservations, setReservations,
    offers, setOffers, reviews, setReviews, settings, setSettings, preferences,
    setPreferences, subtotal, totalItems,
  }), [products, setProducts, categories, setCategories, cart, setCart, orders, setOrders,
    reservations, setReservations, offers, setOffers, reviews, setReviews, settings, setSettings,
    preferences, setPreferences, subtotal, totalItems, addToCart, updateCartQuantity, removeFromCart])
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function getDiscount(cart, offer, subtotal) {
  if (!offer?.active) return 0
  if (offer.type === 'bogo') {
    const eligible = cart
      .filter((item) => !['Burgers', 'Pasta', 'Maggi', 'Snacks', 'Desserts'].includes(item.category))
      .flatMap((item) => Array.from({ length: Math.max(0, Number(item.quantity) || 0) }, () => Number(item.price) || 0))
    return eligible.length >= 2 ? Math.min(...eligible) : 0
  }
  return subtotal * Math.min(Math.max(Number(offer.discount) || 0, 0) / 100, 1)
}

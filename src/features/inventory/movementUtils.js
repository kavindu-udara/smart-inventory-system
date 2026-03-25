export function createMovementEntry({ type, amount, productId, productName, quantityAfter }) {
  return {
    type,
    amount,
    productId,
    productName,
    quantityAfter,
    createdAt: new Date().toISOString(),
  }
}

export function applyStockMovement(currentQuantity, type, amount) {
  const normalizedAmount = Number(amount)
  const safeQuantity = Number(currentQuantity)

  if (!Number.isInteger(normalizedAmount) || normalizedAmount <= 0) {
    return null
  }

  if (type === 'stock-in') {
    return safeQuantity + normalizedAmount
  }

  if (type === 'stock-out') {
    return Math.max(0, safeQuantity - normalizedAmount)
  }

  if (type === 'adjust') {
    return Math.max(0, normalizedAmount)
  }

  return null
}

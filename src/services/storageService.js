export const PRODUCT_STORAGE_KEY = 'inventory-products'
export const INVENTORY_MOVEMENTS_KEY = 'inventory-movements'

export function loadProducts() {
  try {
    const rawValue = localStorage.getItem(PRODUCT_STORAGE_KEY)
    if (!rawValue) {
      return []
    }

    const parsed = JSON.parse(rawValue)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveProducts(products) {
  localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(products))
}

export function upsertProduct(product) {
  const products = loadProducts()
  const index = products.findIndex((item) => item.id === product.id)

  if (index === -1) {
    saveProducts([...products, product])
    return
  }

  const nextProducts = [...products]
  nextProducts[index] = product
  saveProducts(nextProducts)
}

export function removeProduct(productId) {
  const products = loadProducts()
  saveProducts(products.filter((item) => item.id !== productId))
}

export function findProductById(productId) {
  return loadProducts().find((item) => item.id === productId) ?? null
}

export function loadMovements() {
  try {
    const rawValue = localStorage.getItem(INVENTORY_MOVEMENTS_KEY)
    if (!rawValue) {
      return []
    }

    const parsed = JSON.parse(rawValue)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveMovements(movements) {
  localStorage.setItem(INVENTORY_MOVEMENTS_KEY, JSON.stringify(movements))
}

export function addMovement(movement) {
  const movements = loadMovements()
  saveMovements([movement, ...movements])
}

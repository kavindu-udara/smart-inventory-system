export function isRequired(value) {
  return String(value ?? '').trim().length > 0
}

export function isNonNegativeInteger(value) {
  const number = Number(value)
  return Number.isInteger(number) && number >= 0
}

export function isNonNegativeNumber(value) {
  const number = Number(value)
  return Number.isFinite(number) && number >= 0
}

export function validateProduct(values, existingSkus = [], currentProductId = '') {
  const errors = {}
  const normalizedSku = String(values.sku ?? '').trim().toLowerCase()

  if (!isRequired(values.name)) {
    errors.name = 'Product name is required.'
  }

  if (!isRequired(values.sku)) {
    errors.sku = 'SKU is required.'
  }

  if (!isRequired(values.category)) {
    errors.category = 'Category is required.'
  }

  if (!isRequired(values.location)) {
    errors.location = 'Location is required.'
  }

  if (!isNonNegativeInteger(values.quantity)) {
    errors.quantity = 'Quantity must be a whole number of 0 or more.'
  }

  if (!isNonNegativeNumber(values.unitPrice)) {
    errors.unitPrice = 'Unit price must be 0 or more.'
  }

  const skuTaken = existingSkus.some((item) => {
    if (!item?.sku) {
      return false
    }

    if (item.id === currentProductId) {
      return false
    }

    return item.sku.trim().toLowerCase() === normalizedSku
  })

  if (normalizedSku && skuTaken) {
    errors.sku = 'SKU must be unique.'
  }

  return errors
}

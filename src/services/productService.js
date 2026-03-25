import { v4 as uuidv4 } from 'uuid'

export function createProduct(input) {
  const now = new Date().toISOString()
  const id = uuidv4()

  return {
    id,
    ...normalizeFields(input),
    qrValue: JSON.stringify({ productId: id }),
    createdAt: now,
    updatedAt: now,
  }
}

export function updateProduct(existingProduct, input) {
  return {
    ...existingProduct,
    ...normalizeFields(input),
    updatedAt: new Date().toISOString(),
  }
}

function normalizeFields(input) {
  return {
    name: String(input.name ?? '').trim(),
    sku: String(input.sku ?? '').trim(),
    category: String(input.category ?? '').trim(),
    quantity: Number(input.quantity),
    unitPrice: Number(input.unitPrice),
    supplier: String(input.supplier ?? '').trim(),
    location: String(input.location ?? '').trim(),
    expiryDate: String(input.expiryDate ?? '').trim(),
    description: String(input.description ?? '').trim(),
  }
}

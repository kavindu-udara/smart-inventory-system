import { describe, expect, it } from 'vitest'
import { createProduct, updateProduct } from './productService'

describe('productService', () => {
  it('creates product with generated fields', () => {
    const product = createProduct({
      name: 'Scanner',
      sku: 'S-1',
      category: 'Electronics',
      quantity: '3',
      unitPrice: '10.25',
      location: 'A1',
    })

    expect(product.id).toBeTruthy()
    expect(product.quantity).toBe(3)
    expect(product.unitPrice).toBe(10.25)
    expect(product.qrValue).toContain(product.id)
    expect(product.createdAt).toBeTruthy()
  })

  it('updates editable fields while keeping id', () => {
    const base = createProduct({
      name: 'Scanner',
      sku: 'S-1',
      category: 'Electronics',
      quantity: '3',
      unitPrice: '10.25',
      location: 'A1',
    })

    const updated = updateProduct(base, {
      ...base,
      name: 'Scanner 2',
      quantity: 10,
    })

    expect(updated.id).toBe(base.id)
    expect(updated.name).toBe('Scanner 2')
    expect(updated.quantity).toBe(10)
    expect(Date.parse(updated.updatedAt)).not.toBeNaN()
  })
})

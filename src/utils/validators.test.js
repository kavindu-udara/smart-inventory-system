import { describe, expect, it } from 'vitest'
import { isNonNegativeInteger, isNonNegativeNumber, isRequired, validateProduct } from './validators'

describe('validators', () => {
  it('validates required values', () => {
    expect(isRequired('abc')).toBe(true)
    expect(isRequired('   ')).toBe(false)
  })

  it('validates integer quantity', () => {
    expect(isNonNegativeInteger(3)).toBe(true)
    expect(isNonNegativeInteger('2')).toBe(true)
    expect(isNonNegativeInteger(2.5)).toBe(false)
    expect(isNonNegativeInteger(-1)).toBe(false)
  })

  it('validates non-negative price', () => {
    expect(isNonNegativeNumber(0)).toBe(true)
    expect(isNonNegativeNumber('1.5')).toBe(true)
    expect(isNonNegativeNumber(-0.1)).toBe(false)
  })

  it('rejects duplicate sku and missing fields', () => {
    const errors = validateProduct(
      {
        name: '',
        sku: 'ABC-1',
        category: '',
        quantity: -1,
        unitPrice: -1,
        location: '',
      },
      [{ id: '1', sku: 'abc-1' }],
      '',
    )

    expect(errors.name).toBeTruthy()
    expect(errors.category).toBeTruthy()
    expect(errors.quantity).toBeTruthy()
    expect(errors.unitPrice).toBeTruthy()
    expect(errors.location).toBeTruthy()
    expect(errors.sku).toContain('unique')
  })
})

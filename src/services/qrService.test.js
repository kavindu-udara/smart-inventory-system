import { describe, expect, it } from 'vitest'
import { parseQrPayload } from './qrService'

describe('qrService', () => {
  it('parses json payload with product id', () => {
    expect(parseQrPayload('{"productId":"p-1"}')).toEqual({ productId: 'p-1' })
  })

  it('falls back to raw product id string', () => {
    expect(parseQrPayload('plain-id')).toEqual({ productId: 'plain-id' })
  })

  it('returns null for empty payload', () => {
    expect(parseQrPayload('')).toBeNull()
  })
})

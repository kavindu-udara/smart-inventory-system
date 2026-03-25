export function parseQrPayload(payload) {
  if (!payload) {
    return null
  }

  try {
    const parsed = JSON.parse(payload)
    return parsed?.productId ? parsed : null
  } catch {
    return { productId: String(payload).trim() }
  }
}

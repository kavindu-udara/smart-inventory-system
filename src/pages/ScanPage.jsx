import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import QRScanner from '../components/scanner/QRScanner'
import { applyStockMovement, createMovementEntry } from '../features/inventory/movementUtils'
import { parseQrPayload } from '../services/qrService'
import { addMovement, findProductById, upsertProduct } from '../services/storageService'

export default function ScanPage() {
  const [scanState, setScanState] = useState({
    rawValue: '',
    product: null,
    message: '',
    type: 'idle',
  })
  const [quickAmount, setQuickAmount] = useState(1)

  function handleScan(rawValue) {
    const parsed = parseQrPayload(rawValue)

    if (!parsed?.productId) {
      setScanState({
        rawValue,
        product: null,
        message: 'Invalid QR payload. Expected product identifier.',
        type: 'error',
      })
      return
    }

    const product = findProductById(parsed.productId)

    if (!product) {
      setScanState({
        rawValue,
        product: null,
        message: 'No product found for the scanned QR code.',
        type: 'warning',
      })
      return
    }

    setScanState({
      rawValue,
      product,
      message: 'Product found. You can open details below.',
      type: 'success',
    })
  }

  function handleQuickMovement(type) {
    if (!scanState.product) {
      return
    }

    const nextQuantity = applyStockMovement(scanState.product.quantity, type, quickAmount)
    if (nextQuantity === null) {
      setScanState((previous) => ({
        ...previous,
        message: 'Invalid movement amount. Use a positive whole number.',
        type: 'error',
      }))
      return
    }

    const nextProduct = {
      ...scanState.product,
      quantity: nextQuantity,
      updatedAt: new Date().toISOString(),
    }

    upsertProduct(nextProduct)
    addMovement(
      createMovementEntry({
        type,
        amount: Number(quickAmount),
        productId: nextProduct.id,
        productName: nextProduct.name,
        quantityAfter: nextQuantity,
      }),
    )

    setScanState((previous) => ({
      ...previous,
      product: nextProduct,
      message: `Inventory updated. New quantity: ${nextQuantity}.`,
      type: 'success',
    }))
  }

  return (
    <section className="space-y-4">
      <header>
        <h2 className="m-0 text-xl font-semibold text-slate-900">Scan Product QR</h2>
        <p className="mt-1 text-sm text-slate-600">
          Camera-based scan flow will resolve the product and open quick actions.
        </p>
      </header>
      <QRScanner onScan={handleScan} />

      {scanState.type !== 'idle' ? (
        <article
          className={`rounded-xl border p-4 text-sm ${
            scanState.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
              : scanState.type === 'warning'
                ? 'border-amber-200 bg-amber-50 text-amber-700'
                : 'border-rose-200 bg-rose-50 text-rose-700'
          }`}
        >
          <p className="m-0 font-semibold">{scanState.message}</p>
          <p className="m-0 mt-1 break-all text-xs">Raw: {scanState.rawValue}</p>

          {scanState.product ? (
            <div className="mt-2 space-y-2">
              <Link className="inline-flex font-semibold underline" to={`/products/${scanState.product.id}`}>
                Open {scanState.product.name} details
              </Link>

              <div className="flex flex-wrap items-end gap-2">
                <label className="flex flex-col gap-1 text-xs">
                  <span className="font-semibold">Qty</span>
                  <input
                    className="w-24 rounded-lg border border-slate-300 bg-white px-2 py-1"
                    type="number"
                    min="1"
                    step="1"
                    value={quickAmount}
                    onChange={(event) => setQuickAmount(event.target.value)}
                  />
                </label>
                <Button className="bg-emerald-600 px-3 py-1 text-xs hover:bg-emerald-700" onClick={() => handleQuickMovement('stock-in')}>
                  Stock In
                </Button>
                <Button className="bg-amber-600 px-3 py-1 text-xs hover:bg-amber-700" onClick={() => handleQuickMovement('stock-out')}>
                  Stock Out
                </Button>
              </div>
            </div>
          ) : null}
        </article>
      ) : null}
    </section>
  )
}

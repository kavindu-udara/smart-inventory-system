import { Link, useNavigate, useParams } from 'react-router-dom'
import { useMemo, useState } from 'react'
import Button from '../components/common/Button'
import ProductForm from '../components/product/ProductForm'
import ProductQR from '../components/product/ProductQR'
import { updateProduct } from '../services/productService'
import {
  addMovement,
  findProductById,
  loadMovements,
  loadProducts,
  removeProduct,
  upsertProduct,
} from '../services/storageService'
import { formatCurrency } from '../utils/formatters'
import { applyStockMovement, createMovementEntry } from '../features/inventory/movementUtils'

export default function ProductDetailsPage() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)
  const [movementType, setMovementType] = useState('stock-in')
  const [movementAmount, setMovementAmount] = useState(1)
  const [movementError, setMovementError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  const products = loadProducts()
  const product = findProductById(productId)
  const movementHistory = loadMovements().filter((item) => item.productId === productId)

  const initialValues = useMemo(() => {
    if (!product) {
      return undefined
    }

    return {
      name: product.name,
      sku: product.sku,
      category: product.category,
      quantity: product.quantity,
      unitPrice: product.unitPrice,
      supplier: product.supplier,
      location: product.location,
      expiryDate: product.expiryDate,
      description: product.description,
    }
  }, [product])

  function handleDelete() {
    removeProduct(productId)
    navigate('/products')
  }

  function handleUpdate(values) {
    if (!product) {
      return
    }

    const nextProduct = updateProduct(product, values)
    upsertProduct(nextProduct)
    setIsEditing(false)
    setRefreshKey((previous) => previous + 1)
  }

  function handleMovementSubmit(event) {
    event.preventDefault()

    if (!product) {
      return
    }

    const nextQuantity = applyStockMovement(product.quantity, movementType, movementAmount)

    if (nextQuantity === null) {
      setMovementError('Please enter a valid amount.')
      return
    }

    setMovementError('')

    const nextProduct = {
      ...product,
      quantity: nextQuantity,
      updatedAt: new Date().toISOString(),
    }

    upsertProduct(nextProduct)
    addMovement(
      createMovementEntry({
        type: movementType,
        amount: Number(movementAmount),
        productId: product.id,
        productName: product.name,
        quantityAfter: nextQuantity,
      }),
    )

    setRefreshKey((previous) => previous + 1)
  }

  if (!product) {
    return (
      <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="m-0 text-xl font-semibold text-slate-900">Product Not Found</h2>
        <p className="text-sm text-slate-600">This product may have been deleted or never existed.</p>
        <Link className="text-sm font-semibold text-teal-700 hover:text-teal-800" to="/products">
          Go back to product list
        </Link>
      </section>
    )
  }

  return (
    <section className="space-y-4">
      <header>
        <h2 className="m-0 text-xl font-semibold text-slate-900">Product Details</h2>
        <p className="mt-1 text-sm text-slate-600">Product ID: {productId}</p>
      </header>

      <div className="flex flex-wrap gap-2">
        <Button className="bg-teal-600 hover:bg-teal-700" onClick={() => setIsEditing((prev) => !prev)}>
          {isEditing ? 'Cancel Edit' : 'Edit Product'}
        </Button>
        <Button className="bg-rose-600 hover:bg-rose-700" onClick={handleDelete}>
          Delete Product
        </Button>
      </div>

      {isEditing ? (
        <ProductForm
          initialValues={initialValues}
          existingProducts={products}
          currentProductId={product.id}
          submitLabel="Update Product"
          onSubmit={handleUpdate}
        />
      ) : (
        <article key={refreshKey} className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-2">
          <Info label="Name" value={product.name} />
          <Info label="SKU" value={product.sku} />
          <Info label="Category" value={product.category} />
          <Info label="Quantity" value={String(product.quantity)} />
          <Info label="Unit Price" value={formatCurrency(product.unitPrice)} />
          <Info label="Supplier" value={product.supplier || '-'} />
          <Info label="Location" value={product.location} />
          <Info label="Expiry Date" value={product.expiryDate || '-'} />
          <Info label="Description" value={product.description || '-'} />
          <Info label="Updated" value={new Date(product.updatedAt).toLocaleString()} />
        </article>
      )}

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="m-0 text-base font-semibold text-slate-900">Inventory Actions</h3>
        <p className="mt-1 text-sm text-slate-600">Update stock with stock-in, stock-out, or adjust quantity.</p>

        <form className="mt-4 grid gap-3 sm:grid-cols-3" onSubmit={handleMovementSubmit}>
          <label className="flex flex-col gap-1 text-sm text-slate-700">
            <span className="font-medium">Action</span>
            <select
              className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-teal-500/40 focus:ring"
              value={movementType}
              onChange={(event) => setMovementType(event.target.value)}
            >
              <option value="stock-in">Stock In (+)</option>
              <option value="stock-out">Stock Out (-)</option>
              <option value="adjust">Adjust To</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm text-slate-700">
            <span className="font-medium">Amount</span>
            <input
              className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-teal-500/40 focus:ring"
              type="number"
              min="1"
              step="1"
              value={movementAmount}
              onChange={(event) => setMovementAmount(event.target.value)}
            />
          </label>

          <div className="flex items-end">
            <Button className="w-full bg-teal-600 hover:bg-teal-700" type="submit">
              Apply Movement
            </Button>
          </div>
        </form>

        {movementError ? <p className="mt-2 text-sm text-rose-700">{movementError}</p> : null}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="m-0 text-base font-semibold text-slate-900">Movement History</h3>
        {movementHistory.length === 0 ? (
          <p className="mt-2 text-sm text-slate-600">No inventory movements recorded yet.</p>
        ) : (
          <ul className="mt-3 space-y-2 p-0">
            {movementHistory.slice(0, 8).map((movement) => (
              <li
                key={`${movement.productId}-${movement.createdAt}-${movement.type}`}
                className="list-none rounded-lg border border-slate-100 bg-slate-50 px-3 py-2"
              >
                <p className="m-0 text-sm font-medium text-slate-900">
                  {movement.type} - {movement.amount}
                </p>
                <p className="m-0 text-xs text-slate-600">
                  Qty after: {movement.quantityAfter} at {new Date(movement.createdAt).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <ProductQR
        value={product.qrValue || productId || 'pending-product-id'}
        downloadName={`qr-${product.sku || product.id}`}
      />
    </section>
  )
}

function Info({ label, value }) {
  return (
    <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-medium text-slate-900">{value}</p>
    </div>
  )
}

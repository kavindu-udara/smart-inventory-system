import { useMemo, useState } from 'react'
import Input from '../common/Input'
import Button from '../common/Button'
import { validateProduct } from '../../utils/validators'

const EMPTY_VALUES = {
  name: '',
  sku: '',
  category: '',
  quantity: 0,
  unitPrice: 0,
  supplier: '',
  location: '',
  expiryDate: '',
  description: '',
}

export default function ProductForm({
  initialValues = EMPTY_VALUES,
  existingProducts = [],
  currentProductId = '',
  submitLabel = 'Save Product',
  onSubmit,
}) {
  const [values, setValues] = useState({ ...EMPTY_VALUES, ...initialValues })
  const [errors, setErrors] = useState({})

  const existingSkus = useMemo(() => {
    return existingProducts.map((item) => ({ id: item.id, sku: item.sku }))
  }, [existingProducts])

  function handleChange(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validateProduct(values, existingSkus, currentProductId)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    onSubmit?.(values)
  }

  return (
    <form className="space-y-4 rounded-xl border border-slate-200 bg-white p-5" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Input
            id="product-name"
            name="name"
            label="Product Name"
            placeholder="Wireless Barcode Scanner"
            value={values.name}
            onChange={handleChange}
            required
          />
          {errors.name ? <p className="mt-1 text-xs text-red-600">{errors.name}</p> : null}
        </div>

        <div>
          <Input
            id="product-sku"
            name="sku"
            label="SKU"
            placeholder="INV-1001"
            value={values.sku}
            onChange={handleChange}
            required
          />
          {errors.sku ? <p className="mt-1 text-xs text-red-600">{errors.sku}</p> : null}
        </div>

        <div>
          <Input
            id="product-category"
            name="category"
            label="Category"
            placeholder="Electronics"
            value={values.category}
            onChange={handleChange}
            required
          />
          {errors.category ? <p className="mt-1 text-xs text-red-600">{errors.category}</p> : null}
        </div>

        <div>
          <Input
            id="product-quantity"
            name="quantity"
            label="Quantity"
            type="number"
            min="0"
            placeholder="0"
            value={values.quantity}
            onChange={handleChange}
            required
          />
          {errors.quantity ? <p className="mt-1 text-xs text-red-600">{errors.quantity}</p> : null}
        </div>

        <div>
          <Input
            id="product-unit-price"
            name="unitPrice"
            label="Unit Price"
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={values.unitPrice}
            onChange={handleChange}
            required
          />
          {errors.unitPrice ? <p className="mt-1 text-xs text-red-600">{errors.unitPrice}</p> : null}
        </div>

        <div>
          <Input
            id="product-location"
            name="location"
            label="Location"
            placeholder="Aisle A - Rack 2"
            value={values.location}
            onChange={handleChange}
            required
          />
          {errors.location ? <p className="mt-1 text-xs text-red-600">{errors.location}</p> : null}
        </div>

        <Input
          id="product-supplier"
          name="supplier"
          label="Supplier"
          placeholder="North Hub Supplies"
          value={values.supplier}
          onChange={handleChange}
        />

        <Input
          id="product-expiry"
          name="expiryDate"
          label="Expiry Date"
          type="date"
          value={values.expiryDate}
          onChange={handleChange}
        />

        <label className="flex w-full flex-col gap-1 text-sm text-slate-700 sm:col-span-2" htmlFor="product-description">
          <span className="font-medium">Description</span>
          <textarea
            id="product-description"
            name="description"
            className="min-h-24 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-teal-500/40 transition focus:ring"
            value={values.description}
            onChange={handleChange}
            placeholder="Optional notes about this product."
          />
        </label>
      </div>
      <Button type="submit">{submitLabel}</Button>
    </form>
  )
}

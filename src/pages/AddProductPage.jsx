import { useNavigate } from 'react-router-dom'
import ProductForm from '../components/product/ProductForm'
import { createProduct } from '../services/productService'
import { loadProducts, upsertProduct } from '../services/storageService'

export default function AddProductPage() {
  const navigate = useNavigate()
  const products = loadProducts()

  function handleCreate(values) {
    const product = createProduct(values)
    upsertProduct(product)
    navigate(`/products/${product.id}`)
  }

  return (
    <section className="space-y-4">
      <header>
        <h2 className="m-0 text-xl font-semibold text-slate-900">Add Product</h2>
        <p className="mt-1 text-sm text-slate-600">
          Create a new product with required inventory details.
        </p>
      </header>
      <ProductForm existingProducts={products} onSubmit={handleCreate} />
    </section>
  )
}

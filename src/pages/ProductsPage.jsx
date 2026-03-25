import { useMemo, useState } from 'react'
import ProductTable from '../components/product/ProductTable'
import { loadProducts } from '../services/storageService'

export default function ProductsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sortBy, setSortBy] = useState('updatedAt')

  const products = loadProducts()

  const categories = useMemo(() => {
    return ['all', ...new Set(products.map((item) => item.category).filter(Boolean))]
  }, [products])

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    const next = products.filter((product) => {
      const matchesSearch =
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.sku.toLowerCase().includes(normalizedSearch)

      const matchesCategory = category === 'all' || product.category === category

      return matchesSearch && matchesCategory
    })

    return next.sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name)
      }

      if (sortBy === 'quantity') {
        return b.quantity - a.quantity
      }

      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    })
  }, [category, products, search, sortBy])

  return (
    <section className="space-y-4">
      <header>
        <h2 className="m-0 text-xl font-semibold text-slate-900">Products</h2>
        <p className="mt-1 text-sm text-slate-600">
          Search products, filter by category, and monitor inventory status.
        </p>
      </header>

      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-3">
        <label className="flex flex-col gap-1 text-sm text-slate-700">
          <span className="font-medium">Search</span>
          <input
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-teal-500/40 focus:ring"
            placeholder="Search name or SKU"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-slate-700">
          <span className="font-medium">Category</span>
          <select
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-teal-500/40 focus:ring"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === 'all' ? 'All Categories' : item}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm text-slate-700">
          <span className="font-medium">Sort By</span>
          <select
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-teal-500/40 focus:ring"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="updatedAt">Recently Updated</option>
            <option value="name">Name</option>
            <option value="quantity">Quantity</option>
          </select>
        </label>
      </div>

      <ProductTable products={filteredProducts} />
    </section>
  )
}

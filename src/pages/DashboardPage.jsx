import { loadProducts } from '../services/storageService'
import { LOW_STOCK_THRESHOLD } from '../utils/constants'

export default function DashboardPage() {
  const products = loadProducts()
  const lowStockCount = products.filter((item) => item.quantity <= LOW_STOCK_THRESHOLD).length

  const stats = [
    { label: 'Total Products', value: String(products.length) },
    { label: 'Low Stock', value: String(lowStockCount) },
    { label: 'Recent Scans', value: '0' },
  ]

  return (
    <section className="space-y-5">
      <header>
        <h2 className="m-0 text-xl font-semibold text-slate-900">Dashboard</h2>
        <p className="mt-1 text-sm text-slate-600">
          Inventory summary and quick status checks.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        {stats.map((item) => (
          <article key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">{item.label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{item.value}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

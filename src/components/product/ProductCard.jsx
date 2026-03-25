export default function ProductCard({ product }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="m-0 text-lg font-semibold text-slate-900">{product?.name ?? 'Product Name'}</h3>
      <p className="mt-1 text-sm text-slate-600">SKU: {product?.sku ?? 'INV-0000'}</p>
      <p className="mt-1 text-sm text-slate-600">Stock: {product?.quantity ?? 0}</p>
    </article>
  )
}

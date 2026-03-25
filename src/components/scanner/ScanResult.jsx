export default function ScanResult({ value }) {
  if (!value) {
    return (
      <p className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-600">
        No QR scan result yet.
      </p>
    )
  }

  return (
    <div className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
      <p className="m-0 font-semibold">Last scanned value</p>
      <p className="m-0 break-all text-xs">{value}</p>
    </div>
  )
}

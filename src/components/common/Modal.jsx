export default function Modal({ isOpen, title, children }) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-lg">
        <h3 className="m-0 text-lg font-semibold text-slate-900">{title}</h3>
        <div className="mt-3 text-sm text-slate-700">{children}</div>
      </div>
    </div>
  )
}

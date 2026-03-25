export default function Input({ label, id, className = '', ...props }) {
  return (
    <label htmlFor={id} className="flex w-full flex-col gap-1 text-sm text-slate-700">
      <span className="font-medium">{label}</span>
      <input
        id={id}
        className={`w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-teal-500/40 transition focus:ring ${className}`}
        {...props}
      />
    </label>
  )
}

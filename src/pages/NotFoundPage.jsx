import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 text-center">
      <h2 className="m-0 text-xl font-semibold text-slate-900">Page Not Found</h2>
      <p className="mt-2 text-sm text-slate-600">The route you requested does not exist.</p>
      <Link
        className="mt-4 inline-flex rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
        to="/"
      >
        Back to Dashboard
      </Link>
    </section>
  )
}

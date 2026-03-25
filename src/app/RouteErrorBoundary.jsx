import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom'

export default function RouteErrorBoundary() {
  const error = useRouteError()

  let title = 'Something went wrong'
  let message = 'An unexpected application error occurred.'

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`
    message = error.data?.message || message
  } else if (error instanceof Error) {
    message = error.message
  }

  return (
    <section className="mx-auto max-w-3xl rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-900">
      <h1 className="m-0 text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-sm">{message}</p>
      <Link
        to="/"
        className="mt-4 inline-flex rounded-lg bg-rose-700 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-800"
      >
        Back to Dashboard
      </Link>
    </section>
  )
}

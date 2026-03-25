import { NavLink, Outlet } from 'react-router-dom'

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `rounded-lg px-3 py-2 transition ${
          isActive
            ? 'bg-teal-600 text-white'
            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
        }`
      }
    >
      {children}
    </NavLink>
  )
}

export default function AppLayout() {
  return (
    <div className="min-h-screen px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
        <header className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">Smart Inventory</p>
            <h1 className="m-0 text-2xl font-bold text-slate-900">Inventory Control Panel</h1>
          </div>
          <nav className="flex flex-wrap gap-2 text-sm">
            <NavItem to="/">Dashboard</NavItem>
            <NavItem to="/products">Products</NavItem>
            <NavItem to="/products/new">Add Product</NavItem>
            <NavItem to="/scan">Scan QR</NavItem>
          </nav>
        </header>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

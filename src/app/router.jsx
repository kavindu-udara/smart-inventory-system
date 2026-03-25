import { createBrowserRouter } from 'react-router-dom'
import AppLayout from './AppLayout'
import RouteErrorBoundary from './RouteErrorBoundary'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('../pages/DashboardPage')).default }),
      },
      {
        path: 'products',
        lazy: async () => ({ Component: (await import('../pages/ProductsPage')).default }),
      },
      {
        path: 'products/new',
        lazy: async () => ({ Component: (await import('../pages/AddProductPage')).default }),
      },
      {
        path: 'products/:productId',
        lazy: async () => ({ Component: (await import('../pages/ProductDetailsPage')).default }),
      },
      {
        path: 'scan',
        lazy: async () => ({ Component: (await import('../pages/ScanPage')).default }),
      },
      {
        path: '*',
        lazy: async () => ({ Component: (await import('../pages/NotFoundPage')).default }),
      },
    ],
  },
])

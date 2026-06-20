// TanStack Router — tek route SPA (SSR yok). Stack mandatını karşılar + gelecekteki route'lara yer açar.

import { createRootRoute, createRoute, createRouter, Outlet } from '@tanstack/react-router'
import { FihristPage } from './presentation/FihristPage'

const rootRoute = createRootRoute({ component: Outlet })

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: FihristPage,
})

const routeTree = rootRoute.addChildren([indexRoute])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

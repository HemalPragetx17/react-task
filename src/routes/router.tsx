import React, { Suspense, lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import ProtectedRoute from '../components/ProtectedRoute'

const Login = lazy(() => import('../pages/Login'))
const Dashboard = lazy(() => import('../pages/Dashboard'))
const Users = lazy(() => import('../pages/Users'))
const Products = lazy(() => import('../pages/Products'))

const withSuspense = (el: React.ReactElement) => (
  <Suspense fallback={<div className="p-8">Loading...</div>}>{el}</Suspense>
)

const router = createBrowserRouter([
  {
    path: '/',
    element: withSuspense(<Login />)
  },
  {
    path: '/login',
    element: withSuspense(<Login />)
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>{withSuspense(<Dashboard />)}</ProtectedRoute>
    )
  },
  {
    path: '/users',
    element: (
      <ProtectedRoute>{withSuspense(<Users />)}</ProtectedRoute>
    )
  }
  ,
  {
    path: '/products',
    element: (
      <ProtectedRoute>{withSuspense(<Products />)}</ProtectedRoute>
    )
  }
])

export default router

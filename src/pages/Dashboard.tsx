import React from 'react'
import { useAppSelector, useAppDispatch } from '../store'
import { logout } from '../store/authSlice'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const user = useAppSelector((s) => s.auth.user)
  const dispatch = useAppDispatch()

  function doLogout() {
    dispatch(logout())
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div>
          <span className="mr-4">{user?.name}</span>
          <button onClick={doLogout} className="px-3 py-1 bg-red-500 text-white rounded">
            Logout
          </button>
        </div>
      </div>
      <p className="mb-4">Welcome to the dashboard. Visit <Link to="/users" className="text-blue-600">Users</Link> or <Link to="/products" className="text-blue-600">Products</Link> to see API call & CRUD demo.</p>
    </div>
  )
}

import React, { useEffect } from 'react'
import { useAppSelector, useAppDispatch } from '../store'
import { fetchUsers } from '../store/usersSlice'

export default function Users() {
  const { items, loading, error } = useAppSelector((s) => s.users)
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      {loading && <div>Loading...</div>}
      {error && <div className="text-red-600">{error}</div>}
      <ul className="space-y-2">
        {items.map((u) => (
          <li key={u.id} className="p-3 bg-white rounded shadow">{u.name} — {u.email}</li>
        ))}
      </ul>
    </div>
  )
}

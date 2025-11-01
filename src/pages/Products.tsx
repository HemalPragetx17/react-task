import React, { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../store'
import { fetchProducts, addProduct, updateProduct, deleteProduct } from '../store/productsSlice'

export default function Products() {
  const dispatch = useAppDispatch()
  const { items, loading, error } = useAppSelector((s) => s.products)

  const [name, setName] = useState('')
  const [price, setPrice] = useState<number | ''>('')
  const [editingId, setEditingId] = useState<string | null>(null)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  function resetForm() {
    setName('')
    setPrice('')
    setEditingId(null)
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!name || price === '') return
    if (editingId) {
      await dispatch(updateProduct({ id: editingId, patch: { name, price: Number(price) } }))
    } else {
      await dispatch(addProduct({ name, price: Number(price) }))
    }
    resetForm()
  }

  function startEdit(id: string) {
    const p = items.find((x) => x.id === id)
    if (!p) return
    setEditingId(id)
    setName(p.name)
    setPrice(p.price)
  }

  function doDelete(id: string) {
    if (!confirm('Delete this product?')) return
    dispatch(deleteProduct(id))
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <form onSubmit={submit} className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-2 max-w-lg">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="p-2 border rounded" />
        <input value={price} onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))} placeholder="Price" type="number" step="0.01" className="p-2 border rounded" />
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-green-600 text-white rounded" type="submit">{editingId ? 'Save' : 'Add'}</button>
          <button type="button" className="px-4 py-2 bg-gray-200 rounded" onClick={resetForm}>Clear</button>
        </div>
      </form>

      {loading && <div>Loading...</div>}
      {error && <div className="text-red-600">{error}</div>}

      <ul className="space-y-2 max-w-2xl">
        {items.map((p) => (
          <li key={p.id} className="p-3 bg-white rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">{p.name}</div>
              <div className="text-sm text-gray-600">${p.price.toFixed(2)}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => startEdit(p.id)} className="px-3 py-1 bg-blue-500 text-white rounded">Edit</button>
              <button onClick={() => doDelete(p.id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

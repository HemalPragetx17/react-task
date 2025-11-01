export type Product = {
  id: string
  name: string
  price: number
}

const STORAGE_KEY = 'mock_products'

function readStore(): Product[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    const seed: Product[] = [
      { id: String(Date.now()), name: 'Sample product', price: 9.99 }
    ]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed))
    return seed
  }
  try {
    return JSON.parse(raw) as Product[]
  } catch {
    return []
  }
}

function writeStore(items: Product[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

function delay<T>(v: T, ms = 300): Promise<T> {
  return new Promise((res) => setTimeout(() => res(v), ms))
}

export const api = {
  async getProducts(): Promise<Product[]> {
    const items = readStore()
    return delay(items)
  },

  async addProduct(payload: { name: string; price: number }): Promise<Product> {
    const items = readStore()
    const p: Product = { id: String(Date.now()) + Math.random().toString(36).slice(2, 7), name: payload.name, price: payload.price }
    items.unshift(p)
    writeStore(items)
    return delay(p)
  },

  async updateProduct(id: string, patch: Partial<Omit<Product, 'id'>>): Promise<Product> {
    const items = readStore()
    const idx = items.findIndex((x) => x.id === id)
    if (idx === -1) throw new Error('Not found')
    const updated = { ...items[idx], ...patch }
    items[idx] = updated
    writeStore(items)
    return delay(updated)
  },

  async deleteProduct(id: string): Promise<{ id: string }> {
    let items = readStore()
    items = items.filter((x) => x.id !== id)
    writeStore(items)
    return delay({ id })
  }
}

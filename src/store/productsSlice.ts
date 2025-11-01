import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { api, Product } from '../api/fakeApi'

export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const res = await api.getProducts()
  return res
})

export const addProduct = createAsyncThunk('products/add', async (payload: { name: string; price: number }) => {
  const res = await api.addProduct(payload)
  return res
})

export const updateProduct = createAsyncThunk('products/update', async ({ id, patch }: { id: string; patch: Partial<Omit<Product, 'id'>> }) => {
  const res = await api.updateProduct(id, patch)
  return res
})

export const deleteProduct = createAsyncThunk('products/delete', async (id: string) => {
  await api.deleteProduct(id)
  return id
})

type ProductsState = {
  items: Product[]
  loading: boolean
  error: string | null
}

const initialState: ProductsState = {
  items: [],
  loading: false,
  error: null
}

const slice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Failed to load products'
      })

      .addCase(addProduct.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const idx = state.items.findIndex((p) => p.id === action.payload.id)
        if (idx !== -1) state.items[idx] = action.payload
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload)
      })
  }
})

export default slice.reducer

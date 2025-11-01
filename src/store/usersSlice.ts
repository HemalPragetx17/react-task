import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export type User = {
  id: number
  name: string
  email: string
}

export const fetchUsers = createAsyncThunk('users/fetch', async () => {
  const res = await axios.get<User[]>('https://jsonplaceholder.typicode.com/users')
  return res.data
})

type UsersState = {
  items: User[]
  loading: boolean
  error: string | null
}

const initialState: UsersState = {
  items: [],
  loading: false,
  error: null
}

const slice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.loading = false
      state.items = action.payload
    })
    builder.addCase(fetchUsers.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message || 'Failed to fetch'
    })
  }
})

export default slice.reducer

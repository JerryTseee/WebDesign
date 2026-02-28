import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit"

// ========== TYPES ==========

export interface Product {
  id: string
  name: string
  category: string
  warrantyMonths: number
  price: number
}

export type ClaimStatus = "Pending" | "Approved" | "Rejected"

export interface Claim {
  id: string
  productName: string
  customerName: string
  customerEmail: string
  description: string
  claimDate: string
  status: ClaimStatus
}

// ========== AUTH SLICE ==========

const authSlice = createSlice({
  name: "auth",
  initialState: {
    isLoggedIn: false,
    user: null as { username: string } | null,
    error: null as string | null,
  },
  reducers: {
    login(state, action: PayloadAction<{ username: string; password: string }>) {
      const { username, password } = action.payload
      if (username.trim() && password.trim()) {
        state.isLoggedIn = true
        state.user = { username: username.trim() }
        state.error = null
      } else {
        state.error = "Username and password are required."
      }
    },
    logout(state) {
      state.isLoggedIn = false
      state.user = null
      state.error = null
    },
    clearError(state) {
      state.error = null
    },
  },
})

// ========== PRODUCTS SLICE ==========

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: [
      { id: "1", name: "Smart Refrigerator", category: "Kitchen", warrantyMonths: 24, price: 1299.99 },
      { id: "2", name: "Auto Washing Machine", category: "Laundry", warrantyMonths: 12, price: 1000.00 },
    ] as Product[],
  },
  reducers: {
    addProduct(state, action: PayloadAction<Omit<Product, "id">>) {
      state.items.push({ ...action.payload, id: Date.now().toString() })
    },
    updateProduct(state, action: PayloadAction<Product>) {
      const i = state.items.findIndex((p) => p.id === action.payload.id)
      if (i !== -1) state.items[i] = action.payload
    },
    deleteProduct(state, action: PayloadAction<string>) {
      state.items = state.items.filter((p) => p.id !== action.payload)
    },
  },
})

// ========== CLAIMS SLICE ==========

const claimsSlice = createSlice({
  name: "claims",
  initialState: {
    items: [
      { id: "CLM-001", productName: "Smart Refrigerator", customerName: "Wangpok Tse", customerEmail: "crazytse@connect.hku.hk", description: "Refrigerator stopped cooling after 3 months of use.", claimDate: "2026-01-15", status: "Pending" },
      { id: "CLM-002", productName: "Auto Washing Machine", customerName: "Elon Musk", customerEmail: "elonmusk@tesla.com", description: "Drum makes loud noise during spin cycle.", claimDate: "2026-02-01", status: "Pending" },
    ] as Claim[],
  },
  reducers: {
    approveClaim(state, action: PayloadAction<string>) {
      const c = state.items.find((c) => c.id === action.payload)
      if (c) c.status = "Approved"
    },
    rejectClaim(state, action: PayloadAction<string>) {
      const c = state.items.find((c) => c.id === action.payload)
      if (c) c.status = "Rejected"
    },
  },
})

// ========== STORE ==========

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    products: productsSlice.reducer,
    claims: claimsSlice.reducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const { login, logout, clearError } = authSlice.actions
export const { addProduct, updateProduct, deleteProduct } = productsSlice.actions
export const { approveClaim, rejectClaim } = claimsSlice.actions

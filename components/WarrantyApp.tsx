// ========================================
// entire UI in this one file! （ui folder is pre-built）
// ========================================
"use client"
import { useState, useEffect } from "react"
import { Provider, useSelector, useDispatch } from "react-redux"
import {
  store,
  login,
  logout,
  clearError,
  addProduct,
  updateProduct,
  deleteProduct,
  approveClaim,
  rejectClaim,
  type RootState,
  type AppDispatch,
  type Product,
  type Claim,
} from "@/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertCircle, Package, FileText, LogOut, Menu, X, Plus, Pencil, Trash2, CheckCircle, XCircle, Eye } from "lucide-react"

// ========================================
// LOGIN PAGE
// ========================================
function LoginPage() {
  const dispatch = useDispatch<AppDispatch>()
  const error = useSelector((state: RootState) => state.auth.error)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    dispatch(login({ username, password }))
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-foreground">WaveTech</CardTitle>
          <CardDescription>Staff Login</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <div className="flex items-center gap-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}
            <div className="flex flex-col gap-2">
              <Label htmlFor="username">Username</Label>
              <Input id="username" placeholder="Enter your username" value={username} onChange={(e) => { setUsername(e.target.value); if (error) dispatch(clearError()) }} required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="Enter your password" value={password} onChange={(e) => { setPassword(e.target.value); if (error) dispatch(clearError()) }} required />
            </div>
            <Button type="submit" className="w-full mt-2">Sign In</Button>
            <p className="text-center text-xs text-muted-foreground">Enter any username and password to log in in this demo.</p>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

// ========================================
// PRODUCTS PAGE
// ========================================
function ProductsPage() {
  const dispatch = useDispatch<AppDispatch>()
  const products = useSelector((state: RootState) => state.products.items)

  const [formOpen, setFormOpen] = useState(false)
  const [editProduct, setEditProduct] = useState<Product | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  // Form fields
  const [name, setName] = useState("")
  const [category, setCategory] = useState("")
  const [warrantyMonths, setWarrantyMonths] = useState("")
  const [price, setPrice] = useState("")
  const [formError, setFormError] = useState("")

  function openAdd() {
    setEditProduct(null)
    setName(""); setCategory(""); setWarrantyMonths(""); setPrice(""); setFormError("")
    setFormOpen(true)
  }

  function openEdit(p: Product) {
    setEditProduct(p)
    setName(p.name); setCategory(p.category); setWarrantyMonths(String(p.warrantyMonths)); setPrice(String(p.price)); setFormError("")
    setFormOpen(true)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !category.trim()) { setFormError("Name and category are required."); return }
    if (!warrantyMonths || Number(warrantyMonths) <= 0) { setFormError("Warranty must be a positive number."); return }
    if (!price || Number(price) <= 0) { setFormError("Price must be a positive number."); return }

    const data = { name: name.trim(), category: category.trim(), warrantyMonths: Number(warrantyMonths), price: Number(price) }
    if (editProduct) {
      dispatch(updateProduct({ ...data, id: editProduct.id }))
    } else {
      dispatch(addProduct(data))
    }
    setFormOpen(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Products</h1>
          <p className="text-sm text-muted-foreground">Manage household appliance products</p>
        </div>
        <Button onClick={openAdd}><Plus className="mr-2 h-4 w-4" />Add Product</Button>
      </div>

      {products.length === 0 ? (
        <div className="rounded-md border p-8 text-center text-muted-foreground">{'No products found. Click "Add Product" to create one.'}</div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Warranty</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell>{p.category}</TableCell>
                  <TableCell>{p.warrantyMonths} months</TableCell>
                  <TableCell>${p.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => openEdit(p)}><Pencil className="mr-1 h-3 w-3" />Edit</Button>
                      <Button variant="outline" size="sm" className="text-destructive" onClick={() => setDeleteId(p.id)}><Trash2 className="mr-1 h-3 w-3" />Delete</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={formOpen} onOpenChange={(open) => !open && setFormOpen(false)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editProduct ? "Edit Product" : "Add New Product"}</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {formError && <div className="flex items-center gap-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive"><AlertCircle className="h-4 w-4 shrink-0" />{formError}</div>}
            <div className="flex flex-col gap-2"><Label>Product Name</Label><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Smart Refrigerator X200" /></div>
            <div className="flex flex-col gap-2"><Label>Category</Label><Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g. Kitchen" /></div>
            <div className="flex flex-col gap-2"><Label>Warranty (months)</Label><Input type="number" min="1" value={warrantyMonths} onChange={(e) => setWarrantyMonths(e.target.value)} placeholder="e.g. 24" /></div>
            <div className="flex flex-col gap-2"><Label>Price ($)</Label><Input type="number" min="0.01" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g. 1299.99" /></div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>Cancel</Button>
              <Button type="submit">{editProduct ? "Save Changes" : "Add Product"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Product</AlertDialogTitle>
            <AlertDialogDescription>Are you sure? This action cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { if (deleteId) dispatch(deleteProduct(deleteId)); setDeleteId(null) }}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

// ========================================
// CLAIMS PAGE
// ========================================
function StatusBadge({ status }: { status: string }) {
  if (status === "Approved") return <Badge className="bg-green-600 text-white hover:bg-green-600">Approved</Badge>
  if (status === "Rejected") return <Badge variant="destructive">Rejected</Badge>
  return <Badge variant="secondary">Pending</Badge>
}

function ClaimsPage() {
  const dispatch = useDispatch<AppDispatch>()
  const claims = useSelector((state: RootState) => state.claims.items)
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null)
  const [statusFilter, setStatusFilter] = useState("All")

  const filtered = statusFilter === "All" ? claims : claims.filter((c) => c.status === statusFilter)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Warranty Claims</h1>
          <p className="text-sm text-muted-foreground">View and process warranty claims here</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Filter:</span>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Approved">Approved</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-md border p-8 text-center text-muted-foreground">No claims found.</div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Claim ID</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">{c.id}</TableCell>
                  <TableCell>{c.productName}</TableCell>
                  <TableCell>{c.customerName}</TableCell>
                  <TableCell>{c.claimDate}</TableCell>
                  <TableCell><StatusBadge status={c.status} /></TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => setSelectedClaim(c)}><Eye className="mr-1 h-3 w-3" />View</Button>
                      {c.status === "Pending" && (
                        <>
                          <Button size="sm" className="bg-green-600 text-white hover:bg-green-700" onClick={() => dispatch(approveClaim(c.id))}><CheckCircle className="mr-1 h-3 w-3" />Approve</Button>
                          <Button variant="destructive" size="sm" onClick={() => dispatch(rejectClaim(c.id))}><XCircle className="mr-1 h-3 w-3" />Reject</Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Claim Detail Dialog */}
      <Dialog open={!!selectedClaim} onOpenChange={(open) => !open && setSelectedClaim(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Claim Details - {selectedClaim?.id}</DialogTitle></DialogHeader>
          {selectedClaim && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="font-medium text-muted-foreground">Product</p><p>{selectedClaim.productName}</p></div>
                <div><p className="font-medium text-muted-foreground">Status</p><StatusBadge status={selectedClaim.status} /></div>
                <div><p className="font-medium text-muted-foreground">Customer</p><p>{selectedClaim.customerName}</p></div>
                <div><p className="font-medium text-muted-foreground">Email</p><p>{selectedClaim.customerEmail}</p></div>
                <div className="col-span-2"><p className="font-medium text-muted-foreground">Date</p><p>{selectedClaim.claimDate}</p></div>
                <div className="col-span-2"><p className="font-medium text-muted-foreground">Description</p><p>{selectedClaim.description}</p></div>
              </div>
              {selectedClaim.status === "Pending" && (
                <div className="flex items-center gap-2 border-t pt-4">
                  <Button className="bg-green-600 text-white hover:bg-green-700" onClick={() => { dispatch(approveClaim(selectedClaim.id)); setSelectedClaim(null) }}><CheckCircle className="mr-2 h-4 w-4" />Approve</Button>
                  <Button variant="destructive" onClick={() => { dispatch(rejectClaim(selectedClaim.id)); setSelectedClaim(null) }}><XCircle className="mr-2 h-4 w-4" />Reject</Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

// ========================================
// DASHBOARD (SIDEBAR + PAGE CONTENT)
// ========================================
function Dashboard() {
  const dispatch = useDispatch<AppDispatch>()
  const user = useSelector((state: RootState) => state.auth.user)
  const [page, setPage] = useState<"products" | "claims">("products")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navItems = [
    { key: "products" as const, label: "Products", icon: <Package className="h-4 w-4" /> },
    { key: "claims" as const, label: "Claims", icon: <FileText className="h-4 w-4" /> },
  ]

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-30 w-64 flex flex-col border-r bg-card transition-transform md:relative md:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between border-b p-4">
          <div><h2 className="font-bold text-foreground">WaveTech</h2><p className="text-xs text-muted-foreground">Warranty Portal</p></div>
          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setSidebarOpen(false)}><X className="h-4 w-4" /></Button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {navItems.map((item) => (
            <button key={item.key} onClick={() => { setPage(item.key); setSidebarOpen(false) }}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${page === item.key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"}`}>
              {item.icon}{item.label}
            </button>
          ))}
        </nav>
        <div className="border-t p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">{user?.username}</span>
            <Button variant="ghost" size="sm" onClick={() => dispatch(logout())}><LogOut className="h-4 w-4" /></Button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-20 bg-foreground/20 md:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <main className="flex-1">
        <header className="flex items-center border-b p-4 md:hidden">
          <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(true)}><Menu className="h-5 w-5" /></Button>
          <span className="ml-2 font-bold text-foreground">WaveTech</span>
        </header>
        <div className="p-6">
          {page === "products" ? <ProductsPage /> : <ClaimsPage />}
        </div>
      </main>
    </div>
  )
}

// ========================================
// MAIN APP (wraps everything with Redux Provider)
// ========================================
function AppContent() {
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn)
  return isLoggedIn ? <Dashboard /> : <LoginPage />
}

export default function WarrantyApp() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  )
}

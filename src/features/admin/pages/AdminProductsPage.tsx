import { useEffect, useState, useCallback } from 'react'

import AdminLayout from '../components/AdminLayout'
import ProductForm from '../components/ProductForm'
import { deleteProduct, fetchAdminProducts, fetchProductById } from '../api'
import type { AdminProduct } from '../types'

function formatDate(dateString: string) {
  try {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return dateString
  }
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount)
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const loadProducts = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      const response = await fetchAdminProducts()
      setProducts(response.items || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadProducts()
  }, [loadProducts])

  const handleEdit = async (product: AdminProduct) => {
    try {
      setEditingId(product.id)
      const fullProduct = await fetchProductById(product.id)
      setEditingProduct(fullProduct)
      document.getElementById('admin-product-form')?.scrollIntoView({ behavior: 'smooth' })
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to load product details')
    } finally {
      setEditingId(null)
    }
  }

  const handleDelete = async (product: AdminProduct) => {
    if (!confirm(`Are you sure you want to delete "${product.title}"?`)) {
      return
    }

    try {
      setDeletingId(product.id)
      await deleteProduct(product.id)
      if (editingProduct?.id === product.id) {
        setEditingProduct(null)
      }
      await loadProducts()
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete product')
    } finally {
      setDeletingId(null)
    }
  }

  const handleFormSuccess = () => {
    setEditingProduct(null)
    void loadProducts()
  }

  const handleCancelEdit = () => {
    setEditingProduct(null)
  }

  return (
    <AdminLayout
      title="Products"
      description="Manage your catalog, status, pricing, and inventory from one place."
    >
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="overflow-hidden rounded-[1.5rem] border border-surface-container bg-surface-container-lowest">
          <div className="flex items-center justify-between border-b border-surface-container bg-surface-container-low px-4 py-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Catalog</h3>
            <button
              onClick={() => void loadProducts()}
              className="text-sm text-primary hover:underline"
            >
              Refresh
            </button>
          </div>

          {isLoading ? (
            <div className="p-8 text-center text-on-surface-variant">Loading products...</div>
          ) : error ? (
            <div className="p-8 text-center text-error">
              <p>{error}</p>
              <button
                onClick={() => void loadProducts()}
                className="mt-2 text-sm underline"
              >
                Try again
              </button>
            </div>
          ) : products.length === 0 ? (
            <div className="p-8 text-center text-on-surface-variant">
              No products found. Create your first product using the form.
            </div>
          ) : (
            <div className="max-h-[600px] overflow-y-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="sticky top-0 bg-surface-container-low text-on-surface-variant">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Stock</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-t border-surface-container">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 overflow-hidden rounded-xl bg-surface-container-low">
                            <img
                              src={product.primaryImageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80'}
                              alt={product.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="font-medium text-on-surface">{product.title}</div>
                            <div className="text-xs text-on-surface-variant">{product.sku}</div>
                            <div className="mt-1 text-xs text-on-surface-variant">
                              {product.categoryName || 'Uncategorized'}
                              {product.createdAt ? ` · ${formatDate(product.createdAt)}` : ''}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-on-surface-variant">
                        {formatCurrency(product.price)}
                      </td>
                      <td className="px-4 py-3 text-on-surface-variant">
                        {product.stock}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${
                            product.isActive
                              ? 'bg-primary-container/10 text-primary'
                              : 'bg-surface-container text-on-surface-variant'
                          }`}
                        >
                          {product.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => void handleEdit(product)}
                            disabled={editingId === product.id}
                            className="rounded-lg bg-primary/10 px-3 py-1 text-xs font-medium text-primary hover:bg-primary/20"
                          >
                            {editingId === product.id ? 'Loading...' : 'Edit'}
                          </button>
                          <button
                            onClick={() => handleDelete(product)}
                            disabled={deletingId === product.id}
                            className="rounded-lg bg-error/10 px-3 py-1 text-xs font-medium text-error hover:bg-error/20 disabled:opacity-50"
                          >
                            {deletingId === product.id ? 'Deleting...' : 'Delete'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {products.length > 0 && (
            <div className="border-t border-surface-container px-4 py-3 text-sm text-on-surface-variant">
              Showing {products.length} product{products.length !== 1 ? 's' : ''}
            </div>
          )}
        </div>

        <ProductForm
          editingProduct={editingProduct}
          onSuccess={handleFormSuccess}
          onCancel={handleCancelEdit}
        />
      </section>
    </AdminLayout>
  )
}

import { useEffect, useState, useCallback } from 'react'

import AdminLayout from '../components/AdminLayout'
import CategoryForm from '../components/CategoryForm'
import { fetchAdminCategories, deleteCategory } from '../api'
import type { AdminCategory } from '../types'

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<AdminCategory[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const loadCategories = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      const response = await fetchAdminCategories()
      setCategories(response)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load categories')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadCategories()
  }, [loadCategories])

  const handleDelete = async (category: AdminCategory) => {
    if (!confirm(`Are you sure you want to delete "${category.name}"?`)) {
      return
    }

    try {
      setDeletingId(category.id)
      await deleteCategory(category.id)
      await loadCategories()
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete category')
    } finally {
      setDeletingId(null)
    }
  }

  const handleFormSuccess = () => {
    void loadCategories()
  }

  return (
    <AdminLayout
      title="Categories"
      description="Create and organize the collections that shoppers browse."
    >
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="overflow-hidden rounded-[1.5rem] border border-surface-container bg-surface-container-lowest">
          <div className="flex items-center justify-between border-b border-surface-container bg-surface-container-low px-4 py-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Collections</h3>
            <button
              onClick={() => void loadCategories()}
              className="text-sm text-primary hover:underline"
            >
              Refresh
            </button>
          </div>

          {isLoading ? (
            <div className="p-8 text-center text-on-surface-variant">Loading categories...</div>
          ) : error ? (
            <div className="p-8 text-center text-error">
              <p>{error}</p>
              <button
                onClick={() => void loadCategories()}
                className="mt-2 text-sm underline"
              >
                Try again
              </button>
            </div>
          ) : categories.length === 0 ? (
            <div className="p-8 text-center text-on-surface-variant">
              No categories found. Create your first category using the form.
            </div>
          ) : (
            <div className="divide-y divide-surface-container">
              {categories.map((category) => (
                <div key={category.id} className="flex items-start justify-between px-4 py-4">
                  <div>
                    <div className="font-medium text-on-surface">{category.name}</div>
                    <div className="mt-1 text-sm text-on-surface-variant">/{category.slug}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-right text-sm text-on-surface-variant">
                      <div className="text-xs uppercase tracking-[0.24em] text-primary">
                        {category.sortOrder !== undefined ? `#${category.sortOrder}` : 'Active'}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(category)}
                      disabled={deletingId === category.id}
                      className="rounded-lg bg-error/10 px-3 py-1 text-xs font-medium text-error hover:bg-error/20 disabled:opacity-50"
                    >
                      {deletingId === category.id ? '...' : 'Delete'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {categories.length > 0 && (
            <div className="border-t border-surface-container px-4 py-3 text-sm text-on-surface-variant">
              {categories.length} categor{categories.length !== 1 ? 'ies' : 'y'}
            </div>
          )}
        </div>

        <CategoryForm onSuccess={handleFormSuccess} />
      </section>
    </AdminLayout>
  )
}

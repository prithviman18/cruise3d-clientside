import { useState, type FormEvent } from 'react'

import { createCategory } from '../api'

interface CategoryFormProps {
  onSuccess?: () => void
}

export default function CategoryForm({ onSuccess }: CategoryFormProps) {
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  // Auto-generate slug from name
  function handleNameChange(value: string) {
    setName(value)
    // Only auto-generate slug if user hasn't manually edited it
    if (!slug || slug === name.toLowerCase().replace(/\s+/g, '-')) {
      setSlug(value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''))
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setSuccess(null)

    const trimmedName = name.trim()
    const trimmedSlug = slug.trim()

    if (!trimmedName) {
      setError('Category name is required.')
      return
    }

    if (!trimmedSlug) {
      setError('Slug is required.')
      return
    }

    try {
      setIsSubmitting(true)
      await createCategory({ name: trimmedName, slug: trimmedSlug })
      setSuccess(`Category "${trimmedName}" was created successfully.`)
      setName('')
      setSlug('')
      onSuccess?.()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create category.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="rounded-[1.5rem] border border-surface-container bg-surface-container-lowest p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
      <h3 className="text-lg font-semibold text-on-surface">Add category</h3>
      <p className="mt-2 text-sm leading-7 text-on-surface-variant">
        Create a new collection category for your products.
      </p>

      {error && (
        <div className="mt-4 rounded-[1rem] border border-error/20 bg-error/10 px-4 py-3 text-sm text-error">
          {error}
        </div>
      )}

      {success && (
        <div className="mt-4 rounded-[1rem] border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-primary">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="block text-sm font-medium text-on-surface">
          Category name *
          <input
            className="mt-2 w-full rounded-[1rem] border border-surface-container bg-surface-container-low px-4 py-3 text-sm outline-none focus:border-primary"
            placeholder="Miniatures"
            value={name}
            onChange={(event) => handleNameChange(event.target.value)}
            required
          />
        </label>

        <label className="block text-sm font-medium text-on-surface">
          Slug *
          <input
            className="mt-2 w-full rounded-[1rem] border border-surface-container bg-surface-container-low px-4 py-3 text-sm outline-none focus:border-primary"
            placeholder="miniatures"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            required
          />
          <p className="mt-1 text-xs text-on-surface-variant">URL-friendly identifier (e.g., /products/miniatures)</p>
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-4 w-full rounded-[1rem] bg-primary px-4 py-3 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? 'Creating...' : 'Create category'}
        </button>
      </form>
    </div>
  )
}

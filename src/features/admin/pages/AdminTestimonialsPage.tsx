import { useEffect, useState, useCallback } from 'react'

import AdminLayout from '../components/AdminLayout'
import { fetchAdminTestimonials } from '../api'
import type { AdminTestimonial } from '../types'

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<AdminTestimonial[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadTestimonials = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      const data = await fetchAdminTestimonials()
      setTestimonials(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load testimonials')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadTestimonials()
  }, [loadTestimonials])

  return (
    <AdminLayout
      title="Testimonials"
      description="Approve or moderate customer stories before they appear on the storefront."
    >
      {isLoading ? (
        <div className="p-8 text-center text-on-surface-variant">Loading testimonials...</div>
      ) : error ? (
        <div className="p-8 text-center text-error">
          <p>{error}</p>
          <button
            onClick={() => void loadTestimonials()}
            className="mt-2 text-sm underline"
          >
            Try again
          </button>
        </div>
      ) : testimonials.length === 0 ? (
        <div className="p-8 text-center text-on-surface-variant">
          No testimonials found.
        </div>
      ) : (
        <section className="space-y-4">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="rounded-[1.5rem] border border-surface-container bg-surface-container-lowest p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-semibold text-on-surface">{testimonial.author}</div>
                  <div className="text-sm text-on-surface-variant">{testimonial.role}</div>
                </div>
                <div className="rounded-full bg-primary-container/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                  {testimonial.status}
                </div>
              </div>

              <div className="mt-4 text-sm leading-7 text-on-surface-variant">"{testimonial.content}"</div>
              <div className="mt-4 text-sm font-medium text-on-surface">Rating: {testimonial.rating}/5</div>
            </div>
          ))}
        </section>
      )}
    </AdminLayout>
  )
}

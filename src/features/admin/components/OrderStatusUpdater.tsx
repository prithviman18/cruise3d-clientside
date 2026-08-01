import { useEffect, useState, type FormEvent } from 'react'

import { updateOrderStatus } from '../api'
import type { AdminOrder } from '../types'

interface OrderStatusUpdaterProps {
  order: AdminOrder | null
  onStatusUpdate?: () => void
}

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'printing', label: 'Printing' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
] as const

export default function OrderStatusUpdater({ order, onStatusUpdate }: OrderStatusUpdaterProps) {
  const [status, setStatus] = useState<string>(order?.status || 'pending')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  useEffect(() => {
    setStatus(order?.status || 'pending')
  }, [order])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!order) {
      return
    }

    try {
      setIsSubmitting(true)
      setError(null)
      setSuccess(null)

      await updateOrderStatus(order.id, { status: status as AdminOrder['status'] })
      setSuccess('Order status updated successfully.')
      onStatusUpdate?.()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update order status')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!order) {
    return (
      <div className="rounded-[1.5rem] border border-surface-container bg-surface-container-lowest p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        <h3 className="text-lg font-semibold text-on-surface">Update order workflow</h3>
        <p className="mt-2 text-sm leading-7 text-on-surface-variant">
          Select an order from the list to update its status.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-[1.5rem] border border-surface-container bg-surface-container-lowest p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
      <h3 className="text-lg font-semibold text-on-surface">Update order workflow</h3>
      <p className="mt-2 text-sm leading-7 text-on-surface-variant">
        Updating status for order <span className="font-medium">{order.orderNumber}</span>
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

      <form onSubmit={handleSubmit} className="mt-6">
        <label className="block text-sm font-medium text-on-surface">
          Status
          <select
            className="mt-2 w-full rounded-[1rem] border border-surface-container bg-surface-container-low px-4 py-3 text-sm outline-none focus:border-primary"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          disabled={isSubmitting || status === order.status}
          className="mt-6 w-full rounded-[1rem] bg-primary px-4 py-3 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? 'Updating...' : 'Update status'}
        </button>
      </form>
    </div>
  )
}

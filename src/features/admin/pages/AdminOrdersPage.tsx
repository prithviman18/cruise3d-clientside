import { useEffect, useState, useCallback } from 'react'

import AdminLayout from '../components/AdminLayout'
import OrderStatusUpdater from '../components/OrderStatusUpdater'
import { fetchAdminOrders } from '../api'
import type { AdminOrder } from '../types'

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

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null)

  const loadOrders = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      const response = await fetchAdminOrders()
      setOrders(response.items || [])
      setSelectedOrder((current) => current || response.items?.[0] || null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load orders')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadOrders()
  }, [loadOrders])

  const handleOrderSelect = (order: AdminOrder) => {
    setSelectedOrder(order)
  }

  const handleStatusUpdate = () => {
    void loadOrders()
  }

  return (
    <AdminLayout
      title="Orders"
      description="Track customer orders, shipping progress, and fulfillment handoff."
    >
      <section className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="overflow-hidden rounded-[1.5rem] border border-surface-container bg-surface-container-lowest">
          <div className="flex items-center justify-between border-b border-surface-container bg-surface-container-low px-4 py-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Fulfillment queue</h3>
            <button
              onClick={() => void loadOrders()}
              className="text-sm text-primary hover:underline"
            >
              Refresh
            </button>
          </div>

          {isLoading ? (
            <div className="p-8 text-center text-on-surface-variant">Loading orders...</div>
          ) : error ? (
            <div className="p-8 text-center text-error">
              <p>{error}</p>
              <button
                onClick={() => void loadOrders()}
                className="mt-2 text-sm underline"
              >
                Try again
              </button>
            </div>
          ) : orders.length === 0 ? (
            <div className="p-8 text-center text-on-surface-variant">
              No orders found.
            </div>
          ) : (
            <div className="max-h-[600px] overflow-y-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="sticky top-0 bg-surface-container-low text-on-surface-variant">
                  <tr>
                    <th className="px-4 py-3">Order</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr
                      key={order.id}
                      onClick={() => handleOrderSelect(order)}
                      className={`cursor-pointer border-t border-surface-container transition ${
                        selectedOrder?.id === order.id
                          ? 'bg-primary/5'
                          : 'hover:bg-surface-container'
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div className="font-medium text-on-surface">{order.orderNumber}</div>
                        <div className="text-xs text-on-surface-variant">{formatDate(order.placedAt)}</div>
                      </td>
                      <td className="px-4 py-3 text-on-surface-variant">
                        {order.customerName}
                      </td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-primary-container/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-on-surface-variant">
                        {formatCurrency(order.totalAmount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {orders.length > 0 && (
            <div className="border-t border-surface-container px-4 py-3 text-sm text-on-surface-variant">
              {orders.length} order{orders.length !== 1 ? 's' : ''}
            </div>
          )}
        </div>

        <OrderStatusUpdater order={selectedOrder} onStatusUpdate={handleStatusUpdate} />
      </section>
    </AdminLayout>
  )
}

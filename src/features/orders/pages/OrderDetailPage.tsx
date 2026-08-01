import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import {
  type Order,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_COLORS,
  ORDER_STATUS_TIMELINE,
} from '../types';

const MOCK_ORDER: Order = {
  id: 'order-12345',
  orderNumber: 'CRU-ABC123',
  status: 'printing',
  items: [
    {
      id: 'item-1',
      productId: 'prod-1',
      productTitle: 'Titanium Gear Set',
      productImage: 'https://images.unsplash.com/photo-1617038224558-28ad3fb558a7?w=400',
      selectedFinish: 'Raw Metal Sinter (Titanium Grade 5)',
      quantity: 1,
      priceAtAddition: 450.0,
    },
    {
      id: 'item-2',
      productId: 'prod-2',
      productTitle: 'Carbon Fiber Bracket',
      productImage: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400',
      selectedFinish: 'Matte Onyx Black (Carbon Polymer)',
      quantity: 2,
      priceAtAddition: 180.0,
    },
  ],
  billingAddress: {
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    addressLine1: '123 Main Street',
    addressLine2: 'Apt 4B',
    country: 'United States',
    state: 'California',
    city: 'San Francisco',
    zipCode: '94102',
  },
  shippingAddress: {
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    addressLine1: '456 Oak Avenue',
    country: 'United States',
    state: 'California',
    city: 'San Francisco',
    zipCode: '94103',
  },
  paymentMethod: 'credit-card',
  subtotal: 810.0,
  shipping: 0,
  tax: 40.5,
  total: 850.5,
  createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
  trackingNumber: '1Z999AA10123456784',
  shippingCarrier: 'UPS Ground',
};

export const OrderDetailPage: React.FC = () => {
  const location = useLocation();
  const order: Order = location.state?.order || MOCK_ORDER;

  const currentStatusIndex = ORDER_STATUS_TIMELINE.indexOf(order.status);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatAddress = (address: Order['billingAddress']) => {
    return (
      <address className="not-italic">
        <p className="font-medium text-on-surface">{address.fullName}</p>
        <p className="text-on-surface-variant text-sm">{address.addressLine1}</p>
        {address.addressLine2 && (
          <p className="text-on-surface-variant text-sm">{address.addressLine2}</p>
        )}
        <p className="text-on-surface-variant text-sm">
          {address.city}, {address.state} {address.zipCode}
        </p>
        <p className="text-on-surface-variant text-sm">{address.country}</p>
      </address>
    );
  };

  const getPaymentMethodLabel = (method: string) => {
    switch (method) {
      case 'credit-card':
        return 'Credit / Debit Card';
      case 'upi':
        return 'UPI';
      case 'cod':
        return 'Cash on Delivery';
      default:
        return method;
    }
  };

  return (
    <main className="min-h-screen bg-surface px-6 py-12">
      <div className="mx-auto max-w-container-max">
        {/* Back Link */}
        <Link
          to="/orders"
          className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors text-sm font-medium mb-6"
        >
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          Back to Orders
        </Link>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-on-surface">Order Details</h1>
            <p className="text-on-surface-variant mt-1">
              Order #{order.orderNumber}
            </p>
          </div>
          <span
            className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold border ${ORDER_STATUS_COLORS[order.status]}`}
          >
            {ORDER_STATUS_LABELS[order.status]}
          </span>
        </div>

        {/* Status Timeline */}
        <div className="bg-surface-container-low rounded-2xl p-6 border border-surface-container-highest mb-8">
          <h2 className="text-lg font-semibold text-on-surface mb-6">Order Status</h2>

          {/* Desktop Timeline */}
          <nav className="hidden md:block" aria-label="Order progress">
            <ol className="flex items-center justify-between">
              {ORDER_STATUS_TIMELINE.map((status, index) => {
                const isCompleted = index < currentStatusIndex;
                const isCurrent = index === currentStatusIndex;
                const isLast = index === ORDER_STATUS_TIMELINE.length - 1;

                return (
                  <li
                    key={status}
                    className={`relative flex-1 ${!isLast && 'pr-8 sm:pr-20'}`}
                  >
                    {/* Connector Line */}
                    {!isLast && (
                      <div
                        className={`absolute top-5 left-0 right-0 h-0.5 mx-auto ${
                          index < currentStatusIndex
                            ? 'bg-tertiary'
                            : 'bg-surface-container-highest'
                        }`}
                        style={{ left: 'auto', right: '-50%', width: '100%' }}
                        aria-hidden="true"
                      />
                    )}

                    <div className="relative flex flex-col items-center">
                      {/* Status Circle */}
                      <div
                        className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-200 ${
                          isCompleted
                            ? 'border-tertiary bg-tertiary text-white'
                            : isCurrent
                            ? 'border-tertiary bg-surface text-tertiary ring-4 ring-tertiary/10'
                            : 'border-surface-container-highest bg-surface-container-low text-on-surface-variant'
                        }`}
                      >
                        {isCompleted ? (
                          <span className="material-symbols-outlined text-lg">check</span>
                        ) : (
                          <span className="text-sm font-bold">{index + 1}</span>
                        )}
                      </div>

                      {/* Status Label */}
                      <span
                        className={`mt-3 text-xs font-medium text-center max-w-[80px] transition-colors ${
                          isCurrent
                            ? 'text-tertiary'
                            : isCompleted
                            ? 'text-on-surface'
                            : 'text-on-surface-variant'
                        }`}
                      >
                        {ORDER_STATUS_LABELS[status]}
                      </span>

                      {/* Date (if applicable) */}
                      {(isCompleted || isCurrent) && status !== 'delivered' && (
                        <span className="mt-1 text-[10px] text-on-surface-variant">
                          {status === 'placed' && formatDate(order.createdAt)}
                          {status === 'processing' && formatDate(order.updatedAt)}
                          {status === 'printing' && 'In Progress'}
                          {status === 'shipped' && order.trackingNumber && 'Shipped'}
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Mobile Timeline */}
          <div className="md:hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-on-surface">
                {ORDER_STATUS_LABELS[order.status]}
              </span>
              <span className="text-sm text-on-surface-variant">
                Step {currentStatusIndex + 1} of {ORDER_STATUS_TIMELINE.length}
              </span>
            </div>
            <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
              <div
                className="h-full bg-tertiary transition-all duration-300 ease-out rounded-full"
                style={{ width: `${((currentStatusIndex + 1) / ORDER_STATUS_TIMELINE.length) * 100}%` }}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {ORDER_STATUS_TIMELINE.map((status, index) => (
                <span
                  key={status}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${
                    index <= currentStatusIndex
                      ? 'border-tertiary bg-tertiary/10 text-tertiary'
                      : 'border-surface-container-highest bg-surface-container-low text-on-surface-variant'
                  }`}
                >
                  {index < currentStatusIndex && (
                    <span className="material-symbols-outlined text-xs mr-1">check</span>
                  )}
                  {ORDER_STATUS_LABELS[status]}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items */}
            <div className="bg-surface-container-low rounded-2xl border border-surface-container-highest overflow-hidden">
              <div className="px-6 py-4 border-b border-surface-container-highest">
                <h2 className="text-lg font-semibold text-on-surface">Order Items</h2>
              </div>
              <div className="divide-y divide-surface-container-highest">
                {order.items.map((item) => (
                  <div key={item.id} className="p-6 flex gap-4">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-surface-container">
                      <img
                        src={item.productImage}
                        alt={item.productTitle}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-on-surface">{item.productTitle}</h3>
                      <p className="text-sm text-on-surface-variant mt-1">
                        {item.selectedFinish}
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm text-on-surface-variant">
                          Qty: {item.quantity}
                        </span>
                        <span className="font-bold text-on-surface">
                          ${(item.priceAtAddition * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-surface-container-low rounded-2xl p-6 border border-surface-container-highest">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-xl text-on-surface-variant">
                  local_shipping
                </span>
                <h2 className="text-lg font-semibold text-on-surface">Shipping Address</h2>
              </div>
              {formatAddress(order.shippingAddress)}
              {order.trackingNumber && (
                <div className="mt-4 pt-4 border-t border-surface-container-highest">
                  <p className="text-sm text-on-surface-variant">
                    Tracking: <span className="font-mono text-on-surface">{order.trackingNumber}</span>
                  </p>
                  <p className="text-sm text-on-surface-variant">
                    Carrier: {order.shippingCarrier}
                  </p>
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="bg-surface-container-low rounded-2xl p-6 border border-surface-container-highest">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-xl text-on-surface-variant">
                  payment
                </span>
                <h2 className="text-lg font-semibold text-on-surface">Payment Method</h2>
              </div>
              <p className="text-on-surface">{getPaymentMethodLabel(order.paymentMethod)}</p>
              <p className="text-sm text-on-surface-variant mt-1">
                Payment status: <span className="font-semibold text-tertiary">Paid</span>
              </p>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-surface-container-low rounded-2xl p-6 border border-surface-container-highest">
              <h3 className="text-lg font-bold text-on-surface mb-4">Order Summary</h3>

              {/* Dates */}
              <div className="space-y-2 text-sm mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">Order Date</span>
                  <span className="text-on-surface">{formatDate(order.createdAt)}</span>
                </div>
                {order.estimatedDelivery && (
                  <div className="flex items-center justify-between">
                    <span className="text-on-surface-variant">Est. Delivery</span>
                    <span className="text-on-surface">{formatDate(order.estimatedDelivery)}</span>
                  </div>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-2 pt-4 border-t border-surface-container-highest">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span className="font-medium text-on-surface">${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-on-surface-variant">Shipping</span>
                  <span className="font-medium text-on-surface">
                    {order.shipping === 0 ? (
                      <span className="text-tertiary font-bold">FREE</span>
                    ) : (
                      `$${order.shipping.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-on-surface-variant">Tax</span>
                  <span className="font-medium text-on-surface">${order.tax.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-surface-container-highest text-base font-bold">
                  <span className="text-on-surface">Total</span>
                  <span className="text-primary text-xl">${order.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 pt-4 border-t border-surface-container-highest space-y-2">
                <Link to="/products" className="block">
                  <Button variant="outline" className="w-full">
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default OrderDetailPage;

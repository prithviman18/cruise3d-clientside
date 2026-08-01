import React from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../useCartStore';
import { Button } from '../../../components/ui/Button';

export const CartDrawer: React.FC = () => {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal } = useCartStore();
  const subtotal = getSubtotal();

  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 20.0;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md overflow-y-auto border-l border-surface-container-highest bg-surface shadow-2xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-surface-container-highest px-6 py-4">
            <h2 className="text-lg font-bold text-on-surface">
              Your Cart ({items.length} {items.length === 1 ? 'item' : 'items'})
            </h2>
            <button
              type="button"
              onClick={closeCart}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition hover:bg-surface-container-high"
              aria-label="Close cart"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <span className="material-symbols-outlined text-6xl text-outline mb-4">
                  shopping_cart
                </span>
                <p className="text-lg font-medium text-on-surface">Your cart is empty</p>
                <p className="text-sm text-on-surface-variant mt-1 mb-6">
                  Add some items to get started
                </p>
                <Button variant="primary" onClick={closeCart}>
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <ul className="space-y-4">
                {items.map((item) => {
                  const lineTotal = item.priceAtAddition * item.quantity;
                  return (
                    <li
                      key={item.id}
                      className="flex gap-4 rounded-xl border border-surface-container-highest bg-surface-container-low p-3"
                    >
                      {/* Product Image */}
                      <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-surface-container">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div>
                          <h4 className="font-semibold text-on-surface text-sm truncate">
                            {item.product.title}
                          </h4>
                          <p className="text-xs text-on-surface-variant truncate">
                            {item.selectedFinish || item.product.material}
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          {/* Quantity Stepper */}
                          <div className="inline-flex items-center border border-surface-container-highest rounded-lg bg-surface-container">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="h-7 w-7 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high rounded-md transition"
                              aria-label="Decrease quantity"
                            >
                              <span className="material-symbols-outlined text-sm">remove</span>
                            </button>
                            <span className="w-6 text-center text-xs font-bold text-on-surface">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="h-7 w-7 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high rounded-md transition"
                              aria-label="Increase quantity"
                            >
                              <span className="material-symbols-outlined text-sm">add</span>
                            </button>
                          </div>

                          {/* Line Total */}
                          <span className="font-bold text-on-surface text-sm">
                            ${lineTotal.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="self-start h-8 w-8 flex items-center justify-center rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container transition"
                        aria-label="Remove item"
                      >
                        <span className="material-symbols-outlined text-sm">close</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-surface-container-highest bg-surface-container-low px-6 py-4">
              {/* Summary */}
              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="font-medium text-on-surface">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Shipping</span>
                  <span className="font-medium text-on-surface">
                    {shipping === 0 ? (
                      <span className="text-tertiary font-bold">FREE</span>
                    ) : (
                      `$${shipping.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Tax (5%)</span>
                  <span className="font-medium text-on-surface">${tax.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-surface-container-highest text-base font-bold text-on-surface">
                  <span>Total</span>
                  <span className="text-primary text-lg">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2">
                <Link to="/cart" onClick={closeCart} className="w-full">
                  <Button variant="outline" size="lg" className="w-full">
                    View Cart
                  </Button>
                </Link>
                <Link to="/checkout" onClick={closeCart} className="w-full">
                  <Button variant="primary" size="lg" className="w-full">
                    Checkout
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

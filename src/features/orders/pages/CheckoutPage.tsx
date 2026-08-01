import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../../cart/useCartStore';
import { CheckoutStepper, type CheckoutStep } from '../components/CheckoutStepper';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import type {
  BillingAddress,
  ShippingAddress,
  PaymentMethod,
  Order,
} from '../types';

const initialBillingAddress: BillingAddress = {
  fullName: '',
  email: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  country: 'United States',
  state: '',
  city: '',
  zipCode: '',
};

const COUNTRIES = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany'];
const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
  'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
  'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire',
  'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
  'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia',
  'Wisconsin', 'Wyoming',
];

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { items, getSubtotal, clearCart } = useCartStore();

  const [currentStep, setCurrentStep] = useState<CheckoutStep>('billing');
  const [completedSteps, setCompletedSteps] = useState<CheckoutStep[]>([]);

  const [billingAddress, setBillingAddress] = useState<BillingAddress>(initialBillingAddress);
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>(initialBillingAddress);
  const [sameAsBilling, setSameAsBilling] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit-card');
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = getSubtotal();
  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 20.0;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateBillingAddress = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!billingAddress.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!billingAddress.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billingAddress.email))
      newErrors.email = 'Invalid email address';
    if (!billingAddress.phone.trim()) newErrors.phone = 'Phone is required';
    if (!billingAddress.addressLine1.trim()) newErrors.addressLine1 = 'Address is required';
    if (!billingAddress.country) newErrors.country = 'Country is required';
    if (!billingAddress.state) newErrors.state = 'State is required';
    if (!billingAddress.city.trim()) newErrors.city = 'City is required';
    if (!billingAddress.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateShippingAddress = (): boolean => {
    if (sameAsBilling) return true;

    const newErrors: Record<string, string> = {};
    if (!shippingAddress.fullName.trim()) newErrors.shippingFullName = 'Full name is required';
    if (!shippingAddress.email.trim()) newErrors.shippingEmail = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shippingAddress.email))
      newErrors.shippingEmail = 'Invalid email address';
    if (!shippingAddress.phone.trim()) newErrors.shippingPhone = 'Phone is required';
    if (!shippingAddress.addressLine1.trim())
      newErrors.shippingAddressLine1 = 'Address is required';
    if (!shippingAddress.country) newErrors.shippingCountry = 'Country is required';
    if (!shippingAddress.state) newErrors.shippingState = 'State is required';
    if (!shippingAddress.city.trim()) newErrors.shippingCity = 'City is required';
    if (!shippingAddress.zipCode.trim()) newErrors.shippingZipCode = 'ZIP code is required';

    setErrors((prev) => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (currentStep === 'billing') {
      if (!validateBillingAddress()) return;
      addCompletedStep('billing');
      setCurrentStep('shipping');
    } else if (currentStep === 'shipping') {
      if (!validateShippingAddress()) return;
      addCompletedStep('shipping');
      setCurrentStep('summary');
    } else if (currentStep === 'summary') {
      addCompletedStep('summary');
      setCurrentStep('payment');
    } else if (currentStep === 'payment') {
      addCompletedStep('payment');
      placeOrder();
    }
  };

  const addCompletedStep = (step: CheckoutStep) => {
    if (!completedSteps.includes(step)) {
      setCompletedSteps([...completedSteps, step]);
    }
  };

  const placeOrder = async () => {
    setIsProcessing(true);

    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Create order
    const order: Order = {
      id: `order-${Date.now()}`,
      orderNumber: `CRU-${Date.now().toString(36).toUpperCase()}`,
      status: 'placed',
      items: items.map((item) => ({
        id: item.id,
        productId: item.product.id,
        productTitle: item.product.title,
        productImage: item.product.images[0],
        selectedFinish: item.selectedFinish,
        quantity: item.quantity,
        priceAtAddition: item.priceAtAddition,
      })),
      billingAddress,
      shippingAddress: sameAsBilling ? billingAddress : shippingAddress,
      paymentMethod,
      subtotal,
      shipping,
      tax,
      total,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    };

    // Clear cart and navigate to confirmation
    clearCart();
    navigate(`/orders/${order.id}`, { state: { order } });
    setIsProcessing(false);
  };

  const handleStepClick = (step: CheckoutStep) => {
    if (completedSteps.includes(step) || step === currentStep) {
      setCurrentStep(step);
    }
  };

  const renderAddressForm = (
    address: BillingAddress | ShippingAddress,
    prefix: string,
    title: string
  ) => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-on-surface">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Input
            label="Full Name"
            value={address.fullName}
            onChange={(e) => {
              const field = prefix === 'billing' ? 'fullName' : 'shippingFullName';
              setErrors((prev) => ({ ...prev, [field]: '' }));
              if (prefix === 'billing') {
                setBillingAddress({ ...billingAddress, fullName: e.target.value });
              } else {
                setShippingAddress({ ...shippingAddress, fullName: e.target.value });
              }
            }}
            error={prefix === 'billing' ? errors.fullName : errors.shippingFullName}
            icon="person"
          />
        </div>
        <div className="md:col-span-2">
          <Input
            label="Email"
            type="email"
            value={address.email}
            onChange={(e) => {
              const field = prefix === 'billing' ? 'email' : 'shippingEmail';
              setErrors((prev) => ({ ...prev, [field]: '' }));
              if (prefix === 'billing') {
                setBillingAddress({ ...billingAddress, email: e.target.value });
              } else {
                setShippingAddress({ ...shippingAddress, email: e.target.value });
              }
            }}
            error={prefix === 'billing' ? errors.email : errors.shippingEmail}
            icon="mail"
          />
        </div>
        <div className="md:col-span-2">
          <Input
            label="Phone"
            type="tel"
            value={address.phone}
            onChange={(e) => {
              const field = prefix === 'billing' ? 'phone' : 'shippingPhone';
              setErrors((prev) => ({ ...prev, [field]: '' }));
              if (prefix === 'billing') {
                setBillingAddress({ ...billingAddress, phone: e.target.value });
              } else {
                setShippingAddress({ ...shippingAddress, phone: e.target.value });
              }
            }}
            error={prefix === 'billing' ? errors.phone : errors.shippingPhone}
            icon="phone"
          />
        </div>
        <div className="md:col-span-2">
          <Input
            label="Address Line 1"
            value={address.addressLine1}
            onChange={(e) => {
              const field = prefix === 'billing' ? 'addressLine1' : 'shippingAddressLine1';
              setErrors((prev) => ({ ...prev, [field]: '' }));
              if (prefix === 'billing') {
                setBillingAddress({ ...billingAddress, addressLine1: e.target.value });
              } else {
                setShippingAddress({ ...shippingAddress, addressLine1: e.target.value });
              }
            }}
            error={prefix === 'billing' ? errors.addressLine1 : errors.shippingAddressLine1}
            icon="home"
          />
        </div>
        <div className="md:col-span-2">
          <Input
            label="Address Line 2 (Optional)"
            value={address.addressLine2 || ''}
            onChange={(e) => {
              if (prefix === 'billing') {
                setBillingAddress({ ...billingAddress, addressLine2: e.target.value });
              } else {
                setShippingAddress({ ...shippingAddress, addressLine2: e.target.value });
              }
            }}
            icon="apartment"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1.5 block">Country</label>
          <select
            value={address.country}
            onChange={(e) => {
              const field = prefix === 'billing' ? 'country' : 'shippingCountry';
              setErrors((prev) => ({ ...prev, [field]: '' }));
              if (prefix === 'billing') {
                setBillingAddress({ ...billingAddress, country: e.target.value });
              } else {
                setShippingAddress({ ...shippingAddress, country: e.target.value });
              }
            }}
            className="w-full px-3.5 py-2 text-sm bg-white border rounded-lg border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
          >
            <option value="">Select Country</option>
            {COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          {prefix === 'billing' ? errors.country && (
            <p className="text-xs text-red-600 mt-1">{errors.country}</p>
          ) : errors.shippingCountry && (
            <p className="text-xs text-red-600 mt-1">{errors.shippingCountry}</p>
          )}
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1.5 block">State</label>
          <select
            value={address.state}
            onChange={(e) => {
              const field = prefix === 'billing' ? 'state' : 'shippingState';
              setErrors((prev) => ({ ...prev, [field]: '' }));
              if (prefix === 'billing') {
                setBillingAddress({ ...billingAddress, state: e.target.value });
              } else {
                setShippingAddress({ ...shippingAddress, state: e.target.value });
              }
            }}
            className="w-full px-3.5 py-2 text-sm bg-white border rounded-lg border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
          >
            <option value="">Select State</option>
            {US_STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
          {prefix === 'billing' ? errors.state && (
            <p className="text-xs text-red-600 mt-1">{errors.state}</p>
          ) : errors.shippingState && (
            <p className="text-xs text-red-600 mt-1">{errors.shippingState}</p>
          )}
        </div>
        <div>
          <Input
            label="City"
            value={address.city}
            onChange={(e) => {
              const field = prefix === 'billing' ? 'city' : 'shippingCity';
              setErrors((prev) => ({ ...prev, [field]: '' }));
              if (prefix === 'billing') {
                setBillingAddress({ ...billingAddress, city: e.target.value });
              } else {
                setShippingAddress({ ...shippingAddress, city: e.target.value });
              }
            }}
            error={prefix === 'billing' ? errors.city : errors.shippingCity}
            icon="location_city"
          />
        </div>
        <div>
          <Input
            label="ZIP Code"
            value={address.zipCode}
            onChange={(e) => {
              const field = prefix === 'billing' ? 'zipCode' : 'shippingZipCode';
              setErrors((prev) => ({ ...prev, [field]: '' }));
              if (prefix === 'billing') {
                setBillingAddress({ ...billingAddress, zipCode: e.target.value });
              } else {
                setShippingAddress({ ...shippingAddress, zipCode: e.target.value });
              }
            }}
            error={prefix === 'billing' ? errors.zipCode : errors.shippingZipCode}
            icon="pin_drop"
          />
        </div>
      </div>
    </div>
  );

  const renderOrderSummary = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-on-surface">Order Summary</h3>
      <div className="space-y-3 max-h-64 overflow-y-auto">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex gap-3 p-3 rounded-xl bg-surface-container-low border border-surface-container-highest"
          >
            <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-surface-container">
              <img
                src={item.product.images[0]}
                alt={item.product.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-on-surface text-sm truncate">
                {item.product.title}
              </h4>
              <p className="text-xs text-on-surface-variant truncate">
                {item.selectedFinish || item.product.material}
              </p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-on-surface-variant">Qty: {item.quantity}</span>
                <span className="font-semibold text-on-surface text-sm">
                  ${(item.priceAtAddition * item.quantity).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2 pt-4 border-t border-surface-container-highest">
        <div className="flex items-center justify-between text-sm">
          <span className="text-on-surface-variant">Subtotal</span>
          <span className="font-medium text-on-surface">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-on-surface-variant">Shipping</span>
          <span className="font-medium text-on-surface">
            {shipping === 0 ? (
              <span className="text-tertiary font-bold">FREE</span>
            ) : (
              `$${shipping.toFixed(2)}`
            )}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-on-surface-variant">Tax (5%)</span>
          <span className="font-medium text-on-surface">${tax.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-surface-container-highest text-base font-bold">
          <span className="text-on-surface">Total</span>
          <span className="text-primary text-xl">${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );

  const renderPaymentMethod = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-on-surface">Payment Method</h3>
      <div className="space-y-3">
        <label
          className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
            paymentMethod === 'credit-card'
              ? 'border-primary bg-primary/5'
              : 'border-surface-container-highest hover:border-surface-container-high'
          }`}
        >
          <input
            type="radio"
            name="paymentMethod"
            value="credit-card"
            checked={paymentMethod === 'credit-card'}
            onChange={() => setPaymentMethod('credit-card')}
            className="w-4 h-4 text-primary"
          />
          <span className="material-symbols-outlined text-2xl text-on-surface-variant">
            credit_card
          </span>
          <div className="flex-1">
            <span className="font-medium text-on-surface">Credit / Debit Card</span>
            <p className="text-xs text-on-surface-variant">Visa, Mastercard, Amex</p>
          </div>
        </label>

        <label
          className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
            paymentMethod === 'upi'
              ? 'border-primary bg-primary/5'
              : 'border-surface-container-highest hover:border-surface-container-high'
          }`}
        >
          <input
            type="radio"
            name="paymentMethod"
            value="upi"
            checked={paymentMethod === 'upi'}
            onChange={() => setPaymentMethod('upi')}
            className="w-4 h-4 text-primary"
          />
          <span className="material-symbols-outlined text-2xl text-on-surface-variant">
            qr_code
          </span>
          <div className="flex-1">
            <span className="font-medium text-on-surface">UPI</span>
            <p className="text-xs text-on-surface-variant">Pay with UPI ID</p>
          </div>
        </label>

        <label
          className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
            paymentMethod === 'cod'
              ? 'border-primary bg-primary/5'
              : 'border-surface-container-highest hover:border-surface-container-high'
          }`}
        >
          <input
            type="radio"
            name="paymentMethod"
            value="cod"
            checked={paymentMethod === 'cod'}
            onChange={() => setPaymentMethod('cod')}
            className="w-4 h-4 text-primary"
          />
          <span className="material-symbols-outlined text-2xl text-on-surface-variant">
            payments
          </span>
          <div className="flex-1">
            <span className="font-medium text-on-surface">Cash on Delivery</span>
            <p className="text-xs text-on-surface-variant">Pay when you receive</p>
          </div>
        </label>
      </div>

      {paymentMethod === 'credit-card' && (
        <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-highest space-y-4">
          <Input label="Card Number" placeholder="1234 5678 9012 3456" icon="credit_card" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Expiry Date" placeholder="MM/YY" />
            <Input label="CVV" placeholder="123" type="password" />
          </div>
          <Input label="Cardholder Name" placeholder="John Doe" icon="person" />
        </div>
      )}

      {paymentMethod === 'upi' && (
        <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-highest">
          <Input label="UPI ID" placeholder="yourname@upi" icon="qr_code" />
        </div>
      )}
    </div>
  );

  return (
    <main className="min-h-screen bg-surface px-6 py-12">
      <div className="mx-auto max-w-container-max">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-on-surface">Checkout</h1>
          <p className="text-on-surface-variant mt-1">
            Complete your order in a few simple steps
          </p>
        </div>

        {/* Stepper */}
        <div className="mb-8 bg-surface-container-low rounded-2xl p-6 border border-surface-container-highest">
          <CheckoutStepper
            currentStep={currentStep}
            completedSteps={completedSteps}
            onStepClick={handleStepClick}
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Billing Address */}
            {currentStep === 'billing' && (
              <div className="bg-surface-container-low rounded-2xl p-6 border border-surface-container-highest">
                {renderAddressForm(billingAddress, 'billing', 'Billing Address')}
              </div>
            )}

            {/* Shipping Address */}
            {currentStep === 'shipping' && (
              <div className="bg-surface-container-low rounded-2xl p-6 border border-surface-container-highest space-y-6">
                {renderAddressForm(billingAddress, 'billing', 'Billing Address')}

                <div className="pt-4 border-t border-surface-container-highest">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sameAsBilling}
                      onChange={(e) => setSameAsBilling(e.target.checked)}
                      className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary"
                    />
                    <span className="text-sm font-medium text-on-surface">
                      Shipping address same as billing
                    </span>
                  </label>
                </div>

                {!sameAsBilling && (
                  <div className="pt-4 border-t border-surface-container-highest">
                    {renderAddressForm(shippingAddress, 'shipping', 'Shipping Address')}
                  </div>
                )}
              </div>
            )}

            {/* Order Summary */}
            {currentStep === 'summary' && (
              <div className="bg-surface-container-low rounded-2xl p-6 border border-surface-container-highest">
                {renderOrderSummary()}
              </div>
            )}

            {/* Payment */}
            {currentStep === 'payment' && (
              <div className="bg-surface-container-low rounded-2xl p-6 border border-surface-container-highest space-y-6">
                {renderPaymentMethod()}
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between gap-4">
              {currentStep !== 'billing' && (
                <Button
                  variant="outline"
                  onClick={() => {
                    const currentIndex = ['billing', 'shipping', 'summary', 'payment'].indexOf(
                      currentStep
                    );
                    if (currentIndex > 0) {
                      setCurrentStep(
                        ['billing', 'shipping', 'summary', 'payment'][
                          currentIndex - 1
                        ] as CheckoutStep
                      );
                    }
                  }}
                >
                  <span className="material-symbols-outlined">arrow_back</span>
                  Back
                </Button>
              )}
              <div className="flex-1" />
              <Button
                variant="primary"
                size="lg"
                onClick={handleNextStep}
                isLoading={isProcessing}
                className="min-w-[180px]"
              >
                {currentStep === 'payment' ? (
                  <>
                    Place Order
                    <span className="material-symbols-outlined">check</span>
                  </>
                ) : (
                  <>
                    Save & Continue
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Right Column - Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-surface-container-low rounded-2xl p-6 border border-surface-container-highest">
              <h3 className="text-lg font-bold text-on-surface mb-4">Order Summary</h3>

              {/* Mini Item Cards */}
              <div className="space-y-3 mb-6 max-h-48 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-surface-container">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-on-surface text-sm truncate">
                        {item.product.title}
                      </h4>
                      <p className="text-xs text-on-surface-variant">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-semibold text-on-surface text-sm">
                      ${(item.priceAtAddition * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-2 pt-4 border-t border-surface-container-highest">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span className="font-medium text-on-surface">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-on-surface-variant">Shipping</span>
                  <span className="font-medium text-on-surface">
                    {shipping === 0 ? (
                      <span className="text-tertiary font-bold">FREE</span>
                    ) : (
                      `$${shipping.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-on-surface-variant">Tax (5%)</span>
                  <span className="font-medium text-on-surface">${tax.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-surface-container-highest text-base font-bold">
                  <span className="text-on-surface">Total</span>
                  <span className="text-primary text-xl">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Check,
  User,
  MapPin,
  CreditCard,
  Smartphone,
  Wallet,
  Lock,
  Info,
  ShoppingBag,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';
import { OrderService } from '../services/orderService';
import { CustomerService } from '../services/customerService';
import { PaymentService } from '../services/paymentService';
import type { PaymentMethod } from '../types';
import Breadcrumb from '../components/ui/Breadcrumb';
import LuxuryImage from '../components/ui/LuxuryImage';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu & Kashmir',
  'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha',
  'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, shipping, couponCode, couponDiscount, total, clearCart } = useCart();
  const { refreshAllData, showToast } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [customerInfo, setCustomerInfo] = useState({ name: '', mobile: '', email: '' });
  const [address, setAddress] = useState({
    flat: '',
    street: '',
    city: '',
    state: '',
    pinCode: '',
    landmark: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [upiId, setUpiId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placingOrder, setPlacingOrder] = useState(false);

  if (items.length === 0) {
    return (
      <div className="bg-warm-ivory min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <ShoppingBag className="w-12 h-12 text-antique-gold mb-4" />
        <h1 className="font-heading text-3xl text-charcoal mb-2">Your Bag Is Empty</h1>
        <p className="text-sm text-charcoal/65 mb-6 max-w-md">
          Please add at least one saree to your shopping bag before proceeding to simulated checkout.
        </p>
        <Link to="/shop" className="btn-primary">
          Explore Collection
        </Link>
      </div>
    );
  }

  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (customerInfo.name.trim().length < 2) e.name = 'Full name is required.';
    if (!/^[6-9]\d{9}$/.test(customerInfo.mobile.trim()))
      e.mobile = 'Enter a valid 10-digit Indian mobile number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerInfo.email.trim()))
      e.email = 'Enter a valid email address.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: Record<string, string> = {};
    if (!address.flat.trim()) e.flat = 'House / Flat number is required.';
    if (!address.street.trim()) e.street = 'Street / Locality is required.';
    if (!address.city.trim()) e.city = 'City is required.';
    if (!address.state) e.state = 'Please select a state.';
    if (!/^\d{6}$/.test(address.pinCode.trim())) e.pinCode = 'Enter a valid 6-digit PIN code.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (placingOrder) return;
    setPlacingOrder(true);

    try {
      const payResult = await PaymentService.simulatePayment(paymentMethod, total);

      const customer = CustomerService.upsertFromOrder({
        name: customerInfo.name.trim(),
        email: customerInfo.email.trim(),
        phone: customerInfo.mobile.trim(),
        address,
        orderTotal: total,
      });

      const createdOrder = OrderService.create({
        customerId: customer.id,
        customerName: customerInfo.name.trim(),
        customerEmail: customerInfo.email.trim(),
        customerPhone: customerInfo.mobile.trim(),
        items: items.map((i) => ({
          productId: i.productId,
          name: i.name,
          image: i.image,
          color: i.color,
          quantity: i.quantity,
          price: i.price,
          mrp: i.mrp,
          fabric: i.fabric,
        })),
        shippingAddress: address,
        subtotal,
        shipping,
        discount: couponDiscount,
        total,
        couponCode: couponCode ?? undefined,
        paymentMethod,
        paymentStatus: payResult.status,
        orderStatus: 'confirmed',
        notes: `Simulated ${paymentMethod.toUpperCase()} ref: ${payResult.transactionId}`,
      });

      clearCart();
      refreshAllData();
      showToast(`Demo Order ${createdOrder.id} confirmed!`, 'success');
      navigate('/order-confirmation', { state: { order: createdOrder } });
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <div className="bg-warm-ivory min-h-screen py-10 sm:py-14">
      <div className="container-luxury">
        <Breadcrumb items={[{ label: 'Bag', to: '/cart' }, { label: 'Checkout' }]} className="mb-6" />

        {/* Demo Phase Banner */}
        <div className="mb-8 px-4 py-3 bg-soft-cream border border-antique-gold/40 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-charcoal">
          <Info className="w-4 h-4 text-royal-red shrink-0 mt-0.5 sm:mt-0" />
          <p>
            <strong>Simulated Demo Checkout:</strong> This Phase 1 preview simulates order placement using mock data. No real payments, card details, or shipping dispatches occur.
          </p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-center gap-4 sm:gap-10 mb-10">
          {[
            { id: 1, label: 'Customer Info', icon: User },
            { id: 2, label: 'Delivery Address', icon: MapPin },
            { id: 3, label: 'Payment (UI)', icon: CreditCard },
          ].map((s) => {
            const Icon = s.icon;
            const active = step === s.id;
            const done = step > s.id;
            return (
              <div key={s.id} className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center border text-xs font-semibold transition-colors ${
                    done
                      ? 'bg-antique-gold border-antique-gold text-charcoal'
                      : active
                      ? 'bg-royal-red border-royal-red text-warm-ivory'
                      : 'border-charcoal/25 text-charcoal/50 bg-white'
                  }`}
                >
                  {done ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                </div>
                <span
                  className={`hidden sm:inline text-xs tracking-wider uppercase ${
                    active ? 'font-semibold text-charcoal' : 'text-charcoal/60'
                  }`}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form */}
          <div className="lg:col-span-7 bg-white border border-antique-gold/25 p-6 sm:p-8 shadow-card">
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="font-heading text-2xl uppercase tracking-wider text-charcoal border-b border-soft-cream pb-3">
                  1. Customer Information
                </h2>

                <div>
                  <label className="form-label" htmlFor="chk-name">Full Name *</label>
                  <input
                    id="chk-name"
                    type="text"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    placeholder="e.g. Ananya Deshmukh"
                    className="form-input"
                  />
                  {errors.name && <p className="text-xs text-royal-red mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="form-label" htmlFor="chk-mobile">Mobile Number *</label>
                    <input
                      id="chk-mobile"
                      type="tel"
                      maxLength={10}
                      value={customerInfo.mobile}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, mobile: e.target.value })}
                      placeholder="10-digit mobile number"
                      className="form-input"
                    />
                    {errors.mobile && <p className="text-xs text-royal-red mt-1">{errors.mobile}</p>}
                  </div>
                  <div>
                    <label className="form-label" htmlFor="chk-email">Email Address *</label>
                    <input
                      id="chk-email"
                      type="email"
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                      placeholder="you@example.com"
                      className="form-input"
                    />
                    {errors.email && <p className="text-xs text-royal-red mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="pt-4 flex justify-between items-center">
                  <Link to="/cart" className="text-xs uppercase tracking-widest text-charcoal/70 hover:text-royal-red flex items-center gap-1">
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back to Bag</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => validateStep1() && setStep(2)}
                    className="btn-primary"
                  >
                    <span>Continue to Address</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="font-heading text-2xl uppercase tracking-wider text-charcoal border-b border-soft-cream pb-3">
                  2. Delivery Address
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="form-label" htmlFor="chk-flat">House / Flat Number *</label>
                    <input
                      id="chk-flat"
                      type="text"
                      value={address.flat}
                      onChange={(e) => setAddress({ ...address, flat: e.target.value })}
                      placeholder="Flat / Villa / Suite No."
                      className="form-input"
                    />
                    {errors.flat && <p className="text-xs text-royal-red mt-1">{errors.flat}</p>}
                  </div>
                  <div>
                    <label className="form-label" htmlFor="chk-landmark">Landmark (Optional)</label>
                    <input
                      id="chk-landmark"
                      type="text"
                      value={address.landmark}
                      onChange={(e) => setAddress({ ...address, landmark: e.target.value })}
                      placeholder="Near temple, park, etc."
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label" htmlFor="chk-street">Street / Locality *</label>
                  <input
                    id="chk-street"
                    type="text"
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                    placeholder="Street, colony, or sector"
                    className="form-input"
                  />
                  {errors.street && <p className="text-xs text-royal-red mt-1">{errors.street}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="form-label" htmlFor="chk-city">City *</label>
                    <input
                      id="chk-city"
                      type="text"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      placeholder="City"
                      className="form-input"
                    />
                    {errors.city && <p className="text-xs text-royal-red mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="form-label" htmlFor="chk-state">State *</label>
                    <select
                      id="chk-state"
                      value={address.state}
                      onChange={(e) => setAddress({ ...address, state: e.target.value })}
                      className="form-input bg-white"
                    >
                      <option value="">Select state</option>
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                    {errors.state && <p className="text-xs text-royal-red mt-1">{errors.state}</p>}
                  </div>
                  <div>
                    <label className="form-label" htmlFor="chk-pin">PIN Code *</label>
                    <input
                      id="chk-pin"
                      type="text"
                      maxLength={6}
                      value={address.pinCode}
                      onChange={(e) => setAddress({ ...address, pinCode: e.target.value })}
                      placeholder="6-digit PIN"
                      className="form-input"
                    />
                    {errors.pinCode && <p className="text-xs text-royal-red mt-1">{errors.pinCode}</p>}
                  </div>
                </div>

                <div className="pt-4 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-secondary px-5 py-3"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => validateStep2() && setStep(3)}
                    className="btn-primary"
                  >
                    <span>Continue to Payment</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                <h2 className="font-heading text-2xl uppercase tracking-wider text-charcoal border-b border-soft-cream pb-3">
                  3. Payment Options (UI Simulation)
                </h2>

                <div className="space-y-3">
                  {[
                    {
                      id: 'upi' as PaymentMethod,
                      title: 'UPI (GPay, PhonePe, Paytm)',
                      sub: 'Simulated instant UPI confirmation — no real charge',
                      icon: Smartphone,
                    },
                    {
                      id: 'card' as PaymentMethod,
                      title: 'Credit / Debit Card',
                      sub: 'Razorpay-ready UI preview — do not enter real card numbers',
                      icon: CreditCard,
                    },
                    {
                      id: 'cod' as PaymentMethod,
                      title: 'Cash on Delivery (COD)',
                      sub: 'Pay upon delivery (Demo order simulation)',
                      icon: Wallet,
                    },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    const selected = paymentMethod === opt.id;
                    return (
                      <label
                        key={opt.id}
                        className={`flex items-start gap-3.5 p-4 border cursor-pointer transition-colors ${
                          selected
                            ? 'border-royal-red bg-soft-cream/40'
                            : 'border-charcoal/15 hover:border-antique-gold'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={selected}
                          onChange={() => setPaymentMethod(opt.id)}
                          className="mt-1 accent-royal-red"
                        />
                        <Icon className="w-5 h-5 text-antique-gold shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-charcoal">{opt.title}</p>
                          <p className="text-xs text-charcoal/60 mt-0.5">{opt.sub}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>

                {paymentMethod === 'upi' && (
                  <div className="p-4 bg-soft-cream/40 border border-soft-cream">
                    <label className="form-label" htmlFor="chk-upi">Sample UPI ID (Optional Demo Field)</label>
                    <input
                      id="chk-upi"
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="demo@upi"
                      className="form-input bg-white"
                    />
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="p-4 bg-soft-cream/40 border border-soft-cream text-xs text-charcoal/75 space-y-2">
                    <p className="font-semibold text-charcoal">
                      Mock Gateway Placeholder (Razorpay Integration Scheduled for Phase 2)
                    </p>
                    <p>
                      Click &ldquo;Simulate Order Confirmation&rdquo; below to preview the complete post-purchase experience without collecting card details.
                    </p>
                  </div>
                )}

                <div className="pt-4 flex flex-wrap justify-between items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="btn-secondary px-5 py-3"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    disabled={placingOrder}
                    className="btn-primary flex-1 sm:flex-initial"
                  >
                    <Lock className="w-4 h-4 text-antique-gold" />
                    <span>
                      {placingOrder
                        ? 'Confirming Demo Order...'
                        : `Simulate Order Confirmation · ₹${total.toLocaleString('en-IN')}`}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Order Summary */}
          <aside className="lg:col-span-5 bg-white border border-antique-gold/25 p-6 space-y-5 sticky top-28">
            <h3 className="font-heading text-2xl uppercase tracking-wider text-charcoal border-b border-soft-cream pb-3">
              Order Summary ({items.reduce((s, i) => s + i.quantity, 0)} items)
            </h3>

            <div className="space-y-3.5 max-h-72 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 items-center">
                  <div className="w-14 h-18 shrink-0 bg-soft-cream overflow-hidden">
                    <LuxuryImage
                      src={item.image}
                      alt={item.name}
                      aspectClass="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-heading text-base text-charcoal truncate">{item.name}</p>
                    <p className="text-xs text-charcoal/60">
                      {item.color.name} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-charcoal shrink-0">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 text-sm pt-4 border-t border-soft-cream">
              <div className="flex justify-between text-charcoal/75">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-charcoal/75">
                <span>Sample Shipping</span>
                <span>{shipping === 0 ? 'Complimentary' : `₹${shipping}`}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Coupon ({couponCode})</span>
                  <span>-₹{couponDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-semibold text-charcoal pt-3 border-t border-antique-gold/25">
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

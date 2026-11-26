import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, Tag, ArrowRight, ShoppingBag, ChevronLeft, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';
import Breadcrumb from '../components/ui/Breadcrumb';
import LuxuryImage from '../components/ui/LuxuryImage';

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
    couponCode,
    couponDiscount,
    subtotal,
    mrpTotal,
    shipping,
    shippingNote,
    total,
    cartCount,
  } = useCart();

  const { coupons } = useApp();
  const activeCoupons = coupons.filter((c) => c.isActive);

  const [couponInput, setCouponInput] = useState('');
  const [couponMessage, setCouponMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponMessage({ ok: res.success, text: res.message });
    if (res.success) setCouponInput('');
  };

  const mrpSavings = Math.max(0, mrpTotal - subtotal);

  return (
    <div className="bg-warm-ivory min-h-screen py-10 sm:py-14">
      <div className="container-luxury">
        <Breadcrumb items={[{ label: 'Shopping Bag' }]} className="mb-6" />

        <div className="mb-8 border-b border-antique-gold/25 pb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-label mb-1.5">Your Curated Selection</p>
            <h1 className="font-heading text-3xl sm:text-4xl font-light uppercase text-charcoal">
              Shopping Bag ({cartCount})
            </h1>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-royal-red hover:underline"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="bg-white border border-soft-cream p-14 text-center max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-soft-cream flex items-center justify-center mx-auto mb-5">
              <ShoppingBag className="w-7 h-7 text-royal-red" />
            </div>
            <h2 className="font-heading text-3xl text-charcoal mb-2">
              Your Shopping Bag Is Empty
            </h2>
            <p className="text-sm text-charcoal/65 mb-7">
              Explore our Banarasi silks, Kanjivaram heirlooms, and festive weaves to begin your order.
            </p>
            <Link to="/shop" className="btn-primary">
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Items */}
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-soft-cream p-4 sm:p-5 flex gap-4 sm:gap-6"
                >
                  <Link
                    to={`/product/${item.productId}`}
                    className="w-24 sm:w-28 aspect-[3/4] shrink-0 bg-soft-cream overflow-hidden"
                  >
                    <LuxuryImage
                      src={item.image}
                      alt={item.name}
                      aspectClass="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex justify-between gap-4">
                      <div>
                        <p className="text-[10px] tracking-[0.2em] uppercase text-antique-gold mb-1">
                          {item.category} · {item.fabric}
                        </p>
                        <Link
                          to={`/product/${item.productId}`}
                          className="font-heading text-xl text-charcoal hover:text-royal-red leading-snug"
                        >
                          {item.name}
                        </Link>
                        <div className="flex items-center gap-2 mt-1.5 text-xs text-charcoal/65">
                          <span
                            className="w-3 h-3 rounded-full border border-charcoal/20"
                            style={{ backgroundColor: item.color.hex }}
                          />
                          <span>Colour: {item.color.name}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-charcoal/40 hover:text-royal-red p-1 self-start"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-3 border-t border-soft-cream">
                      <div className="inline-flex items-center border border-charcoal/20">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 hover:bg-soft-cream transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-4 text-xs sm:text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-soft-cream transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-base sm:text-lg font-semibold text-charcoal">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                        {item.mrp > item.price && (
                          <span className="block text-xs text-charcoal/45 line-through">
                            ₹{(item.mrp * item.quantity).toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Summary */}
            <aside className="lg:col-span-4 bg-white border border-antique-gold/30 p-6 space-y-6 sticky top-28">
              <h2 className="font-heading text-2xl uppercase tracking-wider text-charcoal border-b border-soft-cream pb-3">
                Order Summary
              </h2>

              {/* Coupon Form */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/70 mb-2 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-antique-gold" />
                  <span>Mock Promo Code</span>
                </p>

                {couponCode ? (
                  <div className="flex items-center justify-between px-3.5 py-2.5 bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
                    <span>
                      Code <strong>{couponCode}</strong> applied (-₹
                      {couponDiscount.toLocaleString('en-IN')})
                    </span>
                    <button
                      onClick={() => {
                        removeCoupon();
                        setCouponMessage(null);
                      }}
                      aria-label="Remove coupon"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="e.g. ANUPOONAM10"
                      className="form-input py-2.5 text-xs uppercase"
                    />
                    <button type="submit" className="btn-secondary px-4 py-2.5 text-[11px] shrink-0">
                      Apply
                    </button>
                  </form>
                )}

                {couponMessage && (
                  <p
                    className={`text-xs mt-2 ${
                      couponMessage.ok ? 'text-emerald-700' : 'text-royal-red'
                    }`}
                  >
                    {couponMessage.text}
                  </p>
                )}

                {!couponCode && activeCoupons.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeCoupons.slice(0, 3).map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCouponInput(c.code)}
                        className="px-2 py-1 text-[10px] tracking-wider uppercase border border-antique-gold/40 bg-warm-ivory hover:bg-soft-cream"
                        title={c.description}
                      >
                        {c.code}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-3 text-sm pt-2 border-t border-soft-cream">
                <div className="flex justify-between text-charcoal/75">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {mrpSavings > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Catalog Discount (Sample)</span>
                    <span>-₹{mrpSavings.toLocaleString('en-IN')}</span>
                  </div>
                )}
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Coupon Savings ({couponCode})</span>
                    <span>-₹{couponDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-charcoal/75">
                  <span>Sample Shipping</span>
                  <span>{shipping === 0 ? 'Complimentary' : `₹${shipping}`}</span>
                </div>
                <p className="text-[11px] text-charcoal/55">{shippingNote}</p>

                <div className="flex justify-between text-lg font-semibold text-charcoal pt-3 border-t border-antique-gold/25">
                  <span>Total Amount</span>
                  <span>₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="space-y-3">
                <Link to="/checkout" className="btn-primary w-full text-center">
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/shop" className="btn-secondary w-full text-center">
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

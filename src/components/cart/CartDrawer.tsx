import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import LuxuryImage from '../ui/LuxuryImage';

export default function CartDrawer() {
  const {
    items,
    cartDrawerOpen,
    closeCartDrawer,
    updateQuantity,
    removeFromCart,
    subtotal,
    shipping,
    couponCode,
    couponDiscount,
    total,
    cartCount,
  } = useCart();

  return (
    <AnimatePresence>
      {cartDrawerOpen && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCartDrawer}
            className="fixed inset-0 bg-charcoal/55 backdrop-blur-sm"
          />

          {/* Slide-out Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-warm-ivory text-charcoal shadow-2xl flex flex-col z-10"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-antique-gold/25 flex items-center justify-between bg-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-royal-red" />
                <h2 className="font-heading text-xl font-medium tracking-wider uppercase text-charcoal">
                  Your Bag ({cartCount})
                </h2>
              </div>
              <button
                onClick={closeCartDrawer}
                className="p-2 text-charcoal/65 hover:text-royal-red transition-colors"
                aria-label="Close shopping bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-soft-cream flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-antique-gold" />
                  </div>
                  <h3 className="font-heading text-2xl text-charcoal mb-2">
                    Your Bag Is Empty
                  </h3>
                  <p className="text-sm text-charcoal/60 max-w-xs mb-6">
                    Discover our curated collection of Banarasi, Kanjivaram, and handwoven silk sarees.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeCartDrawer}
                    className="btn-primary"
                  >
                    Explore Sarees
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 p-3.5 bg-white border border-soft-cream"
                    >
                      <Link
                        to={`/product/${item.productId}`}
                        onClick={closeCartDrawer}
                        className="w-20 h-24 shrink-0 overflow-hidden bg-soft-cream"
                      >
                        <LuxuryImage
                          src={item.image}
                          alt={item.name}
                          aspectClass="w-full h-full"
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.productId}`}
                              onClick={closeCartDrawer}
                              className="font-heading text-base font-medium text-charcoal hover:text-royal-red leading-snug line-clamp-2"
                            >
                              {item.name}
                            </Link>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-charcoal/40 hover:text-royal-red p-1"
                              aria-label={`Remove ${item.name}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-xs text-charcoal/60">
                            <span
                              className="w-2.5 h-2.5 rounded-full border border-charcoal/20"
                              style={{ backgroundColor: item.color.hex }}
                            />
                            <span>{item.color.name}</span>
                            <span>·</span>
                            <span>{item.fabric}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-charcoal/20">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1.5 hover:bg-soft-cream transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-xs font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1.5 hover:bg-soft-cream transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-body text-sm font-semibold text-charcoal">
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-antique-gold/25 bg-white space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-charcoal/75">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-charcoal/75">
                    <span>Sample Shipping</span>
                    <span>{shipping === 0 ? 'Complimentary' : `₹${shipping}`}</span>
                  </div>
                  {couponCode && couponDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Coupon ({couponCode})</span>
                      <span>-₹{couponDiscount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-semibold text-base text-charcoal pt-2 border-t border-soft-cream">
                    <span>Estimated Total</span>
                    <span>₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/cart"
                    onClick={closeCartDrawer}
                    className="btn-secondary py-3 px-4 text-center"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={closeCartDrawer}
                    className="btn-primary py-3 px-4 text-center"
                  >
                    <span>Checkout</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

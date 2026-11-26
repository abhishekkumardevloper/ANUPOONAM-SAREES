import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, MapPin, Package, ArrowRight } from 'lucide-react';
import type { Order } from '../types';
import { useApp } from '../context/AppContext';
import LuxuryImage from '../components/ui/LuxuryImage';
import GoldDivider from '../components/ui/GoldDivider';

export default function OrderConfirmationPage() {
  const location = useLocation();
  const { orders } = useApp();
  const state = location.state as { order?: Order } | null;

  const order = state?.order || orders[0];

  if (!order) {
    return (
      <div className="container-luxury py-24 text-center">
        <h1 className="font-heading text-4xl mb-3">No Recent Order Found</h1>
        <Link to="/shop" className="btn-primary mt-4">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="bg-warm-ivory min-h-screen py-12 sm:py-16">
      <div className="container-luxury max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white border border-antique-gold/30 p-6 sm:p-10 shadow-luxury"
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="w-16 h-16 rounded-full bg-royal-red text-warm-ivory flex items-center justify-center mx-auto mb-5 border-2 border-antique-gold"
            >
              <Check className="w-8 h-8 text-antique-gold" />
            </motion.div>

            <p className="text-label mb-2">Simulated Demo Confirmation</p>
            <h1 className="font-heading text-3xl sm:text-5xl font-light text-charcoal mb-3">
              Thank You for Your Order
            </h1>
            <GoldDivider className="mb-4" />
            <p className="text-sm text-charcoal/70">
              Order ID:{' '}
              <span className="font-semibold text-charcoal tracking-wider">{order.id}</span> · Status:{' '}
              <span className="uppercase text-royal-red font-semibold">
                {order.orderStatus.replace(/_/g, ' ')}
              </span>
            </p>
          </div>

          {/* Delivery & Payment Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 p-5 bg-soft-cream/50 border border-antique-gold/20 mb-8 text-sm">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-charcoal/65 mb-2">
                <MapPin className="w-4 h-4 text-royal-red" />
                <span>Delivery Address</span>
              </p>
              <p className="font-medium text-charcoal">{order.customerName}</p>
              <p className="text-charcoal/75">
                {order.shippingAddress.flat}, {order.shippingAddress.street}
              </p>
              <p className="text-charcoal/75">
                {order.shippingAddress.city}, {order.shippingAddress.state} — {order.shippingAddress.pinCode}
              </p>
              <p className="text-xs text-charcoal/60 mt-1">Phone: {order.customerPhone}</p>
            </div>

            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-charcoal/65 mb-2">
                <Package className="w-4 h-4 text-royal-red" />
                <span>Order Details (Mock)</span>
              </p>
              <p className="text-charcoal/80">
                Payment Method: <strong className="uppercase">{order.paymentMethod}</strong>
              </p>
              <p className="text-charcoal/80">
                Payment Status: <strong className="capitalize">{order.paymentStatus}</strong>
              </p>
              <p className="text-charcoal/80 mt-1">
                Total Amount: <strong>₹{order.total.toLocaleString('en-IN')}</strong>
              </p>
            </div>
          </div>

          {/* Items */}
          <div className="space-y-3 mb-8">
            <h2 className="font-heading text-xl uppercase tracking-wider text-charcoal border-b border-soft-cream pb-2">
              Order Summary
            </h2>
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 py-2 border-b border-soft-cream/70">
                <div className="w-14 h-18 bg-soft-cream overflow-hidden shrink-0">
                  <LuxuryImage
                    src={item.image}
                    alt={item.name}
                    aspectClass="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-heading text-lg text-charcoal truncate">{item.name}</p>
                  <p className="text-xs text-charcoal/60">
                    {item.color.name} · Qty {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-sm text-charcoal">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to={`/orders/${order.id}`} className="btn-secondary justify-center">
              Track Order Details
            </Link>
            <Link to="/shop" className="btn-primary justify-center">
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

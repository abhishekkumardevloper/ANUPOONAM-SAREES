import { useParams, Link } from 'react-router-dom';
import { Check, Truck, MapPin, ChevronLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { OrderStatus } from '../types';
import Breadcrumb from '../components/ui/Breadcrumb';
import LuxuryImage from '../components/ui/LuxuryImage';

const JOURNEY_STEPS: { key: OrderStatus; label: string }[] = [
  { key: 'pending', label: 'Order Placed' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'processing', label: 'Processing' },
  { key: 'packed', label: 'Packed' },
  { key: 'shipped', label: 'Shipped' },
  { key: 'out_for_delivery', label: 'Out for Delivery' },
  { key: 'delivered', label: 'Delivered' },
];

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { orders } = useApp();

  const order = orders.find((o) => o.id.toLowerCase() === (id || '').toLowerCase());

  if (!order) {
    return (
      <div className="container-luxury py-24 text-center">
        <h1 className="font-heading text-3xl mb-3">Order Not Found</h1>
        <Link to="/orders" className="btn-primary mt-3">Back to Orders</Link>
      </div>
    );
  }

  const currentIdx = JOURNEY_STEPS.findIndex((s) => s.key === order.orderStatus);

  return (
    <div className="bg-warm-ivory min-h-screen py-10 sm:py-14">
      <div className="container-luxury max-w-4xl">
        <Breadcrumb
          items={[{ label: 'Orders', to: '/orders' }, { label: order.id }]}
          className="mb-6"
        />

        <div className="bg-white border border-antique-gold/25 p-6 sm:p-8 shadow-card space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-soft-cream">
            <div>
              <p className="text-label mb-1">Sample Order Record</p>
              <h1 className="font-heading text-3xl text-charcoal">Order {order.id}</h1>
              <p className="text-xs text-charcoal/60 mt-1">
                Placed on{' '}
                {new Date(order.createdAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
            </div>
            <span className="px-4 py-1.5 bg-royal-red text-warm-ivory text-xs uppercase tracking-widest font-medium">
              {order.orderStatus.replace(/_/g, ' ')}
            </span>
          </div>

          {/* Progress Journey */}
          {order.orderStatus !== 'cancelled' && order.orderStatus !== 'returned' && (
            <div>
              <h2 className="font-heading text-xl uppercase tracking-wider text-charcoal mb-4">
                Fulfilment Journey
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-7 gap-2">
                {JOURNEY_STEPS.map((step, idx) => {
                  const done = currentIdx >= idx;
                  return (
                    <div
                      key={step.key}
                      className={`p-3 border text-center ${
                        done
                          ? 'border-antique-gold bg-soft-cream/60 text-charcoal'
                          : 'border-soft-cream bg-white text-charcoal/40'
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full mx-auto mb-1.5 flex items-center justify-center text-[10px] ${
                          done ? 'bg-royal-red text-warm-ivory' : 'bg-soft-cream text-charcoal/50'
                        }`}
                      >
                        {done ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                      </div>
                      <span className="text-[11px] font-medium block leading-tight">
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tracking & Address */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-5 bg-soft-cream/40 border border-soft-cream text-sm">
            <div>
              <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-charcoal/60 mb-2">
                <MapPin className="w-4 h-4 text-royal-red" />
                <span>Shipping Destination</span>
              </p>
              <p className="font-medium text-charcoal">{order.customerName}</p>
              <p className="text-charcoal/75">
                {order.shippingAddress.flat}, {order.shippingAddress.street}
              </p>
              <p className="text-charcoal/75">
                {order.shippingAddress.city}, {order.shippingAddress.state} — {order.shippingAddress.pinCode}
              </p>
              <p className="text-xs text-charcoal/60 mt-1">Mobile: {order.customerPhone}</p>
            </div>

            <div>
              <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-charcoal/60 mb-2">
                <Truck className="w-4 h-4 text-royal-red" />
                <span>Logistics Preview (Mock)</span>
              </p>
              <p className="text-charcoal/80">
                Shipping Partner: <strong>{order.shippingPartner || 'Pending Assignment'}</strong>
              </p>
              <p className="text-charcoal/80">
                Tracking Number: <strong>{order.trackingNumber || 'Not generated yet'}</strong>
              </p>
              <p className="text-charcoal/80 mt-1">
                Payment: <strong className="uppercase">{order.paymentMethod}</strong> ({order.paymentStatus})
              </p>
            </div>
          </div>

          {/* Items */}
          <div>
            <h2 className="font-heading text-xl uppercase tracking-wider text-charcoal mb-4">
              Items in This Order
            </h2>
            <div className="space-y-3">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-3 border border-soft-cream">
                  <div className="w-16 h-20 bg-soft-cream shrink-0 overflow-hidden">
                    <LuxuryImage
                      src={item.image}
                      alt={item.name}
                      aspectClass="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.productId}`}
                      className="font-heading text-lg text-charcoal hover:text-royal-red"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-charcoal/60">
                      {item.color.name} · {item.fabric} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="font-semibold text-sm text-charcoal">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Status History Log */}
          <div>
            <h2 className="font-heading text-xl uppercase tracking-wider text-charcoal mb-3">
              Timeline Updates
            </h2>
            <div className="space-y-2.5 border-l-2 border-antique-gold/40 pl-4">
              {order.statusHistory.map((h, i) => (
                <div key={i} className="text-sm">
                  <span className="font-semibold uppercase text-xs tracking-wider text-royal-red">
                    {h.status.replace(/_/g, ' ')}
                  </span>
                  <span className="text-xs text-charcoal/50 ml-2">
                    {new Date(h.timestamp).toLocaleString('en-IN')}
                  </span>
                  {h.note && <p className="text-xs text-charcoal/75 mt-0.5">{h.note}</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-soft-cream flex justify-between items-center">
            <Link
              to="/orders"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-royal-red hover:underline"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>All Orders</span>
            </Link>
            <div className="text-right">
              <span className="text-xs text-charcoal/60 uppercase tracking-widest mr-2">Total:</span>
              <span className="text-xl font-semibold text-charcoal">
                ₹{order.total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

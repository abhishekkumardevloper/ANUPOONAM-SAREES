import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Printer, Save, Truck, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAdmin } from '../../context/AdminContext';
import type { OrderStatus } from '../../types';
import LuxuryImage from '../../components/ui/LuxuryImage';

const ALL_STATUSES: { value: OrderStatus; label: string }[] = [
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'processing', label: 'Processing' },
  { value: 'packed', label: 'Packed' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'out_for_delivery', label: 'Out for Delivery' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'returned', label: 'Returned' },
];

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const { orders } = useApp();
  const { updateOrderStatus } = useAdmin();

  const order = orders.find((o) => o.id === id);

  const [status, setStatus] = useState<OrderStatus>(order?.orderStatus || 'pending');
  const [trackingNumber, setTrackingNumber] = useState(order?.trackingNumber || '');
  const [shippingPartner, setShippingPartner] = useState(order?.shippingPartner || '');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (order) {
      setStatus(order.orderStatus);
      setTrackingNumber(order.trackingNumber || '');
      setShippingPartner(order.shippingPartner || '');
    }
  }, [order]);

  if (!order) {
    return (
      <div className="admin-card text-center py-12">
        <h1 className="font-heading text-2xl mb-3">Order Not Found</h1>
        <Link to="/admin/orders" className="btn-primary">Back to Orders</Link>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateOrderStatus(order.id, status, note.trim() || undefined, {
      trackingNumber: trackingNumber.trim() || undefined,
      shippingPartner: shippingPartner.trim() || undefined,
    });
    setNote('');
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-royal-red hover:underline mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Orders</span>
          </Link>
          <h1 className="font-heading text-3xl text-charcoal">
            Order {order.id}
          </h1>
          <p className="text-xs text-charcoal/60">
            Created {new Date(order.createdAt).toLocaleString('en-IN')} · Mock Invoice Ready
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="btn-secondary py-2.5 px-5 text-xs"
        >
          <Printer className="w-4 h-4" />
          <span>Print Mock Invoice</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Items & Address */}
        <div className="lg:col-span-7 space-y-6">
          <div className="admin-card space-y-4">
            <h2 className="font-heading text-2xl text-charcoal border-b border-soft-cream pb-2">
              Ordered Sarees
            </h2>
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center gap-4 py-2 border-b border-soft-cream/70">
                <div className="w-14 h-18 bg-soft-cream shrink-0 overflow-hidden">
                  <LuxuryImage
                    src={item.image}
                    alt={item.name}
                    aspectClass="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-charcoal">{item.name}</p>
                  <p className="text-xs text-charcoal/60">
                    {item.color.name} · {item.fabric} · Qty {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-sm">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </span>
              </div>
            ))}

            <div className="space-y-1.5 text-sm pt-2">
              <div className="flex justify-between text-charcoal/70">
                <span>Subtotal</span>
                <span>₹{order.subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-charcoal/70">
                <span>Shipping</span>
                <span>₹{order.shipping.toLocaleString('en-IN')}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount {order.couponCode ? `(${order.couponCode})` : ''}</span>
                  <span>-₹{order.discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between font-semibold text-base pt-2 border-t border-soft-cream">
                <span>Total</span>
                <span>₹{order.total.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div className="admin-card">
            <h2 className="font-heading text-2xl text-charcoal flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-royal-red" />
              <span>Customer Shipping Address</span>
            </h2>
            <div className="text-sm text-charcoal/80 space-y-1">
              <p className="font-semibold text-charcoal">{order.customerName}</p>
              <p>{order.customerEmail} · {order.customerPhone}</p>
              <p>{order.shippingAddress.flat}, {order.shippingAddress.street}</p>
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state} — {order.shippingAddress.pinCode}
              </p>
              {order.shippingAddress.landmark && (
                <p className="text-xs text-charcoal/60">Landmark: {order.shippingAddress.landmark}</p>
              )}
            </div>
          </div>
        </div>

        {/* Right: Status & Logistics Update */}
        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handleSave} className="admin-card space-y-4">
            <h2 className="font-heading text-2xl text-charcoal flex items-center gap-2 border-b border-soft-cream pb-2">
              <Truck className="w-4 h-4 text-royal-red" />
              <span>Update Fulfilment</span>
            </h2>

            <div>
              <label className="form-label" htmlFor="ord-status">Order Status</label>
              <select
                id="ord-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as OrderStatus)}
                className="form-input bg-white"
              >
                {ALL_STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="form-label" htmlFor="ord-partner">Shipping Partner</label>
              <input
                id="ord-partner"
                type="text"
                value={shippingPartner}
                onChange={(e) => setShippingPartner(e.target.value)}
                placeholder="e.g. BlueDart Luxury Express"
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label" htmlFor="ord-track">Tracking Number</label>
              <input
                id="ord-track"
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="e.g. SHP-9928374IN"
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label" htmlFor="ord-note">Timeline Note (Optional)</label>
              <input
                id="ord-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Dispatched from Varanasi hub"
                className="form-input"
              />
            </div>

            <button type="submit" className="btn-primary w-full justify-center">
              <Save className="w-4 h-4 text-antique-gold" />
              <span>Save Order Update</span>
            </button>
          </form>

          {/* Status History */}
          <div className="admin-card">
            <h3 className="font-heading text-xl text-charcoal mb-3">Status History</h3>
            <div className="space-y-3 border-l-2 border-antique-gold/40 pl-3.5">
              {order.statusHistory.map((h, i) => (
                <div key={i} className="text-xs">
                  <p className="font-semibold uppercase text-royal-red">
                    {h.status.replace(/_/g, ' ')}
                  </p>
                  <p className="text-charcoal/50">{new Date(h.timestamp).toLocaleString('en-IN')}</p>
                  {h.note && <p className="text-charcoal/80 mt-0.5">{h.note}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

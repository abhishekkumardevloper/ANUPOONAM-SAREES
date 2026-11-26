import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Search, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Breadcrumb from '../components/ui/Breadcrumb';
import LuxuryImage from '../components/ui/LuxuryImage';

export default function OrderHistoryPage() {
  const { orders } = useApp();
  const [query, setQuery] = useState('');

  const filtered = orders.filter((o) => {
    if (!query.trim()) return true;
    const q = query.trim().toLowerCase();
    return (
      o.id.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.items.some((i) => i.name.toLowerCase().includes(q))
    );
  });

  const badgeStyles: Record<string, string> = {
    pending: 'bg-amber-50 text-amber-800 border-amber-200',
    confirmed: 'bg-blue-50 text-blue-800 border-blue-200',
    processing: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    packed: 'bg-purple-50 text-purple-800 border-purple-200',
    shipped: 'bg-sky-50 text-sky-800 border-sky-200',
    out_for_delivery: 'bg-orange-50 text-orange-800 border-orange-200',
    delivered: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    cancelled: 'bg-red-50 text-royal-red border-red-200',
    returned: 'bg-stone-100 text-stone-700 border-stone-300',
  };

  return (
    <div className="bg-warm-ivory min-h-screen py-10 sm:py-14">
      <div className="container-luxury max-w-4xl">
        <Breadcrumb items={[{ label: 'Track Orders' }]} className="mb-6" />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-5 border-b border-antique-gold/25">
          <div>
            <p className="text-label mb-1.5">Demo Order Tracking</p>
            <h1 className="font-heading text-3xl sm:text-4xl font-light uppercase text-charcoal">
              Orders &amp; Tracking
            </h1>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-antique-gold absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Order ID (e.g. ORD-7K2X9A)"
              className="w-full pl-9 pr-3 py-2.5 border border-charcoal/20 bg-white text-xs sm:text-sm"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-soft-cream p-12 text-center">
            <Package className="w-10 h-10 text-antique-gold mx-auto mb-3" />
            <h2 className="font-heading text-2xl text-charcoal mb-2">No Orders Match Your Search</h2>
            <p className="text-sm text-charcoal/65 mb-6">
              Enter a valid sample Order ID or place a simulated order from checkout.
            </p>
            <Link to="/shop" className="btn-primary">
              Browse Sarees
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((order) => (
              <Link
                key={order.id}
                to={`/orders/${order.id}`}
                className="block bg-white border border-soft-cream hover:border-antique-gold transition-colors p-5 shadow-card"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-soft-cream">
                  <div>
                    <span className="font-semibold text-sm text-charcoal tracking-wider">
                      {order.id}
                    </span>
                    <span className="text-xs text-charcoal/55 ml-3">
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2.5 py-0.5 border text-[11px] font-medium uppercase tracking-wider ${
                        badgeStyles[order.orderStatus] || 'bg-soft-cream text-charcoal'
                      }`}
                    >
                      {order.orderStatus.replace(/_/g, ' ')}
                    </span>
                    <ChevronRight className="w-4 h-4 text-antique-gold" />
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {order.items.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="w-12 h-16 bg-soft-cream overflow-hidden">
                        <LuxuryImage
                          src={item.image}
                          alt={item.name}
                          aspectClass="w-full h-full"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                    <div className="text-xs sm:text-sm text-charcoal/80">
                      <p className="font-medium text-charcoal">{order.customerName}</p>
                      <p className="text-charcoal/60">
                        {order.items.reduce((s, i) => s + i.quantity, 0)} item(s) ·{' '}
                        {order.paymentMethod.toUpperCase()}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-charcoal/55">Total Amount</p>
                    <p className="text-lg font-semibold text-charcoal">
                      ₹{order.total.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

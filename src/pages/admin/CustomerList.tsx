import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Customer } from '../../types';

export default function CustomerList() {
  const { customers, orders } = useApp();
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const customerOrders = selectedCustomer
    ? orders.filter(
        (o) =>
          o.customerId === selectedCustomer.id ||
          o.customerEmail.toLowerCase() === selectedCustomer.email.toLowerCase()
      )
    : [];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-label mb-1">Patron Directory (Sample &amp; Demo Checkout Records)</p>
        <h1 className="font-heading text-3xl text-charcoal">
          Customers ({customers.length})
        </h1>
      </div>

      <div className="admin-card p-0 overflow-x-auto">
        <table className="w-full admin-table">
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Orders</th>
              <th>Total Purchase Value</th>
              <th>Latest Order</th>
              <th className="text-right">History</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td className="font-medium text-charcoal">{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>{c.orderCount}</td>
                <td className="font-semibold">₹{c.totalValue.toLocaleString('en-IN')}</td>
                <td className="text-xs">
                  {new Date(c.lastOrderDate).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </td>
                <td className="text-right">
                  <button
                    onClick={() => setSelectedCustomer(c)}
                    className="px-3 py-1.5 border border-charcoal/20 text-xs hover:border-antique-gold"
                  >
                    View Orders
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Customer Order History Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 bg-charcoal/60 flex items-center justify-center p-4">
          <div className="bg-white border border-antique-gold/30 max-w-2xl w-full p-6 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between pb-4 border-b border-soft-cream mb-4">
              <div>
                <h2 className="font-heading text-2xl text-charcoal">{selectedCustomer.name}</h2>
                <p className="text-xs text-charcoal/60">
                  {selectedCustomer.email} · {selectedCustomer.phone}
                </p>
              </div>
              <button
                onClick={() => setSelectedCustomer(null)}
                className="p-1.5 text-charcoal/60 hover:text-royal-red"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {customerOrders.length === 0 ? (
              <div className="py-10 text-center text-sm text-charcoal/65">
                <ShoppingBag className="w-8 h-8 text-antique-gold mx-auto mb-2" />
                No individual orders linked in local cache yet (summary value: ₹
                {selectedCustomer.totalValue.toLocaleString('en-IN')}).
              </div>
            ) : (
              <div className="space-y-3">
                {customerOrders.map((ord) => (
                  <Link
                    key={ord.id}
                    to={`/admin/orders/${ord.id}`}
                    className="block p-4 border border-soft-cream hover:border-antique-gold transition-colors"
                  >
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-semibold text-royal-red">{ord.id}</span>
                      <span className="uppercase text-xs px-2 py-0.5 bg-soft-cream">
                        {ord.orderStatus.replace(/_/g, ' ')}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-charcoal/70 mt-2">
                      <span>{ord.items.map((i) => i.name).join(', ')}</span>
                      <span className="font-semibold text-charcoal">
                        ₹{ord.total.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

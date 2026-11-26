import { Link } from 'react-router-dom';
import {
  IndianRupee,
  PackageCheck,
  ShoppingBag,
  Users,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Plus,
  ArrowRight,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useApp } from '../../context/AppContext';
import LuxuryImage from '../../components/ui/LuxuryImage';

export default function Dashboard() {
  const { stats, activity } = useAdmin();
  const { products, orders } = useApp();

  const kpis = [
    {
      label: 'Total Sales (Sample)',
      value: `₹${stats.totalSales.toLocaleString('en-IN')}`,
      icon: IndianRupee,
      accent: 'text-royal-red',
    },
    {
      label: 'Total Orders',
      value: stats.totalOrders,
      icon: PackageCheck,
      accent: 'text-antique-gold',
    },
    {
      label: 'Total Products',
      value: stats.totalProducts,
      icon: ShoppingBag,
      accent: 'text-charcoal',
    },
    {
      label: 'Total Customers',
      value: stats.totalCustomers,
      icon: Users,
      accent: 'text-charcoal',
    },
    {
      label: 'Pending Orders',
      value: stats.pendingOrders,
      icon: Clock,
      accent: 'text-amber-700',
    },
    {
      label: 'Delivered Orders',
      value: stats.deliveredOrders,
      icon: CheckCircle2,
      accent: 'text-emerald-700',
    },
    {
      label: 'Low Stock Products',
      value: stats.lowStockProducts,
      icon: AlertTriangle,
      accent: 'text-royal-red',
    },
  ];

  const maxRevenue = Math.max(...stats.revenueByMonth.map((m) => m.revenue), 1);
  const bestSelling = products.filter((p) => p.isBestSeller).slice(0, 5);
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-label mb-1">Mock Analytics Overview</p>
          <h1 className="font-heading text-3xl sm:text-4xl font-light text-charcoal">
            Atelier Dashboard
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/admin/products/new" className="btn-primary py-2.5 px-5 text-xs">
            <Plus className="w-4 h-4" />
            <span>Add Saree</span>
          </Link>
          <Link to="/admin/content" className="btn-secondary py-2.5 px-5 text-xs">
            Edit Storefront CMS
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-7 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="admin-card p-4">
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-4 h-4 ${kpi.accent}`} />
              </div>
              <p className="font-heading text-2xl font-semibold text-charcoal">
                {kpi.value}
              </p>
              <p className="text-[11px] text-charcoal/60 mt-1 leading-tight">{kpi.label}</p>
            </div>
          );
        })}
      </div>

      {/* Chart + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Revenue Bar Chart */}
        <div className="lg:col-span-8 admin-card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-heading text-2xl text-charcoal">Sample Monthly Sales</h2>
              <p className="text-xs text-charcoal/60">Simulated 6-month revenue trend (INR)</p>
            </div>
          </div>

          <div className="h-60 flex items-end justify-between gap-3 sm:gap-6 pt-6 border-b border-soft-cream">
            {stats.revenueByMonth.map((pt) => {
              const pct = Math.round((pt.revenue / maxRevenue) * 100);
              return (
                <div key={pt.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[10px] sm:text-xs font-medium text-charcoal/75">
                    ₹{Math.round(pt.revenue / 1000)}k
                  </span>
                  <div className="w-full max-w-[44px] bg-soft-cream flex items-end h-44 overflow-hidden">
                    <div
                      className="w-full bg-gradient-to-t from-rich-maroon via-royal-red to-antique-gold transition-all duration-500"
                      style={{ height: `${Math.max(pct, 8)}%` }}
                      title={`${pt.month}: ₹${pt.revenue.toLocaleString('en-IN')} (${pt.orders} orders)`}
                    />
                  </div>
                  <span className="text-xs font-medium text-charcoal pb-2">{pt.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-4 admin-card">
          <h2 className="font-heading text-2xl text-charcoal mb-4">Recent Activity</h2>
          <div className="space-y-3.5">
            {activity.slice(0, 6).map((act) => (
              <div key={act.id} className="border-l-2 border-antique-gold pl-3 py-0.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-royal-red">
                  {act.action}
                </p>
                <p className="text-xs text-charcoal/80 mt-0.5">{act.detail}</p>
                <p className="text-[10px] text-charcoal/45 mt-0.5">
                  {new Date(act.timestamp).toLocaleString('en-IN')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders + Best Selling Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 admin-card overflow-x-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-2xl text-charcoal">Recent Orders</h2>
            <Link
              to="/admin/orders"
              className="text-xs uppercase tracking-widest text-royal-red inline-flex items-center gap-1 hover:underline"
            >
              <span>All Orders</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <table className="w-full admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <Link
                      to={`/admin/orders/${o.id}`}
                      className="font-semibold text-royal-red hover:underline"
                    >
                      {o.id}
                    </Link>
                  </td>
                  <td>{o.customerName}</td>
                  <td>₹{o.total.toLocaleString('en-IN')}</td>
                  <td>
                    <span className="px-2 py-0.5 bg-soft-cream text-xs uppercase tracking-wider">
                      {o.orderStatus.replace(/_/g, ' ')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-5 admin-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-2xl text-charcoal">Best-Selling Sarees</h2>
            <Link
              to="/admin/products"
              className="text-xs uppercase tracking-widest text-royal-red inline-flex items-center gap-1 hover:underline"
            >
              <span>Manage</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {bestSelling.map((p) => (
              <Link
                key={p.id}
                to={`/admin/products/${p.id}`}
                className="flex items-center gap-3 p-2 hover:bg-warm-ivory transition-colors"
              >
                <div className="w-12 h-14 bg-soft-cream shrink-0 overflow-hidden">
                  <LuxuryImage
                    src={p.images[0]}
                    alt={p.name}
                    aspectClass="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-charcoal truncate">{p.name}</p>
                  <p className="text-xs text-charcoal/60">
                    Stock: {p.stock} · {p.category}
                  </p>
                </div>
                <span className="text-sm font-semibold text-charcoal">
                  ₹{p.price.toLocaleString('en-IN')}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

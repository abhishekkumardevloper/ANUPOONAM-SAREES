import { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  FolderTree,
  PackageCheck,
  Users,
  TicketPercent,
  FileEdit,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

const ADMIN_LINKS = [
  { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/products', label: 'Products', icon: ShoppingBag },
  { to: '/admin/categories', label: 'Categories', icon: FolderTree },
  { to: '/admin/orders', label: 'Orders', icon: PackageCheck },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/coupons', label: 'Offers & Coupons', icon: TicketPercent },
  { to: '/admin/content', label: 'Website Content', icon: FileEdit },
];

export default function AdminLayout() {
  const { adminUser, logout } = useAdmin();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-charcoal text-warm-ivory">
      <div className="px-5 py-5 border-b border-warm-ivory/10 flex items-center justify-between">
        <div>
          <p className="font-heading text-lg tracking-[0.2em] uppercase text-warm-ivory">
            ANUPOONAM
          </p>
          <p className="text-[10px] tracking-[0.25em] uppercase text-antique-gold">
            Admin Console · Demo
          </p>
        </div>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 text-warm-ivory/70 hover:text-warm-ivory"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {ADMIN_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 text-sm transition-colors border-l-2 ${
                  isActive
                    ? 'bg-antique-gold/15 text-antique-gold border-antique-gold font-medium'
                    : 'text-warm-ivory/75 border-transparent hover:bg-white/5 hover:text-warm-ivory'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-warm-ivory/10 space-y-2">
        <Link
          to="/"
          className="flex items-center justify-center gap-2 w-full py-2.5 border border-antique-gold/40 text-xs uppercase tracking-widest text-antique-gold hover:bg-antique-gold hover:text-charcoal transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>View Storefront</span>
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 w-full py-2.5 text-xs uppercase tracking-widest text-warm-ivory/70 hover:text-red-300 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-warm-ivory text-charcoal flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-charcoal/60"
          />
          <aside className="fixed inset-y-0 left-0 w-72 z-10 shadow-2xl">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white border-b border-antique-gold/25 px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-charcoal"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="px-2.5 py-0.5 bg-amber-50 border border-amber-200 text-amber-900 text-[10px] font-semibold uppercase tracking-widest">
              Mock Data Mode
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="text-right hidden sm:block">
              <p className="font-semibold text-charcoal">{adminUser?.name}</p>
              <p className="text-charcoal/55">{adminUser?.email}</p>
            </div>
            <Link
              to="/"
              className="lg:hidden inline-flex items-center gap-1 text-royal-red font-medium uppercase tracking-wider"
            >
              <span>Store</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-screen-2xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

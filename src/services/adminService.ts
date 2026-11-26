import type {
  ActivityLog,
  AdminUser,
  DashboardStats,
  Order,
  Product,
  Customer,
} from '../types';
import { readStorage, writeStorage, removeStorage } from './storage';

// =====================================================
// Admin Service (Demo Authentication & Analytics)
// WARNING: Demo-only frontend authentication.
// Future integration: Supabase Auth with RBAC (`admin` role)
// and Row-Level Security policies.
// =====================================================

const ADMIN_SESSION_KEY = 'anupoonam_admin_session_v1';
const ACTIVITY_KEY = 'anupoonam_admin_activity_v1';

const INITIAL_ACTIVITY: ActivityLog[] = [
  {
    id: 'act-1',
    action: 'New Sample Order',
    detail: 'ORD-V2LM9Q placed by Rhea Chatterjee (₹7,999)',
    timestamp: '2026-11-26T06:40:00Z',
    type: 'order',
  },
  {
    id: 'act-2',
    action: 'Shipment Dispatched',
    detail: 'ORD-P9XT5B marked Out for Delivery via BlueDart Luxury Express',
    timestamp: '2026-11-26T08:30:00Z',
    type: 'order',
  },
  {
    id: 'act-3',
    action: 'Low Stock Alert',
    detail: 'Bridal Red Velvet Saree (ANS-VEL-015) has 3 units remaining',
    timestamp: '2026-11-25T15:10:00Z',
    type: 'product',
  },
  {
    id: 'act-4',
    action: 'Collection Updated',
    detail: 'Featured Banarasi Silk curation refreshed for Festive Edit',
    timestamp: '2026-11-24T12:00:00Z',
    type: 'content',
  },
];

export const AdminService = {
  getSession(): AdminUser | null {
    return readStorage<AdminUser | null>(ADMIN_SESSION_KEY, null);
  },

  loginDemo(email: string, password: string): { success: boolean; user?: AdminUser; error?: string } {
    const normalizedEmail = email.trim().toLowerCase();
    if (
      (normalizedEmail === 'admin@anupoonam.com' && password === 'admin123') ||
      (normalizedEmail === 'demo@anupoonam.com' && password === 'demo123')
    ) {
      const user: AdminUser = {
        id: 'adm-demo-1',
        name: 'Poonam Atelier Admin (Demo)',
        email: normalizedEmail,
        role: 'admin',
      };
      writeStorage(ADMIN_SESSION_KEY, user);
      return { success: true, user };
    }
    return {
      success: false,
      error: 'Invalid demo credentials. Use admin@anupoonam.com / admin123.',
    };
  },

  logout(): void {
    removeStorage(ADMIN_SESSION_KEY);
  },

  getActivity(): ActivityLog[] {
    return readStorage<ActivityLog[]>(ACTIVITY_KEY, INITIAL_ACTIVITY);
  },

  logActivity(entry: Omit<ActivityLog, 'id' | 'timestamp'>): ActivityLog[] {
    const all = this.getActivity();
    const newEntry: ActivityLog = {
      ...entry,
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    const updated = [newEntry, ...all].slice(0, 20);
    writeStorage(ACTIVITY_KEY, updated);
    return updated;
  },

  computeStats(
    products: Product[],
    orders: Order[],
    customers: Customer[]
  ): DashboardStats {
    const activeOrders = orders.filter((o) => o.orderStatus !== 'cancelled');
    const totalSales = activeOrders.reduce((sum, o) => sum + o.total, 0);
    const pendingOrders = orders.filter(
      (o) =>
        o.orderStatus === 'pending' ||
        o.orderStatus === 'confirmed' ||
        o.orderStatus === 'processing' ||
        o.orderStatus === 'packed'
    ).length;
    const deliveredOrders = orders.filter(
      (o) => o.orderStatus === 'delivered'
    ).length;
    const lowStockProducts = products.filter((p) => p.stock <= 5).length;

    const revenueByMonth = [
      { month: 'Jun', revenue: 142000, orders: 14 },
      { month: 'Jul', revenue: 168500, orders: 18 },
      { month: 'Aug', revenue: 194000, orders: 21 },
      { month: 'Sep', revenue: 238000, orders: 27 },
      { month: 'Oct', revenue: 312000, orders: 36 },
      { month: 'Nov', revenue: Math.max(285000, totalSales + 228000), orders: orders.length + 28 },
    ];

    return {
      totalSales,
      totalOrders: orders.length,
      totalProducts: products.length,
      totalCustomers: customers.length,
      pendingOrders,
      deliveredOrders,
      lowStockProducts,
      revenueByMonth,
    };
  },
};

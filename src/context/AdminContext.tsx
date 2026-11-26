import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import type {
  ActivityLog,
  AdminUser,
  Category,
  Coupon,
  DashboardStats,
  Order,
  OrderStatus,
  Product,
  SiteContent,
} from '../types';
import { AdminService } from '../services/adminService';
import { OrderService } from '../services/orderService';
import { useApp } from './AppContext';

interface AdminContextValue {
  adminUser: AdminUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;

  stats: DashboardStats;
  activity: ActivityLog[];

  // Product CRUD
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Category CRUD
  addCategory: (category: Category) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;

  // Order management
  updateOrderStatus: (
    orderId: string,
    status: OrderStatus,
    note?: string,
    tracking?: { trackingNumber?: string; shippingPartner?: string }
  ) => void;

  // Coupon CRUD
  addCoupon: (coupon: Coupon) => void;
  updateCoupon: (id: string, updates: Partial<Coupon>) => void;
  deleteCoupon: (id: string) => void;

  // CMS Content
  updateSiteContent: (content: SiteContent) => void;
  resetSiteContent: () => void;
}

const AdminContext = createContext<AdminContextValue | undefined>(undefined);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const {
    products,
    categories,
    orders,
    customers,
    coupons,
    setProductsState,
    setCategoriesState,
    setOrdersState,
    setCouponsState,
    setSiteContentState,
    showToast,
  } = useApp();

  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => AdminService.getSession());
  const [activity, setActivity] = useState<ActivityLog[]>(() => AdminService.getActivity());

  const recordActivity = useCallback((entry: Omit<ActivityLog, 'id' | 'timestamp'>) => {
    const updated = AdminService.logActivity(entry);
    setActivity(updated);
  }, []);

  const login = useCallback((email: string, password: string) => {
    const res = AdminService.loginDemo(email, password);
    if (res.success && res.user) {
      setAdminUser(res.user);
      return { success: true };
    }
    return { success: false, error: res.error };
  }, []);

  const logout = useCallback(() => {
    AdminService.logout();
    setAdminUser(null);
  }, []);

  const stats = useMemo(
    () => AdminService.computeStats(products, orders, customers),
    [products, orders, customers]
  );

  // Product CRUD
  const addProduct = useCallback(
    (product: Product) => {
      setProductsState([product, ...products]);
      recordActivity({
        action: 'Product Added',
        detail: `${product.name} (${product.sku}) created`,
        type: 'product',
      });
      showToast(`${product.name} created successfully.`, 'success');
    },
    [products, setProductsState, recordActivity, showToast]
  );

  const updateProduct = useCallback(
    (id: string, updates: Partial<Product>) => {
      const next = products.map((p) => (p.id === id ? { ...p, ...updates } : p));
      setProductsState(next);
      const target = next.find((p) => p.id === id);
      recordActivity({
        action: 'Product Updated',
        detail: `${target?.name || id} updated`,
        type: 'product',
      });
      showToast('Product changes saved.', 'success');
    },
    [products, setProductsState, recordActivity, showToast]
  );

  const deleteProduct = useCallback(
    (id: string) => {
      const target = products.find((p) => p.id === id);
      setProductsState(products.filter((p) => p.id !== id));
      recordActivity({
        action: 'Product Removed',
        detail: `${target?.name || id} deleted from catalog`,
        type: 'product',
      });
      showToast('Product deleted.', 'info');
    },
    [products, setProductsState, recordActivity, showToast]
  );

  // Category CRUD
  const addCategory = useCallback(
    (category: Category) => {
      const next = [...categories, category].sort((a, b) => a.displayOrder - b.displayOrder);
      setCategoriesState(next);
      recordActivity({
        action: 'Category Created',
        detail: `${category.name} added`,
        type: 'content',
      });
      showToast(`Category "${category.name}" created.`, 'success');
    },
    [categories, setCategoriesState, recordActivity, showToast]
  );

  const updateCategory = useCallback(
    (id: string, updates: Partial<Category>) => {
      const next = categories
        .map((c) => (c.id === id ? { ...c, ...updates } : c))
        .sort((a, b) => a.displayOrder - b.displayOrder);
      setCategoriesState(next);
      showToast('Category updated.', 'success');
    },
    [categories, setCategoriesState, showToast]
  );

  const deleteCategory = useCallback(
    (id: string) => {
      setCategoriesState(categories.filter((c) => c.id !== id));
      showToast('Category removed.', 'info');
    },
    [categories, setCategoriesState, showToast]
  );

  // Order management
  const updateOrderStatus = useCallback(
    (
      orderId: string,
      status: OrderStatus,
      note?: string,
      tracking?: { trackingNumber?: string; shippingPartner?: string }
    ) => {
      const updatedOrders: Order[] = OrderService.updateStatus(
        orderId,
        status,
        note,
        tracking
      );
      setOrdersState(updatedOrders);
      recordActivity({
        action: 'Order Status Updated',
        detail: `${orderId} moved to ${status.replace(/_/g, ' ')}`,
        type: 'order',
      });
      showToast(`Order ${orderId} updated to ${status.replace(/_/g, ' ')}.`, 'success');
    },
    [setOrdersState, recordActivity, showToast]
  );

  // Coupon CRUD
  const addCoupon = useCallback(
    (coupon: Coupon) => {
      setCouponsState([coupon, ...coupons]);
      recordActivity({
        action: 'Coupon Created',
        detail: `Promo code ${coupon.code} added`,
        type: 'coupon',
      });
      showToast(`Coupon ${coupon.code} created.`, 'success');
    },
    [coupons, setCouponsState, recordActivity, showToast]
  );

  const updateCoupon = useCallback(
    (id: string, updates: Partial<Coupon>) => {
      setCouponsState(coupons.map((c) => (c.id === id ? { ...c, ...updates } : c)));
      showToast('Coupon updated.', 'success');
    },
    [coupons, setCouponsState, showToast]
  );

  const deleteCoupon = useCallback(
    (id: string) => {
      setCouponsState(coupons.filter((c) => c.id !== id));
      showToast('Coupon deleted.', 'info');
    },
    [coupons, setCouponsState, showToast]
  );

  // CMS Content
  const updateSiteContent = useCallback(
    (next: SiteContent) => {
      setSiteContentState(next);
      recordActivity({
        action: 'Storefront Content Updated',
        detail: 'CMS edits published to live demo storefront',
        type: 'content',
      });
      showToast('Storefront content updated live.', 'success');
    },
    [setSiteContentState, recordActivity, showToast]
  );

  const resetSiteContent = useCallback(() => {
    import('../data/siteContent').then(({ INITIAL_SITE_CONTENT }) => {
      setSiteContentState(INITIAL_SITE_CONTENT);
      showToast('Storefront content restored to defaults.', 'info');
    });
  }, [setSiteContentState, showToast]);

  return (
    <AdminContext.Provider
      value={{
        adminUser,
        isAuthenticated: Boolean(adminUser),
        login,
        logout,
        stats,
        activity,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        updateCategory,
        deleteCategory,
        updateOrderStatus,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        updateSiteContent,
        resetSiteContent,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
}

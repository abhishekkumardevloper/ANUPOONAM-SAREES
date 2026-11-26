import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type {
  Product,
  Category,
  Order,
  Customer,
  Coupon,
  SiteContent,
  ToastMessage,
} from '../types';
import { ProductService } from '../services/productService';
import { CategoryService } from '../services/categoryService';
import { OrderService } from '../services/orderService';
import { CustomerService } from '../services/customerService';
import { CartService } from '../services/cartService';
import { ContentService } from '../services/contentService';
import { readStorage, writeStorage } from '../services/storage';

const RECENTLY_VIEWED_KEY = 'anupoonam_recently_viewed_v1';

interface AppContextValue {
  // Storefront reactive catalog & CMS
  products: Product[];
  categories: Category[];
  siteContent: SiteContent;
  orders: Order[];
  customers: Customer[];
  coupons: Coupon[];

  // Updaters synced with services
  setProductsState: (next: Product[]) => void;
  setCategoriesState: (next: Category[]) => void;
  setSiteContentState: (next: SiteContent) => void;
  setOrdersState: (next: Order[]) => void;
  setCustomersState: (next: Customer[]) => void;
  setCouponsState: (next: Coupon[]) => void;
  refreshAllData: () => void;

  // UI Overlays & Notifications
  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastMessage['type'], duration?: number) => void;
  dismissToast: (id: string) => void;

  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;

  recentlyViewedIds: string[];
  addRecentlyViewed: (productId: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() => ProductService.getAll(true));
  const [categories, setCategories] = useState<Category[]>(() => CategoryService.getAll(true));
  const [siteContent, setSiteContent] = useState<SiteContent>(() => ContentService.load());
  const [orders, setOrders] = useState<Order[]>(() => OrderService.getAll());
  const [customers, setCustomers] = useState<Customer[]>(() => CustomerService.getAll());
  const [coupons, setCoupons] = useState<Coupon[]>(() => CartService.getCoupons(true));

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    readStorage<string[]>(RECENTLY_VIEWED_KEY, [])
  );

  const setProductsState = useCallback((next: Product[]) => {
    ProductService.saveAll(next);
    setProducts(next);
  }, []);

  const setCategoriesState = useCallback((next: Category[]) => {
    CategoryService.saveAll(next);
    setCategories(next);
  }, []);

  const setSiteContentState = useCallback((next: SiteContent) => {
    ContentService.save(next);
    setSiteContent(next);
  }, []);

  const setOrdersState = useCallback((next: Order[]) => {
    OrderService.saveAll(next);
    setOrders(next);
  }, []);

  const setCustomersState = useCallback((next: Customer[]) => {
    CustomerService.saveAll(next);
    setCustomers(next);
  }, []);

  const setCouponsState = useCallback((next: Coupon[]) => {
    CartService.saveCoupons(next);
    setCoupons(next);
  }, []);

  const refreshAllData = useCallback(() => {
    setProducts(ProductService.getAll(true));
    setCategories(CategoryService.getAll(true));
    setSiteContent(ContentService.load());
    setOrders(OrderService.getAll());
    setCustomers(CustomerService.getAll());
    setCoupons(CartService.getCoupons(true));
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'success', duration = 3200) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type, duration }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    },
    []
  );

  const openQuickView = useCallback((product: Product) => {
    setQuickViewProduct(product);
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewProduct(null);
  }, []);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const addRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      const next = [productId, ...filtered].slice(0, 8);
      writeStorage(RECENTLY_VIEWED_KEY, next);
      return next;
    });
  }, []);

  // Keyboard shortcut: Escape closes modals/search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuickViewProduct(null);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <AppContext.Provider
      value={{
        products,
        categories,
        siteContent,
        orders,
        customers,
        coupons,
        setProductsState,
        setCategoriesState,
        setSiteContentState,
        setOrdersState,
        setCustomersState,
        setCouponsState,
        refreshAllData,
        toasts,
        showToast,
        dismissToast,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        searchOpen,
        openSearch,
        closeSearch,
        recentlyViewedIds,
        addRecentlyViewed,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

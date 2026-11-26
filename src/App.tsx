import { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';

import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AppProvider } from './context/AppContext';
import { AdminProvider } from './context/AdminContext';

import StoreLayout from './layouts/StoreLayout';

const HomePage = lazy(() => import('./pages/HomePage'));
const ShopPage = lazy(() => import('./pages/ShopPage'));
const CollectionPage = lazy(() => import('./pages/CollectionPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const SearchResultsPage = lazy(() => import('./pages/SearchResultsPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const WishlistPage = lazy(() => import('./pages/WishlistPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const OrderConfirmationPage = lazy(() => import('./pages/OrderConfirmationPage'));
const OrderHistoryPage = lazy(() => import('./pages/OrderHistoryPage'));
const OrderDetailPage = lazy(() => import('./pages/OrderDetailPage'));
const AccountPage = lazy(() => import('./pages/AccountPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const InfoPage = lazy(() => import('./pages/InfoPage'));
const AdminApp = lazy(() => import('./pages/admin/AdminApp'));

import CartDrawer from './components/cart/CartDrawer';
import Toast from './components/ui/Toast';
import LoadingScreen from './components/ui/LoadingScreen';
import PageLoader from './components/ui/PageLoader';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

const VISITED_KEY = 'anupoonam_visited_v1';

function useFirstVisit() {
  const [showLoader, setShowLoader] = useState<boolean>(() => {
    try {
      // Skip intro animation when opening /admin directly
      if (window.location.pathname.startsWith('/admin')) return false;
      return !sessionStorage.getItem(VISITED_KEY);
    } catch {
      return false;
    }
  });

  const handleDone = () => {
    try {
      sessionStorage.setItem(VISITED_KEY, '1');
    } catch {
      // ignore
    }
    setShowLoader(false);
  };

  return { showLoader, handleDone };
}

export default function App() {
  const { showLoader, handleDone } = useFirstVisit();

  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <AdminProvider>
          <CartProvider>
            <WishlistProvider>
              {showLoader && <LoadingScreen onDone={handleDone} />}
              <ScrollToTop />

              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* Admin Dashboard */}
                  <Route path="/admin/*" element={<AdminApp />} />

                  {/* Customer Storefront */}
                  <Route element={<StoreLayout />}>
                    <Route index path="/" element={<HomePage />} />
                    <Route path="/shop" element={<ShopPage />} />
                    <Route path="/shop/:category" element={<CollectionPage />} />
                    <Route path="/collections/:category" element={<CollectionPage />} />
                    <Route path="/product/:id" element={<ProductDetailPage />} />
                    <Route path="/search" element={<SearchResultsPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/wishlist" element={<WishlistPage />} />
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
                    <Route path="/orders" element={<OrderHistoryPage />} />
                    <Route path="/orders/:id" element={<OrderDetailPage />} />
                    <Route path="/account" element={<AccountPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/info/:topic" element={<InfoPage />} />

                    <Route
                      path="*"
                      element={
                        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 bg-warm-ivory">
                          <h1 className="font-heading text-6xl font-light text-royal-red mb-3">404</h1>
                          <p className="text-charcoal/70 text-base mb-7">
                            The page you are looking for could not be found.
                          </p>
                          <Link to="/" className="btn-primary">
                            Return to Homepage
                          </Link>
                        </div>
                      }
                    />
                  </Route>
                </Routes>
              </Suspense>

              <CartDrawer />
              <Toast />
            </WishlistProvider>
          </CartProvider>
        </AdminProvider>
      </AppProvider>
    </MotionConfig>
  );
}

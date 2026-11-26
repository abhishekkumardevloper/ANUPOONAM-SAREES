import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import QuickViewModal from '../components/ui/QuickViewModal';
import SearchOverlay from '../components/ui/SearchOverlay';

export default function StoreLayout() {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-warm-ivory text-charcoal">
      <Navbar />
      <main ref={mainRef} id="main-content" className="flex-1 w-full" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <QuickViewModal />
      <SearchOverlay />
    </div>
  );
}

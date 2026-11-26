import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, User, Heart, ShoppingBag, Menu, X, ShieldCheck, ChevronRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useApp } from '../../context/AppContext';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import AnnouncementBar from '../ui/AnnouncementBar';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Shop All', to: '/shop' },
  { label: 'Silk Sarees', to: '/shop/silk-sarees' },
  { label: 'Banarasi Sarees', to: '/shop/banarasi-sarees' },
  { label: 'Wedding Collection', to: '/shop/wedding-collection' },
  { label: 'Festive Collection', to: '/shop/festive-collection' },
  { label: 'About Us', to: '/about' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const scrollY = useScrollPosition();
  const { cartCount, openCartDrawer } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const { openSearch } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === '/';
  const isTransparent = isHome && scrollY < 48;

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full">
        <AnnouncementBar />

        <nav
          aria-label="Primary Navigation"
          className={`transition-all duration-300 ${
            isTransparent
              ? 'bg-charcoal/70 backdrop-blur-md border-b border-antique-gold/25 text-warm-ivory shadow-sm'
              : 'bg-warm-ivory/95 backdrop-blur-md border-b border-antique-gold/25 text-charcoal shadow-sm'
          }`}
        >
          <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
            {/* Mobile Left: Hamburger */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setMobileOpen(true)}
                className={`p-2 -ml-2 transition-colors ${
                  isTransparent ? 'text-warm-ivory hover:text-antique-gold' : 'text-charcoal hover:text-royal-red'
                }`}
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
              <button
                onClick={openSearch}
                className={`p-2 transition-colors sm:hidden ${
                  isTransparent ? 'text-warm-ivory hover:text-antique-gold' : 'text-charcoal hover:text-royal-red'
                }`}
                aria-label="Search sarees"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            {/* Brand Logo (Centered on mobile, Left on desktop) */}
            <Link
              to="/"
              className="flex flex-col items-center lg:items-start shrink-0 group"
            >
              <span
                className={`font-heading text-base sm:text-xl lg:text-[22px] font-semibold tracking-[0.22em] uppercase transition-colors ${
                  isTransparent ? 'text-warm-ivory' : 'text-charcoal group-hover:text-royal-red'
                }`}
              >
                ANUPOONAM
              </span>
              <span
                className={`text-[9px] tracking-[0.38em] uppercase font-body -mt-0.5 ${
                  isTransparent ? 'text-antique-gold' : 'text-antique-gold'
                }`}
              >
                SAREES
              </span>
            </Link>

            {/* Desktop Center Navigation */}
            <div className="hidden lg:flex items-center justify-center gap-5 xl:gap-7">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative py-1 text-[11px] xl:text-xs font-body font-medium tracking-[0.14em] uppercase transition-colors group whitespace-nowrap ${
                      isTransparent
                        ? isActive
                          ? 'text-antique-gold'
                          : 'text-warm-ivory/90 hover:text-antique-gold'
                        : isActive
                        ? 'text-royal-red'
                        : 'text-charcoal/85 hover:text-royal-red'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      <span
                        className={`absolute left-0 -bottom-0.5 h-px bg-antique-gold transition-all duration-300 ${
                          isActive ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Right Utility Icons */}
            <div className="flex items-center gap-1 sm:gap-3">
              <button
                onClick={openSearch}
                className={`hidden sm:inline-flex p-2 transition-colors ${
                  isTransparent ? 'text-warm-ivory hover:text-antique-gold' : 'text-charcoal hover:text-royal-red'
                }`}
                aria-label="Search"
                title="Search sarees"
              >
                <Search className="w-5 h-5" />
              </button>

              <Link
                to="/account"
                className={`hidden sm:inline-flex p-2 transition-colors ${
                  isTransparent ? 'text-warm-ivory hover:text-antique-gold' : 'text-charcoal hover:text-royal-red'
                }`}
                aria-label="Account"
                title="My Account"
              >
                <User className="w-5 h-5" />
              </Link>

              <Link
                to="/wishlist"
                className={`relative p-2 transition-colors ${
                  isTransparent ? 'text-warm-ivory hover:text-antique-gold' : 'text-charcoal hover:text-royal-red'
                }`}
                aria-label={`Wishlist (${wishlistCount} items)`}
                title="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-antique-gold text-charcoal text-[10px] font-semibold flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <button
                onClick={openCartDrawer}
                className={`relative p-2 transition-colors ${
                  isTransparent ? 'text-warm-ivory hover:text-antique-gold' : 'text-charcoal hover:text-royal-red'
                }`}
                aria-label={`Shopping bag (${cartCount} items)`}
                title="Shopping Bag"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.7 }}
                    animate={{ scale: 1 }}
                    className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-royal-red text-warm-ivory text-[10px] font-semibold flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Slide-Out Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 left-0 bottom-0 w-[84%] max-w-sm bg-warm-ivory text-charcoal shadow-2xl flex flex-col z-10"
              aria-label="Mobile Navigation"
            >
              {/* Drawer Header */}
              <div className="px-6 py-5 border-b border-antique-gold/25 flex items-center justify-between">
                <div>
                  <p className="font-heading text-lg font-semibold tracking-[0.22em] text-charcoal">
                    ANUPOONAM
                  </p>
                  <p className="text-[10px] tracking-[0.35em] text-antique-gold uppercase">
                    SAREES · Heritage House
                  </p>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-charcoal/70 hover:text-royal-red"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Nav Links */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-3.5 border-b border-soft-cream font-body text-sm tracking-widest uppercase transition-colors ${
                        isActive ? 'text-royal-red font-semibold' : 'text-charcoal/85'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-antique-gold" />
                  </NavLink>
                ))}

                <div className="pt-6 space-y-2">
                  <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-charcoal/50 mb-3">
                    Atelier Services
                  </p>
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      openSearch();
                    }}
                    className="w-full flex items-center gap-3 py-2.5 text-sm text-charcoal/85 hover:text-royal-red"
                  >
                    <Search className="w-4 h-4 text-antique-gold" />
                    <span>Search Sarees</span>
                  </button>
                  <Link
                    to="/account"
                    className="flex items-center gap-3 py-2.5 text-sm text-charcoal/85 hover:text-royal-red"
                  >
                    <User className="w-4 h-4 text-antique-gold" />
                    <span>My Account</span>
                  </Link>
                  <Link
                    to="/wishlist"
                    className="flex items-center justify-between py-2.5 text-sm text-charcoal/85 hover:text-royal-red"
                  >
                    <span className="flex items-center gap-3">
                      <Heart className="w-4 h-4 text-antique-gold" />
                      <span>Wishlist</span>
                    </span>
                    <span className="text-xs text-charcoal/60">{wishlistCount}</span>
                  </Link>
                  <Link
                    to="/orders"
                    className="flex items-center gap-3 py-2.5 text-sm text-charcoal/85 hover:text-royal-red"
                  >
                    <ShoppingBag className="w-4 h-4 text-antique-gold" />
                    <span>Track Orders</span>
                  </Link>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="p-6 border-t border-antique-gold/25 bg-soft-cream/50">
                <Link
                  to="/admin"
                  className="flex items-center justify-center gap-2 w-full py-3 border border-charcoal/20 text-xs font-medium tracking-widest uppercase text-charcoal hover:bg-charcoal hover:text-warm-ivory transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-antique-gold" />
                  <span>Admin Dashboard (Demo)</span>
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

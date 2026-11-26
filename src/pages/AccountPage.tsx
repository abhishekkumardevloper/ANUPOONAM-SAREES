import { Link } from 'react-router-dom';
import { User, Package, Heart, ShieldCheck, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useWishlist } from '../context/WishlistContext';
import Breadcrumb from '../components/ui/Breadcrumb';

export default function AccountPage() {
  const { orders } = useApp();
  const { totalItems: wishlistCount } = useWishlist();

  return (
    <div className="bg-warm-ivory min-h-screen py-10 sm:py-14">
      <div className="container-luxury max-w-4xl">
        <Breadcrumb items={[{ label: 'My Account' }]} className="mb-6" />

        <div className="bg-white border border-antique-gold/25 p-6 sm:p-8 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-soft-cream">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-rich-maroon text-warm-ivory flex items-center justify-center">
                <User className="w-7 h-7 text-antique-gold" />
              </div>
              <div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-antique-gold font-semibold">
                  Demo Guest Profile
                </span>
                <h1 className="font-heading text-3xl text-charcoal">
                  Welcome, Esteemed Patron
                </h1>
                <p className="text-xs text-charcoal/60 mt-0.5">
                  Authentication will be powered by Supabase Auth in Phase 2.
                </p>
              </div>
            </div>

            <Link to="/admin" className="btn-secondary py-2.5 px-5 text-xs">
              <ShieldCheck className="w-4 h-4 text-antique-gold" />
              <span>Admin Demo</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
            <Link
              to="/orders"
              className="p-5 border border-soft-cream hover:border-antique-gold transition-colors bg-warm-ivory/40 flex items-center justify-between"
            >
              <div>
                <Package className="w-5 h-5 text-royal-red mb-2" />
                <p className="font-heading text-xl text-charcoal">My Orders</p>
                <p className="text-xs text-charcoal/60">{orders.length} demo orders recorded</p>
              </div>
              <ArrowRight className="w-4 h-4 text-antique-gold" />
            </Link>

            <Link
              to="/wishlist"
              className="p-5 border border-soft-cream hover:border-antique-gold transition-colors bg-warm-ivory/40 flex items-center justify-between"
            >
              <div>
                <Heart className="w-5 h-5 text-royal-red mb-2" />
                <p className="font-heading text-xl text-charcoal">Wishlist</p>
                <p className="text-xs text-charcoal/60">{wishlistCount} saved sarees</p>
              </div>
              <ArrowRight className="w-4 h-4 text-antique-gold" />
            </Link>

            <Link
              to="/shop"
              className="p-5 border border-soft-cream hover:border-antique-gold transition-colors bg-warm-ivory/40 flex items-center justify-between"
            >
              <div>
                <User className="w-5 h-5 text-royal-red mb-2" />
                <p className="font-heading text-xl text-charcoal">Browse Catalog</p>
                <p className="text-xs text-charcoal/60">Explore heritage weaves</p>
              </div>
              <ArrowRight className="w-4 h-4 text-antique-gold" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

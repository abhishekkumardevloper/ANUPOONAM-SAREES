import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';
import Breadcrumb from '../components/ui/Breadcrumb';
import LuxuryImage from '../components/ui/LuxuryImage';

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addProductToCart } = useCart();
  const { products } = useApp();

  const handleMoveToBag = (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    if (prod) {
      addProductToCart(prod, prod.colors[0], 1, true);
    }
  };

  return (
    <div className="bg-warm-ivory min-h-screen py-10 sm:py-14">
      <div className="container-luxury">
        <Breadcrumb items={[{ label: 'Wishlist' }]} className="mb-6" />

        <div className="mb-10 border-b border-antique-gold/25 pb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-label mb-2">Saved Treasures</p>
            <h1 className="font-heading text-3xl sm:text-4xl font-light uppercase text-charcoal">
              My Wishlist ({items.length})
            </h1>
          </div>
          <Link to="/shop" className="btn-secondary py-2.5 px-6">
            Continue Discovering
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="bg-white border border-soft-cream p-14 text-center max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-soft-cream flex items-center justify-center mx-auto mb-5">
              <Heart className="w-7 h-7 text-royal-red" />
            </div>
            <h2 className="font-heading text-3xl text-charcoal mb-2">
              Your Wishlist Is Empty
            </h2>
            <p className="text-sm text-charcoal/65 mb-7">
              Tap the heart icon on any saree you adore to curate your personal trousseau shortlist.
            </p>
            <Link to="/shop" className="btn-primary">
              Explore Sarees
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {items.map((item) => (
              <div key={item.id} className="bg-white border border-soft-cream flex flex-col">
                <Link to={`/product/${item.productId}`} className="block aspect-[3/4] overflow-hidden bg-soft-cream">
                  <LuxuryImage
                    src={item.image}
                    alt={item.name}
                    aspectClass="w-full h-full"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] tracking-widest uppercase text-antique-gold mb-1">
                      {item.category}
                    </p>
                    <Link
                      to={`/product/${item.productId}`}
                      className="font-heading text-lg text-charcoal hover:text-royal-red line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="font-semibold text-charcoal">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                      {item.mrp > item.price && (
                        <span className="text-xs text-charcoal/45 line-through">
                          ₹{item.mrp.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => handleMoveToBag(item.productId)}
                      className="btn-primary flex-1 py-2.5 px-3 text-[11px]"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Bag</span>
                    </button>
                    <button
                      onClick={() => removeFromWishlist(item.productId)}
                      className="px-3 border border-charcoal/20 text-charcoal/60 hover:text-royal-red hover:border-royal-red transition-colors"
                      aria-label={`Remove ${item.name} from wishlist`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

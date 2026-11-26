import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Check } from 'lucide-react';
import type { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useApp } from '../../context/AppContext';
import LuxuryImage from './LuxuryImage';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addProductToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { openQuickView } = useApp();

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const selectedColor = product.colors[selectedColorIdx] ?? { name: 'Classic', hex: '#991B24' };

  const handleAddToBag = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stock <= 0) return;
    addProductToCart(product, selectedColor, 1, true);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      className="group bg-white border border-soft-cream/90 hover:border-antique-gold/50 transition-all duration-300 hover:shadow-product flex flex-col"
    >
      {/* Product Visual */}
      <div className="relative aspect-[3/4] overflow-hidden bg-soft-cream">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <LuxuryImage
            src={product.images[0]}
            alt={product.name}
            fallbackLabel={product.category}
            fallbackColor={selectedColor.hex}
            aspectClass="w-full h-full"
            className="w-full h-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
          />
        </Link>

        {/* Badges Top-Left */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {product.isNewArrival && (
            <span className="px-2.5 py-0.5 bg-royal-red text-warm-ivory text-[10px] font-medium tracking-widest uppercase">
              New Arrival
            </span>
          )}
          {product.isBestSeller && (
            <span className="px-2.5 py-0.5 bg-antique-gold text-charcoal text-[10px] font-semibold tracking-widest uppercase">
              Best Seller
            </span>
          )}
          {product.stock <= 0 && (
            <span className="px-2.5 py-0.5 bg-charcoal text-warm-ivory text-[10px] font-medium tracking-widest uppercase">
              Out of Stock
            </span>
          )}
        </div>

        {/* Top-Right Wishlist & Quick View */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-2 z-10">
          <button
            onClick={handleWishlist}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className="w-9 h-9 rounded-full bg-warm-ivory/95 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                wishlisted ? 'text-royal-red fill-royal-red' : 'text-charcoal'
              }`}
            />
          </button>

          <button
            onClick={handleQuickView}
            aria-label={`Quick view ${product.name}`}
            className="w-9 h-9 rounded-full bg-warm-ivory/95 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-105 transition-all opacity-95 lg:opacity-0 lg:group-hover:opacity-100"
          >
            <Eye className="w-4 h-4 text-charcoal" />
          </button>
        </div>

        {/* Bottom Hover Add to Bag (Desktop) */}
        <div className="hidden lg:block absolute inset-x-3 bottom-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
          <button
            onClick={handleAddToBag}
            disabled={product.stock <= 0}
            className={`w-full py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase flex items-center justify-center gap-2 transition-colors shadow-lg ${
              product.stock <= 0
                ? 'bg-charcoal/70 text-warm-ivory/60 cursor-not-allowed'
                : justAdded
                ? 'bg-charcoal text-antique-gold'
                : 'bg-royal-red text-warm-ivory hover:bg-rich-maroon'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{product.stock <= 0 ? 'Sold Out' : 'Add to Bag'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between">
        <div>
          <p className="text-[10px] tracking-[0.18em] uppercase text-charcoal/55 mb-1 truncate">
            {product.category} · {product.fabric}
          </p>
          <Link to={`/product/${product.id}`}>
            <h3 className="font-heading text-base sm:text-lg font-medium text-charcoal leading-snug line-clamp-2 group-hover:text-royal-red transition-colors">
              {product.name}
            </h3>
          </Link>

          {/* Color Swatches */}
          {product.colors.length > 0 && (
            <div className="flex items-center gap-1.5 mt-2.5">
              {product.colors.slice(0, 4).map((color, idx) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColorIdx(idx)}
                  title={color.name}
                  aria-label={`Select color ${color.name}`}
                  className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                    selectedColorIdx === idx
                      ? 'border-charcoal scale-110 ring-1 ring-antique-gold ring-offset-1'
                      : 'border-charcoal/25'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-[10px] text-charcoal/50">+{product.colors.length - 4}</span>
              )}
            </div>
          )}
        </div>

        {/* Price + Mobile Quick Action */}
        <div className="mt-3 pt-2.5 border-t border-soft-cream">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-body text-sm sm:text-base font-semibold text-charcoal">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.mrp > product.price && (
              <>
                <span className="text-xs text-charcoal/45 line-through">
                  ₹{product.mrp.toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] font-semibold text-royal-red tracking-wide uppercase">
                  {product.discount}% OFF
                </span>
              </>
            )}
          </div>

          <div className="mt-2.5 flex items-center gap-2 lg:hidden">
            <button
              onClick={handleAddToBag}
              disabled={product.stock <= 0}
              className={`flex-1 py-2 text-[10px] font-medium tracking-[0.14em] uppercase flex items-center justify-center gap-1.5 transition-colors ${
                product.stock <= 0
                  ? 'bg-charcoal/40 text-warm-ivory'
                  : justAdded
                  ? 'bg-charcoal text-antique-gold'
                  : 'bg-royal-red text-warm-ivory active:bg-rich-maroon'
              }`}
            >
              {justAdded ? <Check className="w-3 h-3" /> : <ShoppingBag className="w-3 h-3" />}
              <span>{product.stock <= 0 ? 'Sold Out' : justAdded ? 'Added' : 'Add to Bag'}</span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

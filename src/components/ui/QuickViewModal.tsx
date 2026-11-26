import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, ShoppingBag, ArrowRight, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import LuxuryImage from './LuxuryImage';

export default function QuickViewModal() {
  const { quickViewProduct, closeQuickView } = useApp();
  const { addProductToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => {
    setSelectedColorIdx(0);
    setActiveImgIdx(0);
  }, [quickViewProduct?.id]);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const selectedColor = product.colors[selectedColorIdx] ?? { name: 'Classic', hex: '#991B24' };
  const wishlisted = isWishlisted(product.id);

  const handleAdd = () => {
    addProductToCart(product, selectedColor, 1, true);
    closeQuickView();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeQuickView}
          className="fixed inset-0 bg-charcoal/70 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 w-full max-w-4xl bg-warm-ivory border border-antique-gold/30 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${product.name}`}
        >
          <button
            onClick={closeQuickView}
            className="absolute top-3 right-3 z-20 w-9 h-9 bg-warm-ivory/90 text-charcoal hover:text-royal-red flex items-center justify-center shadow-sm"
            aria-label="Close quick view"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Image */}
          <div className="md:w-1/2 bg-soft-cream flex flex-col">
            <div className="relative aspect-[3/4] max-h-[380px] md:max-h-none md:flex-1 overflow-hidden">
              <LuxuryImage
                src={product.images[activeImgIdx] || product.images[0]}
                alt={product.name}
                fallbackLabel={product.name}
                fallbackColor={selectedColor.hex}
                aspectClass="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2 p-3 bg-white border-t border-soft-cream">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImgIdx(i)}
                    className={`w-14 h-16 overflow-hidden border-2 ${
                      activeImgIdx === i ? 'border-royal-red' : 'border-transparent opacity-70'
                    }`}
                  >
                    <LuxuryImage src={img} alt="" className="w-full h-full object-cover" aspectClass="w-full h-full" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Info */}
          <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-antique-gold mb-1.5">
                {product.category} · {product.fabric}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-medium text-charcoal leading-tight">
                {product.name}
              </h2>

              <div className="flex items-center gap-2 mt-2 text-xs text-charcoal/70">
                <span className="inline-flex items-center gap-1 text-antique-gold font-medium">
                  <Star className="w-3.5 h-3.5 fill-antique-gold" />
                  {product.rating}
                </span>
                <span>({product.reviewCount} demo reviews)</span>
                <span className="text-charcoal/30">|</span>
                <span className={product.stock > 0 ? 'text-emerald-700 font-medium' : 'text-royal-red'}>
                  {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                </span>
              </div>

              <div className="flex items-baseline gap-3 mt-4 pb-4 border-b border-soft-cream">
                <span className="text-2xl font-semibold text-charcoal">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.mrp > product.price && (
                  <>
                    <span className="text-sm text-charcoal/45 line-through">
                      ₹{product.mrp.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs font-semibold text-royal-red uppercase">
                      Save {product.discount}%
                    </span>
                  </>
                )}
              </div>

              <p className="text-sm text-charcoal/80 leading-relaxed mt-4">
                {product.shortDescription}
              </p>

              {/* Color Selection */}
              <div className="mt-5">
                <p className="text-xs uppercase tracking-widest text-charcoal/60 mb-2">
                  Colour: <span className="text-charcoal font-medium">{selectedColor.name}</span>
                </p>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`w-7 h-7 rounded-full border transition-all ${
                        selectedColorIdx === idx
                          ? 'border-charcoal ring-2 ring-antique-gold ring-offset-2'
                          : 'border-charcoal/25'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      aria-label={c.name}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-xs bg-soft-cream/60 p-3.5">
                <div>
                  <span className="text-charcoal/55 block">Length</span>
                  <span className="text-charcoal font-medium">{product.sareeLength}</span>
                </div>
                <div>
                  <span className="text-charcoal/55 block">Origin</span>
                  <span className="text-charcoal font-medium">{product.origin}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex gap-3">
                <button
                  onClick={handleAdd}
                  disabled={product.stock <= 0}
                  className="btn-primary flex-1"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{product.stock > 0 ? 'Add to Bag' : 'Out of Stock'}</span>
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className="px-4 border border-charcoal/25 hover:border-royal-red flex items-center justify-center transition-colors"
                  aria-label="Toggle wishlist"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      wishlisted ? 'text-royal-red fill-royal-red' : 'text-charcoal'
                    }`}
                  />
                </button>
              </div>
              <Link
                to={`/product/${product.id}`}
                onClick={closeQuickView}
                className="flex items-center justify-center gap-2 text-xs font-medium tracking-widest uppercase text-charcoal hover:text-royal-red py-2 transition-colors"
              >
                <span>View Full Product Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

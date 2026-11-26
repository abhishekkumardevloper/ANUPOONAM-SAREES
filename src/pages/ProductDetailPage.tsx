import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  Star,
  Plus,
  Minus,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Truck,
  ShieldCheck,
  Sparkles,
  Check,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ui/ProductCard';
import Breadcrumb from '../components/ui/Breadcrumb';
import LuxuryImage from '../components/ui/LuxuryImage';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addRecentlyViewed, recentlyViewedIds } = useApp();
  const { addProductToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const product = useMemo(
    () => products.find((p) => p.id === id || p.slug === id),
    [products, id]
  );

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'shipping'>('description');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedColorIdx(0);
    setQuantity(1);
    if (product) {
      addRecentlyViewed(product.id);
    }
  }, [product?.id, addRecentlyViewed]);

  if (!product) {
    return (
      <div className="container-luxury py-24 text-center">
        <h1 className="font-heading text-4xl text-charcoal mb-3">Saree Not Found</h1>
        <p className="text-sm text-charcoal/65 mb-8">
          The piece you are looking for may have moved or been archived.
        </p>
        <Link to="/shop" className="btn-primary">
          Explore Collection
        </Link>
      </div>
    );
  }

  const selectedColor = product.colors[selectedColorIdx] ?? { name: 'Classic', hex: '#991B24' };
  const wishlisted = isWishlisted(product.id);
  const images = product.images.length > 0 ? product.images : [''];

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.isActive && p.categorySlug === product.categorySlug)
    .slice(0, 4);

  const fallbackRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : products.filter((p) => p.id !== product.id && p.isActive).slice(0, 4);

  const recentlyViewed = recentlyViewedIds
    .filter((rid) => rid !== product.id)
    .map((rid) => products.find((p) => p.id === rid && p.isActive))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const handleAddToCart = () => {
    if (product.stock <= 0) return;
    addProductToCart(product, selectedColor, quantity, true);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuyNow = () => {
    if (product.stock <= 0) return;
    addProductToCart(product, selectedColor, quantity, false);
    navigate('/checkout');
  };

  return (
    <div className="bg-warm-ivory min-h-screen pb-16">
      <div className="container-luxury pt-6 pb-8">
        <Breadcrumb
          items={[
            { label: 'Shop', to: '/shop' },
            { label: product.category, to: `/shop/${product.categorySlug}` },
            { label: product.name },
          ]}
          className="mb-8"
        />

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className="relative aspect-[3/4] bg-soft-cream overflow-hidden border border-antique-gold/20 cursor-zoom-in group"
              onMouseEnter={() => setZoomActive(true)}
              onMouseLeave={() => setZoomActive(false)}
              onMouseMove={handleMouseMove}
              onClick={() => setFullscreenOpen(true)}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImageIdx}
                  initial={{ opacity: 0.5 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.5 }}
                  transition={{ duration: 0.28 }}
                  className="w-full h-full"
                  style={{
                    transform: zoomActive ? 'scale(1.65)' : 'scale(1)',
                    transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    transition: zoomActive ? 'none' : 'transform 0.35s ease',
                  }}
                >
                  <LuxuryImage
                    src={images[activeImageIdx]}
                    alt={`${product.name} - view ${activeImageIdx + 1}`}
                    fallbackLabel={product.name}
                    fallbackColor={selectedColor.hex}
                    aspectClass="w-full h-full"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Badges */}
              <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
                {product.isNewArrival && <span className="badge-new">New Arrival</span>}
                {product.isBestSeller && <span className="badge-bestseller">Best Seller</span>}
              </div>

              {/* Fullscreen trigger */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFullscreenOpen(true);
                }}
                aria-label="Open fullscreen image viewer"
                className="absolute bottom-3 right-3 z-10 w-10 h-10 bg-warm-ivory/90 text-charcoal hover:text-royal-red flex items-center justify-center shadow-sm"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImageIdx(i)}
                    className={`aspect-[3/4] overflow-hidden border-2 transition-all ${
                      activeImageIdx === i
                        ? 'border-royal-red shadow-sm'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <LuxuryImage
                      src={img}
                      alt={`${product.name} thumbnail ${i + 1}`}
                      aspectClass="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details & Purchase */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-medium tracking-[0.22em] uppercase text-antique-gold">
                  {product.category} · SKU: {product.sku}
                </span>
                <span
                  className={`text-xs font-medium px-2.5 py-0.5 ${
                    product.stock > 0
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-red-50 text-royal-red border border-red-200'
                  }`}
                >
                  {product.stock > 0 ? `In Stock (${product.stock} pieces)` : 'Currently Sold Out'}
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-normal text-charcoal leading-tight">
                {product.name}
              </h1>

              {/* Demo Rating */}
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.round(product.rating)
                          ? 'text-antique-gold fill-antique-gold'
                          : 'text-charcoal/20'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs sm:text-sm text-charcoal/70">
                  {product.rating} / 5 ({product.reviewCount} demo reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="py-4 border-y border-antique-gold/25 flex flex-wrap items-baseline gap-3">
              <span className="font-body text-3xl font-semibold text-charcoal">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.mrp > product.price && (
                <>
                  <span className="text-base text-charcoal/45 line-through">
                    ₹{product.mrp.toLocaleString('en-IN')}
                  </span>
                  <span className="px-2.5 py-0.5 bg-royal-red/10 text-royal-red text-xs font-semibold uppercase tracking-wider">
                    Save {product.discount}% (Sample Pricing)
                  </span>
                </>
              )}
            </div>

            <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
              {product.description}
            </p>

            {/* Available Colours */}
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-charcoal/70 mb-2.5">
                Available Colour: <span className="text-charcoal">{selectedColor.name}</span>
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {product.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 border text-xs transition-all ${
                      selectedColorIdx === idx
                        ? 'border-royal-red bg-white shadow-sm font-medium'
                        : 'border-charcoal/15 bg-white/60 hover:border-antique-gold'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-charcoal/20"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Key Attributes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-soft-cream/65 p-4 border border-antique-gold/20 text-xs sm:text-sm">
              <div>
                <span className="text-[10px] tracking-widest uppercase text-charcoal/55 block">
                  Fabric Details
                </span>
                <span className="font-medium text-charcoal">{product.fabric}</span>
              </div>
              <div>
                <span className="text-[10px] tracking-widest uppercase text-charcoal/55 block">
                  Saree Length
                </span>
                <span className="font-medium text-charcoal">{product.sareeLength}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-[10px] tracking-widest uppercase text-charcoal/55 block">
                  Blouse Details
                </span>
                <span className="font-medium text-charcoal">{product.blouseDetails}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-[10px] tracking-widest uppercase text-charcoal/55 block">
                  Care Instructions
                </span>
                <span className="text-charcoal/85">{product.careInstructions.join(' · ')}</span>
              </div>
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center border border-charcoal/25 bg-white h-12">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-4 h-full hover:bg-soft-cream transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-5 text-sm font-semibold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(product.stock || 10, q + 1))}
                    className="px-4 h-full hover:bg-soft-cream transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={product.stock <= 0}
                  className="btn-primary flex-1 h-12 min-w-[180px]"
                >
                  {addedFeedback ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                  <span>{product.stock <= 0 ? 'Sold Out' : addedFeedback ? 'Added to Bag' : 'Add to Cart'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Add to Wishlist"
                  className="h-12 px-4 border border-charcoal/25 bg-white hover:border-royal-red flex items-center justify-center transition-colors"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      wishlisted ? 'text-royal-red fill-royal-red' : 'text-charcoal'
                    }`}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="btn-gold w-full h-12"
              >
                Buy Now (Simulated Demo Checkout)
              </button>
            </div>

            {/* Luxury Assurances */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-soft-cream text-center text-[11px] text-charcoal/75">
              <div className="flex flex-col items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-antique-gold" />
                <span>Heritage Handcraft</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Truck className="w-4 h-4 text-antique-gold" />
                <span>Insured Dispatch (Mock)</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-antique-gold" />
                <span>Quality Checked</span>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Details Tabs */}
        <section className="mt-16 pt-10 border-t border-antique-gold/25">
          <div className="flex flex-wrap gap-6 border-b border-soft-cream mb-6">
            {[
              { id: 'description', label: 'Product Description' },
              { id: 'specs', label: 'Specifications' },
              { id: 'shipping', label: 'Shipping & Returns' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`pb-3 text-xs sm:text-sm font-medium tracking-[0.18em] uppercase border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-royal-red text-royal-red'
                    : 'border-transparent text-charcoal/60 hover:text-charcoal'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-white border border-soft-cream p-6 sm:p-8 text-sm text-charcoal/80 leading-relaxed">
            {activeTab === 'description' && (
              <div className="space-y-4 max-w-3xl">
                <p>{product.description}</p>
                <p className="text-charcoal/65">
                  Ideal for: {product.occasion.join(', ')}. Craft origin: {product.origin}.
                </p>
              </div>
            )}

            {activeTab === 'specs' && (
              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <div>
                  <dt className="text-xs uppercase tracking-widest text-charcoal/50">SKU</dt>
                  <dd className="font-medium text-charcoal mt-1">{product.sku}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-charcoal/50">Fabric</dt>
                  <dd className="font-medium text-charcoal mt-1">{product.fabric}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-charcoal/50">Saree Length</dt>
                  <dd className="font-medium text-charcoal mt-1">{product.sareeLength}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-charcoal/50">Blouse</dt>
                  <dd className="font-medium text-charcoal mt-1">{product.blouseDetails}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-charcoal/50">Approx. Weight</dt>
                  <dd className="font-medium text-charcoal mt-1">{product.weight}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-charcoal/50">Craft Origin</dt>
                  <dd className="font-medium text-charcoal mt-1">{product.origin}</dd>
                </div>
              </dl>
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-3 max-w-3xl">
                <p className="font-medium text-charcoal">
                  Demo Storefront Notice: Sample shipping &amp; return information
                </p>
                <p>
                  Sample dispatch estimate: 4–7 business days across major Indian cities. Complimentary sample shipping applies on showcase orders above ₹4,999.
                </p>
                <p>
                  Exchanges &amp; returns in production will be handled via our concierge portal within 7 days of delivery for unworn sarees with original tags intact.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Related Products */}
        {fallbackRelated.length > 0 && (
          <section className="mt-16">
            <h2 className="font-heading text-2xl sm:text-3xl uppercase tracking-wider text-charcoal mb-6">
              You May Also Adore
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {fallbackRelated.map((rel, i) => (
                <ProductCard key={rel.id} product={rel} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <section className="mt-16">
            <h2 className="font-heading text-2xl sm:text-3xl uppercase tracking-wider text-charcoal mb-6">
              Recently Viewed
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {recentlyViewed.map((rv, i) => (
                <ProductCard key={rv.id} product={rv} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Fullscreen Image Viewer Modal */}
      <AnimatePresence>
        {fullscreenOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-4"
            onClick={() => setFullscreenOpen(false)}
          >
            <button
              onClick={() => setFullscreenOpen(false)}
              className="absolute top-5 right-5 p-2.5 text-warm-ivory hover:text-antique-gold"
              aria-label="Close fullscreen image"
            >
              <X className="w-7 h-7" />
            </button>

            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length);
                  }}
                  className="absolute left-4 sm:left-8 p-3 bg-warm-ivory/10 text-warm-ivory hover:bg-warm-ivory/20"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImageIdx((prev) => (prev + 1) % images.length);
                  }}
                  className="absolute right-4 sm:right-8 p-3 bg-warm-ivory/10 text-warm-ivory hover:bg-warm-ivory/20"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <div className="max-w-3xl max-h-[85vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <img
                src={images[activeImageIdx]}
                alt={product.name}
                className="max-h-[85vh] w-auto object-contain mx-auto"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

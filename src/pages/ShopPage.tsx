import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SlidersHorizontal, X, Search, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ui/ProductCard';
import Breadcrumb from '../components/ui/Breadcrumb';
import GoldDivider from '../components/ui/GoldDivider';

const PAGE_SIZE = 8;

const SAREE_TYPES = ['Banarasi', 'Kanjivaram', 'Paithani', 'Chanderi', 'Bandhani', 'Organza', 'Georgette', 'Linen'];

export default function ShopPage() {
  const { products, categories } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchInput, setSearchInput] = useState(searchParams.get('q') || '');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() => {
    const cat = searchParams.get('category');
    return cat ? [cat] : [];
  });
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>(() => {
    const occ = searchParams.get('occasion');
    return occ ? [occ] : [];
  });
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [availability, setAvailability] = useState<'all' | 'in_stock' | 'out_of_stock'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(25000);
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'newest' | 'bestseller'>(
    (searchParams.get('sort') as 'featured' | 'price_asc' | 'price_desc' | 'newest' | 'bestseller') || 'featured'
  );
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL occasion/query params when navigating from homepage tiles
  useEffect(() => {
    const occ = searchParams.get('occasion');
    const q = searchParams.get('q');
    if (occ) setSelectedOccasions([occ]);
    if (q !== null) setSearchInput(q);
  }, [searchParams]);

  const activeProducts = useMemo(() => products.filter((p) => p.isActive), [products]);

  const allFabrics = useMemo(
    () => [...new Set(activeProducts.map((p) => p.fabric))].sort(),
    [activeProducts]
  );
  const allOccasions = useMemo(
    () => [...new Set(activeProducts.flatMap((p) => p.occasion))].sort(),
    [activeProducts]
  );
  const allColors = useMemo(() => {
    const map = new Map<string, string>();
    activeProducts.forEach((p) =>
      p.colors.forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c.hex);
      })
    );
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [activeProducts]);

  const filteredProducts = useMemo(() => {
    let list = [...activeProducts];

    if (searchInput.trim()) {
      const q = searchInput.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }

    if (selectedCategories.length > 0) {
      list = list.filter(
        (p) =>
          selectedCategories.includes(p.category) ||
          selectedCategories.includes(p.categorySlug)
      );
    }

    if (selectedFabrics.length > 0) {
      list = list.filter((p) => selectedFabrics.includes(p.fabric));
    }

    if (selectedOccasions.length > 0) {
      list = list.filter((p) =>
        p.occasion.some((o) =>
          selectedOccasions.some((sel) => o.toLowerCase().includes(sel.toLowerCase()) || sel.toLowerCase().includes(o.toLowerCase()))
        )
      );
    }

    if (selectedColors.length > 0) {
      list = list.filter((p) =>
        p.colors.some((c) => selectedColors.includes(c.name))
      );
    }

    if (selectedTypes.length > 0) {
      list = list.filter((p) =>
        selectedTypes.some(
          (t) =>
            p.name.toLowerCase().includes(t.toLowerCase()) ||
            p.category.toLowerCase().includes(t.toLowerCase()) ||
            p.fabric.toLowerCase().includes(t.toLowerCase()) ||
            p.tags.some((tag) => tag.toLowerCase().includes(t.toLowerCase()))
        )
      );
    }

    if (availability === 'in_stock') {
      list = list.filter((p) => p.stock > 0);
    } else if (availability === 'out_of_stock') {
      list = list.filter((p) => p.stock <= 0);
    }

    list = list.filter((p) => p.price <= maxPrice);

    switch (sortBy) {
      case 'price_asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case 'bestseller':
        list.sort((a, b) => {
          if (a.isBestSeller !== b.isBestSeller) return a.isBestSeller ? -1 : 1;
          return b.reviewCount - a.reviewCount;
        });
        break;
      case 'featured':
      default:
        list.sort((a, b) => {
          if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
          return b.rating - a.rating;
        });
        break;
    }

    return list;
  }, [
    activeProducts,
    searchInput,
    selectedCategories,
    selectedFabrics,
    selectedOccasions,
    selectedColors,
    selectedTypes,
    availability,
    maxPrice,
    sortBy,
  ]);

  const toggleItem = (arr: string[], setArr: React.Dispatch<React.SetStateAction<string[]>>, val: string) => {
    setVisibleCount(PAGE_SIZE);
    setArr(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const resetAllFilters = () => {
    setSearchInput('');
    setSelectedCategories([]);
    setSelectedFabrics([]);
    setSelectedOccasions([]);
    setSelectedColors([]);
    setSelectedTypes([]);
    setAvailability('all');
    setMaxPrice(25000);
    setSortBy('featured');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({});
  };

  const activeFilterCount =
    selectedCategories.length +
    selectedFabrics.length +
    selectedOccasions.length +
    selectedColors.length +
    selectedTypes.length +
    (availability !== 'all' ? 1 : 0) +
    (maxPrice < 25000 ? 1 : 0) +
    (searchInput.trim() ? 1 : 0);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const renderFilterGroups = () => (
    <div className="space-y-7">
      {/* Search inside Shop */}
      <div>
        <label className="form-label" htmlFor="shop-search-input">
          Search Catalog
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-antique-gold absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="shop-search-input"
            type="text"
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Name, fabric, weave..."
            className="w-full pl-9 pr-3 py-2.5 border border-charcoal/20 bg-white text-sm focus:border-antique-gold"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-charcoal mb-3">
          Category
        </h3>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {categories
            .filter((c) => c.isActive)
            .map((cat) => (
              <label key={cat.id} className="flex items-center gap-2.5 text-sm text-charcoal/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.name) || selectedCategories.includes(cat.slug)}
                  onChange={() => toggleItem(selectedCategories, setSelectedCategories, cat.name)}
                  className="accent-royal-red rounded-none"
                />
                <span>{cat.name}</span>
              </label>
            ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-charcoal">
            Price Range
          </h3>
          <span className="text-xs font-medium text-royal-red">
            Up to ₹{maxPrice.toLocaleString('en-IN')}
          </span>
        </div>
        <input
          type="range"
          min={2500}
          max={25000}
          step={500}
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(Number(e.target.value));
            setVisibleCount(PAGE_SIZE);
          }}
          className="w-full accent-royal-red"
          aria-label="Maximum price filter"
        />
        <div className="flex justify-between text-[11px] text-charcoal/50 mt-1">
          <span>₹2,500</span>
          <span>₹25,000+</span>
        </div>
      </div>

      {/* Saree Type */}
      <div>
        <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-charcoal mb-3">
          Saree Type
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {SAREE_TYPES.map((type) => {
            const active = selectedTypes.includes(type);
            return (
              <button
                key={type}
                type="button"
                onClick={() => toggleItem(selectedTypes, setSelectedTypes, type)}
                className={`px-2.5 py-1 text-xs border transition-colors ${
                  active
                    ? 'bg-royal-red text-warm-ivory border-royal-red'
                    : 'bg-white text-charcoal/80 border-charcoal/15 hover:border-antique-gold'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fabric */}
      <div>
        <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-charcoal mb-3">
          Fabric
        </h3>
        <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
          {allFabrics.map((fab) => (
            <label key={fab} className="flex items-center gap-2.5 text-sm text-charcoal/80 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedFabrics.includes(fab)}
                onChange={() => toggleItem(selectedFabrics, setSelectedFabrics, fab)}
                className="accent-royal-red"
              />
              <span>{fab}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Colour */}
      <div>
        <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-charcoal mb-3">
          Colour
        </h3>
        <div className="flex flex-wrap gap-2">
          {allColors.slice(0, 14).map((color) => {
            const active = selectedColors.includes(color.name);
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => toggleItem(selectedColors, setSelectedColors, color.name)}
                title={color.name}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 border text-xs transition-colors ${
                  active
                    ? 'border-royal-red bg-royal-red/10 text-royal-red font-medium'
                    : 'border-charcoal/15 bg-white text-charcoal/80'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-charcoal/20"
                  style={{ backgroundColor: color.hex }}
                />
                <span>{color.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Occasion */}
      <div>
        <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-charcoal mb-3">
          Occasion
        </h3>
        <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
          {allOccasions.map((occ) => (
            <label key={occ} className="flex items-center gap-2.5 text-sm text-charcoal/80 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedOccasions.includes(occ)}
                onChange={() => toggleItem(selectedOccasions, setSelectedOccasions, occ)}
                className="accent-royal-red"
              />
              <span>{occ}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-charcoal mb-3">
          Availability
        </h3>
        <div className="space-y-2 text-sm text-charcoal/80">
          {[
            { value: 'all', label: 'All Pieces' },
            { value: 'in_stock', label: 'In Stock Only' },
            { value: 'out_of_stock', label: 'Sold Out' },
          ].map((opt) => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="radio"
                name="availability"
                checked={availability === opt.value}
                onChange={() => setAvailability(opt.value as 'all' | 'in_stock' | 'out_of_stock')}
                className="accent-royal-red"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="w-full py-2.5 border border-charcoal/25 text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-charcoal hover:text-warm-ivory transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Filters ({activeFilterCount})</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-warm-ivory min-h-screen">
      {/* Header Banner */}
      <div className="bg-soft-cream/70 border-b border-antique-gold/25 py-10 sm:py-14">
        <div className="container-luxury">
          <Breadcrumb items={[{ label: 'Shop All Sarees' }]} className="mb-4" />
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-label mb-2">Handcrafted Treasury</p>
            <h1 className="font-heading text-4xl sm:text-5xl font-light tracking-wide uppercase text-charcoal mb-3">
              The Saree Collection
            </h1>
            <GoldDivider className="mb-4" />
            <p className="text-sm sm:text-base text-charcoal/70">
              Explore heirloom Banarasi silks, Kanchipuram weaves, bridal couture, and contemporary designer drapes.
            </p>
          </div>
        </div>
      </div>

      <div className="container-luxury py-10 sm:py-12">
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-antique-gold/20">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 border border-charcoal/25 bg-white text-xs font-medium tracking-widest uppercase"
            >
              <SlidersHorizontal className="w-4 h-4 text-royal-red" />
              <span>Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}</span>
            </button>
            <p className="text-xs sm:text-sm text-charcoal/65">
              Showing <span className="font-semibold text-charcoal">{visibleProducts.length}</span> of{' '}
              <span className="font-semibold text-charcoal">{filteredProducts.length}</span> sarees
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="sort-select" className="text-xs uppercase tracking-widest text-charcoal/60 hidden sm:inline">
              Sort By:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-3.5 py-2 border border-charcoal/20 bg-white text-xs sm:text-sm text-charcoal focus:border-antique-gold"
            >
              <option value="featured">Featured Curation</option>
              <option value="bestseller">Best Sellers</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 pr-2">
            <div className="sticky top-28 bg-white/70 border border-soft-cream p-5">
              {renderFilterGroups()}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-soft-cream p-12 text-center">
                <h2 className="font-heading text-3xl text-charcoal mb-2">
                  No Sarees Match Your Selection
                </h2>
                <p className="text-sm text-charcoal/65 max-w-md mx-auto mb-6">
                  Try widening your price range, clearing one or more fabric filters, or searching another term.
                </p>
                <button onClick={resetAllFilters} className="btn-primary">
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                  {visibleProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>

                {visibleCount < filteredProducts.length && (
                  <div className="text-center mt-12">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                      className="btn-secondary"
                    >
                      Load More Sarees ({filteredProducts.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-charcoal/60"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-[85%] max-w-sm bg-warm-ivory z-10 flex flex-col shadow-2xl"
            >
              <div className="px-5 py-4 border-b border-antique-gold/25 flex items-center justify-between bg-white">
                <span className="font-heading text-xl uppercase tracking-wider">Filters</span>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-2 text-charcoal"
                  aria-label="Close filters"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">{renderFilterGroups()}</div>
              <div className="p-4 border-t border-soft-cream bg-white">
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="btn-primary w-full"
                >
                  View {filteredProducts.length} Results
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

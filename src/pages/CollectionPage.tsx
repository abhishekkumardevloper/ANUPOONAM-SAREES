import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ui/ProductCard';
import Breadcrumb from '../components/ui/Breadcrumb';
import GoldDivider from '../components/ui/GoldDivider';
import LuxuryImage from '../components/ui/LuxuryImage';

export default function CollectionPage() {
  const { category } = useParams<{ category: string }>();
  const { products, categories } = useApp();
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'newest'>('featured');

  const currentCategory = useMemo(
    () => categories.find((c) => c.slug === category),
    [categories, category]
  );

  const displayName =
    currentCategory?.name ||
    (category ? category.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) : 'Collection');

  const collectionProducts = useMemo(() => {
    let list = products.filter((p) => {
      if (!p.isActive) return false;
      if (!category) return true;
      return (
        p.categorySlug === category ||
        p.category.toLowerCase().replace(/\s+/g, '-') === category.toLowerCase() ||
        (category === 'silk-sarees' && p.fabric.toLowerCase().includes('silk'))
      );
    });

    if (sortBy === 'price_asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === 'price_desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === 'newest')
      list = [...list].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return list;
  }, [products, category, sortBy]);

  return (
    <div className="bg-warm-ivory min-h-screen">
      {/* Editorial Category Hero */}
      <div className="relative bg-rich-maroon text-warm-ivory overflow-hidden">
        {currentCategory?.image && (
          <div className="absolute inset-0 opacity-30">
            <LuxuryImage
              src={currentCategory.image}
              alt={displayName}
              aspectClass="w-full h-full"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="relative z-10 container-luxury py-14 sm:py-20 text-center">
          <Breadcrumb
            items={[{ label: 'Shop', to: '/shop' }, { label: displayName }]}
            className="justify-center text-warm-ivory/75 mb-5"
          />
          <p className="text-label mb-2">{currentCategory?.subtitle || 'Curated Collection'}</p>
          <h1 className="font-heading text-4xl sm:text-5xl font-light tracking-wider uppercase mb-4">
            {displayName}
          </h1>
          <GoldDivider className="mb-4" />
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-warm-ivory/85 leading-relaxed">
            {currentCategory?.description ||
              'Discover timeless Indian weaves thoughtfully curated for heritage celebrations and modern wardrobes.'}
          </p>
        </div>
      </div>

      {/* Product Listing */}
      <div className="container-luxury py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-antique-gold/20">
          <p className="text-sm text-charcoal/70">
            <span className="font-semibold text-charcoal">{collectionProducts.length}</span> curated sarees
          </p>
          <div className="flex items-center gap-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort collection"
              className="px-3.5 py-2 border border-charcoal/20 bg-white text-xs sm:text-sm"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {collectionProducts.length === 0 ? (
          <div className="bg-white border border-soft-cream p-12 text-center">
            <h2 className="font-heading text-3xl text-charcoal mb-3">
              Collection Currently Being Curated
            </h2>
            <p className="text-sm text-charcoal/65 mb-6">
              Explore our full repertoire of Banarasi, Kanjivaram, and silk sarees in the main catalog.
            </p>
            <Link to="/shop" className="btn-primary">
              Browse All Sarees
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {collectionProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

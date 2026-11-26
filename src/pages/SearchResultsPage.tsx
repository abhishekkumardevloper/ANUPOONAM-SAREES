import { useSearchParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ui/ProductCard';
import Breadcrumb from '../components/ui/Breadcrumb';

export default function SearchResultsPage() {
  const [params] = useSearchParams();
  const query = (params.get('q') || '').trim();
  const { products } = useApp();

  const matches = products.filter((p) => {
    if (!p.isActive) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.fabric.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="bg-warm-ivory min-h-screen py-10 sm:py-14">
      <div className="container-luxury">
        <Breadcrumb items={[{ label: 'Search Results' }]} className="mb-6" />

        <div className="mb-10 border-b border-antique-gold/25 pb-6">
          <p className="text-label mb-2">Catalog Search</p>
          <h1 className="font-heading text-3xl sm:text-4xl font-light text-charcoal">
            {query ? `Results for “${query}”` : 'All Sarees'}
          </h1>
          <p className="text-sm text-charcoal/65 mt-1">
            {matches.length} {matches.length === 1 ? 'saree' : 'sarees'} discovered
          </p>
        </div>

        {matches.length === 0 ? (
          <div className="bg-white border border-soft-cream p-12 text-center">
            <h2 className="font-heading text-3xl text-charcoal mb-3">
              No Sarees Found for &ldquo;{query}&rdquo;
            </h2>
            <p className="text-sm text-charcoal/65 mb-6">
              Try searching for Banarasi, Kanjivaram, silk, organza, or wedding collections.
            </p>
            <Link to="/shop" className="btn-primary">
              Explore All Sarees
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {matches.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

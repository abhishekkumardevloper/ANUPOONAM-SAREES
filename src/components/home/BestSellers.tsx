import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import ProductCard from '../ui/ProductCard';
import GoldDivider from '../ui/GoldDivider';

export default function BestSellers() {
  const { products } = useApp();

  const activeProducts = products.filter((p) => p.isActive);
  const bestSellers = activeProducts.filter((p) => p.isBestSeller).slice(0, 8);
  const displayList = bestSellers.length > 0 ? bestSellers : activeProducts.slice(0, 8);

  return (
    <section className="section-padding bg-soft-cream/55 border-y border-antique-gold/15">
      <div className="container-luxury">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-label mb-3">Signature Heirloom Edit</p>
          <h2 className="heading-section mb-3">THE MOST LOVED</h2>
          <GoldDivider className="mb-4" />
          <p className="font-heading italic text-lg sm:text-xl text-charcoal/75">
            Timeless pieces, chosen with love.
          </p>
        </div>

        {/* 4 cols desktop, 2 cols tablet & mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {displayList.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/shop" className="btn-secondary inline-flex items-center gap-2.5">
            <span>View All Sarees</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

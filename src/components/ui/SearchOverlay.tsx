import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useDebounce } from '../../hooks/useDebounce';
import LuxuryImage from './LuxuryImage';

export default function SearchOverlay() {
  const { searchOpen, closeSearch, products } = useApp();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 180);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  const activeProducts = products.filter((p) => p.isActive);
  const matches = debouncedQuery.trim()
    ? activeProducts.filter((p) => {
        const q = debouncedQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      })
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    closeSearch();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-warm-ivory/98 backdrop-blur-md flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Search sarees"
        >
          <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 pt-8 pb-6 flex items-center justify-between border-b border-antique-gold/30">
            <span className="font-heading text-sm tracking-[0.25em] uppercase text-antique-gold">
              Search ANUPOONAM SAREES
            </span>
            <button
              onClick={closeSearch}
              className="p-2 text-charcoal hover:text-royal-red transition-colors"
              aria-label="Close search"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 flex-1 overflow-y-auto">
            <form onSubmit={handleSubmit} className="relative flex items-center border-b-2 border-charcoal/25 focus-within:border-royal-red pb-3">
              <Search className="w-6 h-6 text-antique-gold mr-4 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Banarasi, Kanjivaram, silk, red, wedding..."
                className="w-full bg-transparent font-heading text-2xl sm:text-3xl text-charcoal placeholder:text-charcoal/35 focus:outline-none"
              />
              {query && (
                <button
                  type="submit"
                  className="btn-primary px-5 py-2.5 shrink-0 ml-3"
                >
                  Search
                </button>
              )}
            </form>

            {/* Popular suggestions when query is empty */}
            {!debouncedQuery.trim() && (
              <div className="mt-8">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-charcoal/50 mb-4">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {['Banarasi Silk', 'Kanjivaram', 'Wedding', 'Organza', 'Georgette', 'Zari', 'Mysore Silk'].map(
                    (term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="px-4 py-2 border border-antique-gold/40 bg-white text-xs tracking-wider uppercase text-charcoal hover:bg-royal-red hover:text-warm-ivory hover:border-royal-red transition-colors"
                      >
                        {term}
                      </button>
                    )
                  )}
                </div>
              </div>
            )}

            {/* Live Results */}
            {debouncedQuery.trim() && (
              <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs tracking-[0.18em] uppercase text-charcoal/60">
                    {matches.length} {matches.length === 1 ? 'result' : 'results'} for &ldquo;{debouncedQuery}&rdquo;
                  </p>
                  {matches.length > 0 && (
                    <button
                      onClick={handleSubmit}
                      className="text-xs font-medium tracking-wider uppercase text-royal-red flex items-center gap-1 hover:underline"
                    >
                      <span>View all results</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {matches.length === 0 ? (
                  <div className="py-12 text-center bg-soft-cream/40 border border-soft-cream">
                    <p className="font-heading text-2xl text-charcoal mb-2">
                      No matching sarees found
                    </p>
                    <p className="text-sm text-charcoal/60 mb-6">
                      Try searching for a fabric like silk or organza, or explore all collections.
                    </p>
                    <Link
                      to="/shop"
                      onClick={closeSearch}
                      className="btn-primary"
                    >
                      Browse All Sarees
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {matches.slice(0, 6).map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.id}`}
                        onClick={closeSearch}
                        className="flex items-center gap-4 p-3 bg-white border border-soft-cream hover:border-antique-gold transition-colors"
                      >
                        <div className="w-16 h-20 shrink-0 overflow-hidden bg-soft-cream">
                          <LuxuryImage
                            src={item.images[0]}
                            alt={item.name}
                            aspectClass="w-full h-full"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] tracking-widest uppercase text-antique-gold">
                            {item.category}
                          </p>
                          <h4 className="font-heading text-lg text-charcoal truncate">
                            {item.name}
                          </h4>
                          <p className="text-sm font-semibold text-charcoal mt-0.5">
                            ₹{item.price.toLocaleString('en-IN')}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

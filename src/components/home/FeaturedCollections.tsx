import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import LuxuryImage from '../ui/LuxuryImage';
import GoldDivider from '../ui/GoldDivider';

const FEATURED_FALLBACK_CARDS = [
  {
    name: 'Banarasi Silk',
    slug: 'banarasi-sarees',
    subtitle: 'Woven Gold of Varanasi',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=80',
  },
  {
    name: 'Kanjivaram Collection',
    slug: 'kanjivaram-collection',
    subtitle: 'Heritage of Kanchipuram',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900&q=80',
  },
  {
    name: 'Wedding Sarees',
    slug: 'wedding-collection',
    subtitle: 'Bridal & Trousseau Couture',
    image: 'https://images.pexels.com/photos/35820382/pexels-photo-35820382/free-photo-of-elegant-south-asian-bride-in-red-saree.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    name: 'Festive Collection',
    slug: 'festive-collection',
    subtitle: 'Radiant Festive Weaves',
    image: 'https://images.pexels.com/photos/27575174/pexels-photo-27575174/free-photo-of-saree-traditional-wear.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    name: 'Georgette Sarees',
    slug: 'georgette-sarees',
    subtitle: 'Fluid Grace & Modern Poise',
    image: 'https://plus.unsplash.com/premium_photo-1664303775888-6bc50a8d13a6?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Designer Sarees',
    slug: 'designer-sarees',
    subtitle: 'Contemporary Heritage Editions',
    image: 'https://images.pexels.com/photos/33368821/pexels-photo-33368821/free-photo-of-elegant-woman-in-yellow-sari-in-tranquil-garden.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export default function FeaturedCollections() {
  const { categories } = useApp();

  // Prefer live categories from CMS/Admin, falling back cleanly to 6 editorial cards
  const displayCollections = FEATURED_FALLBACK_CARDS.map((fallback) => {
    const matched = categories.find((c) => c.slug === fallback.slug && c.isActive);
    return {
      name: fallback.name,
      slug: matched?.slug ?? fallback.slug,
      subtitle: matched?.subtitle ?? fallback.subtitle,
      image: matched?.image ?? fallback.image,
    };
  });

  return (
    <section className="section-padding bg-warm-ivory">
      <div className="container-luxury">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-label mb-3">Curated Houses of Craft</p>
          <h2 className="heading-section mb-4">Featured Collections</h2>
          <GoldDivider className="mb-4" />
          <p className="text-sm sm:text-base text-charcoal/70">
            Explore iconic weaves curated from India’s most celebrated loom clusters.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayCollections.map((col, idx) => (
            <motion.div
              key={col.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
            >
              <Link
                to={`/shop/${col.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden bg-charcoal shadow-card"
              >
                <LuxuryImage
                  src={col.image}
                  alt={col.name}
                  fallbackLabel={col.name}
                  aspectClass="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(28, 22, 20, 0.85) 0%, rgba(28, 22, 20, 0.25) 55%, rgba(28, 22, 20, 0.05) 100%)',
                  }}
                />
                <div className="absolute inset-4 border border-antique-gold/30 pointer-events-none transition-colors duration-300 group-hover:border-antique-gold/70" />

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-warm-ivory z-10">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-antique-gold mb-1.5">
                    {col.subtitle}
                  </p>
                  <h3 className="font-heading text-2xl sm:text-3xl font-normal tracking-wide mb-3">
                    {col.name}
                  </h3>
                  <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase text-warm-ivory/90 group-hover:text-antique-gold transition-colors">
                    <span>Explore Collection</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

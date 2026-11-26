import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import GoldDivider from '../ui/GoldDivider';
import LuxuryImage from '../ui/LuxuryImage';

const OCCASIONS = [
  {
    name: 'Wedding',
    subtitle: 'Bridal & Ceremonial',
    image: 'https://images.pexels.com/photos/36120203/pexels-photo-36120203/free-photo-of-traditional-bride-in-red-and-gold-saree-outdoors.jpeg?auto=compress&cs=tinysrgb&w=700',
    query: 'Wedding',
  },
  {
    name: 'Festivals',
    subtitle: 'Diwali, Durga Puja & Pooja',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=700&q=80',
    query: 'Festivals',
  },
  {
    name: 'Celebrations',
    subtitle: 'Family Milestones',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=700&q=80',
    query: 'Celebrations',
  },
  {
    name: 'Everyday Elegance',
    subtitle: 'Refined Daily Drapes',
    image: 'https://images.pexels.com/photos/33368821/pexels-photo-33368821/free-photo-of-elegant-woman-in-yellow-sari-in-tranquil-garden.jpeg?auto=compress&cs=tinysrgb&w=700',
    query: 'Everyday Elegance',
  },
  {
    name: 'Party Wear',
    subtitle: 'Evening & Cocktail Soirées',
    image: 'https://images.pexels.com/photos/27575174/pexels-photo-27575174/free-photo-of-saree-traditional-wear.jpeg?auto=compress&cs=tinysrgb&w=700',
    query: 'Party Wear',
  },
  {
    name: 'Special Occasions',
    subtitle: 'Receptions & Sangeet',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&q=80',
    query: 'Special Occasions',
  },
];

export default function ShopByOccasion() {
  return (
    <section className="section-padding bg-soft-cream/60">
      <div className="container-luxury">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-label mb-3">Draped for Every Moment</p>
          <h2 className="heading-section mb-4">Shop by Occasion</h2>
          <GoldDivider />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {OCCASIONS.map((occ, idx) => (
            <motion.div
              key={occ.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
            >
              <Link
                to={`/shop?occasion=${encodeURIComponent(occ.query)}`}
                className="group relative block aspect-[3/4] overflow-hidden bg-charcoal"
              >
                <LuxuryImage
                  src={occ.image}
                  alt={occ.name}
                  fallbackLabel={occ.name}
                  aspectClass="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(28,22,20,0.88) 0%, rgba(28,22,20,0.18) 65%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-warm-ivory">
                  <p className="text-[10px] tracking-[0.18em] uppercase text-antique-gold mb-1">
                    {occ.subtitle}
                  </p>
                  <h3 className="font-heading text-lg sm:text-xl leading-tight mb-1.5">
                    {occ.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[10px] tracking-widest uppercase text-warm-ivory/80 group-hover:text-antique-gold transition-colors">
                    <span>Explore</span>
                    <ArrowRight className="w-3 h-3" />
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

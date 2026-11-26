import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import GoldDivider from '../ui/GoldDivider';
import LuxuryImage from '../ui/LuxuryImage';

function InstagramGlyph({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
    caption: 'Royal Red Banarasi Drape',
  },
  {
    src: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80',
    caption: 'Kanjivaram Temple Zari',
  },
  {
    src: 'https://images.pexels.com/photos/36120203/pexels-photo-36120203/free-photo-of-traditional-bride-in-red-and-gold-saree-outdoors.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Bridal Trousseau Edit',
  },
  {
    src: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80',
    caption: 'Handwoven Mulberry Silk',
  },
  {
    src: 'https://plus.unsplash.com/premium_photo-1669977749819-d8737b4408f7?auto=format&fit=crop&w=600&q=80',
    caption: 'Emerald Zari Silk Heritage',
  },
  {
    src: 'https://images.pexels.com/photos/38890438/pexels-photo-38890438/free-photo-of-elegant-blue-banarasi-silk-saree-with-intricate-design.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Royal Sapphire Banarasi',
  },
];

export default function InstagramSection() {
  const { showToast } = useApp();

  return (
    <section className="section-padding bg-soft-cream/45 border-t border-antique-gold/15">
      <div className="container-luxury">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-label mb-3">@anupoonamsarees</p>
          <h2 className="heading-section mb-4">FOLLOW THE ELEGANCE</h2>
          <GoldDivider className="mb-4" />
          <p className="text-sm sm:text-base text-charcoal/70">
            Styling notes, heritage draping stories, and behind-the-loom craft moments.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {GALLERY_IMAGES.map((item, idx) => (
            <motion.button
              key={item.caption}
              type="button"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() =>
                showToast(`Inspiration Look: ${item.caption} (Demo gallery preview)`, 'info')
              }
              className="group relative aspect-[3/4] overflow-hidden bg-soft-cream text-left"
            >
              <LuxuryImage
                src={item.src}
                alt={item.caption}
                fallbackLabel={item.caption}
                aspectClass="w-full h-full"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 text-center">
                <InstagramGlyph className="w-5 h-5 text-antique-gold mb-2" />
                <span className="font-heading text-sm text-warm-ivory">{item.caption}</span>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="text-center mt-10">
          <button
            type="button"
            onClick={() =>
              showToast('Instagram showcase link opened (Mock storefront preview).', 'info')
            }
            className="btn-secondary inline-flex items-center gap-2.5"
          >
            <InstagramGlyph className="w-4 h-4 text-royal-red" />
            <span>Follow ANUPOONAM SAREES</span>
          </button>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import LuxuryImage from '../ui/LuxuryImage';

export default function BrandStory() {
  const { siteContent } = useApp();

  return (
    <section className="section-padding bg-warm-ivory">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Editorial Photograph */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] max-w-lg mx-auto overflow-hidden shadow-luxury bg-soft-cream">
              <LuxuryImage
                src={siteContent.brandStoryImage}
                alt="Heritage craftsmanship at Anupoonam Sarees"
                fallbackLabel="Heritage Atelier"
                aspectClass="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-4 -right-2 lg:right-4 w-40 h-40 border border-antique-gold/50 -z-0 pointer-events-none" />
          </motion.div>

          {/* Right: Editorial Story */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-px bg-antique-gold" />
              <span className="text-label">Our Heritage</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide leading-tight text-charcoal uppercase">
              {siteContent.brandStoryHeading}
            </h2>

            <p className="text-base sm:text-lg text-charcoal/85 leading-relaxed font-light">
              {siteContent.brandStoryText}
            </p>

            <p className="text-sm sm:text-base text-charcoal/70 leading-relaxed">
              {siteContent.brandStorySecondaryText}
            </p>

            <div className="grid grid-cols-3 gap-4 py-4 border-y border-antique-gold/25">
              <div>
                <p className="font-heading text-2xl sm:text-3xl text-royal-red">100%</p>
                <p className="text-[11px] uppercase tracking-wider text-charcoal/65 mt-0.5">
                  Handloom Curated
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl sm:text-3xl text-royal-red">12+</p>
                <p className="text-[11px] uppercase tracking-wider text-charcoal/65 mt-0.5">
                  Weaving Clusters
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl sm:text-3xl text-royal-red">Zari</p>
                <p className="text-[11px] uppercase tracking-wider text-charcoal/65 mt-0.5">
                  Artisanal Detailing
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link to="/about" className="btn-primary inline-flex items-center gap-3">
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4 text-antique-gold" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import GoldDivider from '../ui/GoldDivider';

export default function Testimonials() {
  const { siteContent } = useApp();

  return (
    <section className="section-padding bg-warm-ivory">
      <div className="container-luxury">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-label mb-3">Voices of Elegance (Demo Content)</p>
          <h2 className="heading-section mb-4">Cherished Stories</h2>
          <GoldDivider className="mb-3" />
          <p className="text-xs tracking-wider uppercase text-charcoal/55">
            Sample customer testimonials displayed for storefront demonstration
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteContent.testimonials.map((t, idx) => (
            <motion.blockquote
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="bg-white border border-antique-gold/25 p-6 flex flex-col justify-between shadow-card"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s < t.rating
                            ? 'text-antique-gold fill-antique-gold'
                            : 'text-charcoal/20'
                        }`}
                      />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-antique-gold/40" />
                </div>

                <p className="text-sm text-charcoal/80 leading-relaxed italic mb-5">
                  &ldquo;{t.review}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-soft-cream">
                <p className="font-heading text-lg font-medium text-charcoal">
                  {t.name}
                </p>
                <p className="text-xs text-charcoal/55">
                  {t.location} · Sample Review
                </p>
                <p className="text-[11px] text-royal-red mt-1 truncate">
                  {t.product}
                </p>
              </div>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

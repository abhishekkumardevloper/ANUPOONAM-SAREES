import { motion } from 'framer-motion';
import { Sparkles, Layers, Award, Compass, HeartHandshake } from 'lucide-react';
import LuxuryImage from '../ui/LuxuryImage';
import GoldDivider from '../ui/GoldDivider';

const CRAFTS = [
  {
    title: 'Banarasi Weaving',
    subtitle: 'Varanasi Loom Lineage',
    description:
      'Hand-thrown shuttles interlace kadwa and katan silk threads over weeks to create sacred floral jaal and shikargah motifs.',
    icon: Layers,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&q=80',
  },
  {
    title: 'Silk Craftsmanship',
    subtitle: 'Mulberry, Mysore & Tussar',
    description:
      'Pure mulberry and crepe silks selected for luminous fall, supple strength, and breathable poise through long ceremonies.',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=700&q=80',
  },
  {
    title: 'Zari Detailing',
    subtitle: 'Metallic Thread Artistry',
    description:
      'Fine antique-gold and silver zari yarns give borders and pallus an understated architectural shimmer.',
    icon: Award,
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=700&q=80',
  },
  {
    title: 'Traditional Designs',
    subtitle: 'Temple, Peacock & Lotus Motifs',
    description:
      'Time-honoured temple spires, paisley butis, and heirloom pallus reinterpreted for contemporary Indian wardrobes.',
    icon: Compass,
    image: 'https://images.pexels.com/photos/9345930/pexels-photo-9345930.jpeg?auto=compress&cs=tinysrgb&w=700',
  },
  {
    title: 'Handcrafted Elegance',
    subtitle: 'Artisanal Finishing',
    description:
      'Hand-knotted pallu tassels, delicate chikankari needlework, and thoughtful finishing touch every drape.',
    icon: HeartHandshake,
    image: 'https://images.pexels.com/photos/16239658/pexels-photo-16239658/free-photo-of-henna-tattoo-on-hand-of-woman-in-traditional-clothing-with-golden-necklaces.jpeg?auto=compress&cs=tinysrgb&w=700',
  },
];

export default function CraftsmanshipSection() {
  return (
    <section className="section-padding bg-charcoal text-warm-ivory">
      <div className="container-luxury">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-label mb-3">The Art Behind Every Drape</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-light tracking-wider uppercase text-warm-ivory mb-4">
            Indian Textile Heritage
          </h2>
          <GoldDivider className="mb-4" />
          <p className="text-sm sm:text-base text-warm-ivory/70">
            Celebrating five pillars of handloom artistry preserved across generations of master weavers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {CRAFTS.map((craft, idx) => {
            const Icon = craft.icon;
            return (
              <motion.div
                key={craft.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group bg-[#322C28] border border-antique-gold/20 hover:border-antique-gold/60 transition-all duration-300 flex flex-col overflow-hidden"
              >
                <div className="relative h-44 overflow-hidden">
                  <LuxuryImage
                    src={craft.image}
                    alt={craft.title}
                    fallbackLabel={craft.title}
                    aspectClass="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#322C28] via-transparent to-transparent" />
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-antique-gold mb-2">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="text-[10px] tracking-[0.18em] uppercase">
                      {craft.subtitle}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl text-warm-ivory mb-2">
                    {craft.title}
                  </h3>
                  <p className="text-xs text-warm-ivory/70 leading-relaxed">
                    {craft.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function HeroSection() {
  const { siteContent } = useApp();
  const { hero } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReduced ? '0%' : '18%']);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-rich-maroon"
      style={{ height: 'calc(100svh - 32px)', minHeight: '600px', maxHeight: '940px' }}
    >
      {/* Parallax Heritage Campaign Backdrop */}
      <motion.div
        style={{ y: bgY, top: '-8%', bottom: '-12%' }}
        className="absolute inset-x-0 w-full"
        aria-hidden="true"
      >
        <img
          src={hero.image}
          alt="Luxury Indian red Banarasi silk saree campaign"
          className="w-full h-full object-cover object-[center_18%] scale-105"
        />
        {/* Warm Heritage Luxury Scrims */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(28, 12, 14, 0.82) 0%, rgba(100, 21, 30, 0.52) 48%, rgba(41, 36, 33, 0.25) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(24, 14, 14, 0.72) 0%, transparent 45%)',
          }}
        />
      </motion.div>

      {/* Subtle Antique Gold Framing */}
      <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-antique-gold/25 z-10" />

      {/* Editorial Content */}
      <div className="relative z-20 max-w-screen-xl mx-auto h-full px-6 sm:px-10 lg:px-14 flex items-center">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl text-warm-ivory"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-px bg-antique-gold" />
            <p className="text-[11px] sm:text-xs font-body font-medium tracking-[0.3em] uppercase text-antique-gold">
              {hero.eyebrow}
            </p>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[68px] font-light tracking-wide leading-[1.06] uppercase text-warm-ivory text-shadow-luxury">
            {hero.heading}
          </h1>

          <p className="font-heading italic text-xl sm:text-2xl text-warm-ivory/90 mt-5 mb-8 font-light">
            {hero.subheading}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to={hero.cta1Link || '/shop'}
              className="inline-flex items-center gap-3 px-8 py-4 bg-royal-red text-warm-ivory text-xs font-medium tracking-[0.22em] uppercase border border-antique-gold/40 hover:bg-rich-maroon transition-all duration-300 shadow-luxury"
            >
              <span>{hero.cta1Text || 'EXPLORE COLLECTION'}</span>
              <ArrowRight className="w-4 h-4 text-antique-gold" />
            </Link>

            <Link
              to={hero.cta2Link || '/about'}
              className="inline-flex items-center gap-3 px-8 py-4 border border-warm-ivory/60 text-warm-ivory text-xs font-medium tracking-[0.22em] uppercase hover:bg-warm-ivory hover:text-charcoal transition-all duration-300"
            >
              <span>{hero.cta2Text || 'DISCOVER OUR STORY'}</span>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="hidden sm:flex absolute bottom-7 right-12 z-20 items-center gap-3 text-warm-ivory/75">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll to Discover</span>
        <span className="w-8 h-px bg-antique-gold" />
      </div>
    </section>
  );
}

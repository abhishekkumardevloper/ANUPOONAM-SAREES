import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface LoadingScreenProps {
  onDone: () => void;
}

export default function LoadingScreen({ onDone }: LoadingScreenProps) {
  const prefersReduced = useReducedMotion();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitDelay = prefersReduced ? 450 : 1750;
    const doneDelay = prefersReduced ? 650 : 2250;

    const exitTimer = setTimeout(() => setExiting(true), exitDelay);
    const doneTimer = setTimeout(() => onDone(), doneDelay);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone, prefersReduced]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="boutique-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: prefersReduced ? 0.15 : 0.5, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-warm-ivory px-6 select-none"
          aria-label="Welcome to ANUPOONAM SAREES"
        >
          {/* Subtle corner framing */}
          <div className="pointer-events-none fixed inset-5 sm:inset-8 border border-antique-gold/25" />

          <div className="relative flex flex-col items-center text-center max-w-lg">
            {/* Delicate Devanagari / Heritage Flourish */}
            <motion.span
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.55, delay: 0.1 }}
              className="font-devanagari text-xs tracking-[0.25em] text-antique-gold mb-4"
            >
              अनुपूनम साड़ीज़
            </motion.span>

            {/* Brand Name */}
            <motion.h1
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: prefersReduced ? 0 : 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
              className="font-heading text-3xl sm:text-5xl font-medium tracking-[0.28em] text-charcoal uppercase"
            >
              ANUPOONAM SAREES
            </motion.h1>

            {/* Antique-gold ornamental line animation */}
            <div className="flex items-center justify-center gap-3 my-5 w-full max-w-[260px]">
              <motion.span
                initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: prefersReduced ? 0 : 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
                className="flex-1 h-px bg-antique-gold origin-right"
              />
              <motion.span
                initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: prefersReduced ? 0 : 0.4, delay: 0.55 }}
                className="w-2 h-2 rotate-45 border border-antique-gold bg-warm-ivory"
              />
              <motion.span
                initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: prefersReduced ? 0 : 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
                className="flex-1 h-px bg-antique-gold origin-left"
              />
            </div>

            {/* Tagline */}
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.7, delay: 0.65 }}
              className="font-heading italic text-base sm:text-xl text-rich-maroon tracking-wide"
            >
              Elegance Woven in Tradition
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

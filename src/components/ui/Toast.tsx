import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Heart, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Toast() {
  const { toasts, dismissToast } = useApp();

  const iconMap = {
    success: <CheckCircle className="w-4 h-4 text-antique-gold shrink-0" />,
    error: <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />,
    wishlist: <Heart className="w-4 h-4 text-royal-red fill-royal-red shrink-0" />,
    info: <Info className="w-4 h-4 text-antique-gold shrink-0" />,
  };

  return (
    <div
      className="fixed bottom-5 right-5 z-[90] flex flex-col gap-2.5 max-w-sm w-[calc(100%-2.5rem)] sm:w-auto pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto flex items-center gap-3 px-4 py-3.5 bg-charcoal text-warm-ivory shadow-luxury border-l-2 border-antique-gold text-xs sm:text-sm"
          >
            {iconMap[toast.type]}
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-warm-ivory/60 hover:text-warm-ivory p-0.5"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

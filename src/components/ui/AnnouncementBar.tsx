import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';

export default function AnnouncementBar() {
  const { siteContent } = useApp();
  const activeMessages = siteContent.announcements.filter((a) => a.isActive && a.text.trim());
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (activeMessages.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % activeMessages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [activeMessages.length]);

  if (activeMessages.length === 0) return null;

  const current = activeMessages[index % activeMessages.length];

  return (
    <div className="bg-rich-maroon text-warm-ivory py-2 px-4 text-center relative z-50 border-b border-antique-gold/25">
      <div className="max-w-screen-xl mx-auto h-4 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id + index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            className="text-[11px] sm:text-xs font-body tracking-[0.18em] uppercase text-warm-ivory/95 truncate"
          >
            {current.link ? (
              <Link to={current.link} className="hover:text-antique-gold transition-colors">
                {current.text}
              </Link>
            ) : (
              <span>{current.text}</span>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

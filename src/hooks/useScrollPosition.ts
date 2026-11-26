import { useState, useEffect } from 'react';

export function useScrollPosition(): number {
  const [scrollY, setScrollY] = useState<number>(() =>
    typeof window !== 'undefined' ? window.scrollY : 0
  );

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return scrollY;
}

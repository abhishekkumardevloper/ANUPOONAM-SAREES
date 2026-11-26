import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Product, WishlistItem } from '../types';
import { WishlistService } from '../services/wishlistService';
import { useApp } from './AppContext';

interface WishlistContextType {
  items: WishlistItem[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (product: Product) => void;
  clearWishlist: () => void;
  totalItems: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { showToast } = useApp();
  const [items, setItems] = useState<WishlistItem[]>(() => WishlistService.loadWishlist());

  useEffect(() => {
    WishlistService.saveWishlist(items);
  }, [items]);

  const toWishlistItem = (product: Product): WishlistItem => ({
    id: `wish_${product.id}`,
    productId: product.id,
    name: product.name,
    price: product.price,
    mrp: product.mrp,
    image: product.images[0] || '',
    category: product.category,
    fabric: product.fabric,
    addedAt: new Date().toISOString(),
  });

  const addToWishlist = useCallback(
    (product: Product) => {
      setItems((prev) => {
        if (prev.some((i) => i.productId === product.id)) return prev;
        showToast(`${product.name} saved to your Wishlist.`, 'wishlist');
        return [toWishlistItem(product), ...prev];
      });
    },
    [showToast]
  );

  const removeFromWishlist = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => items.some((i) => i.productId === productId),
    [items]
  );

  const toggleWishlist = useCallback(
    (product: Product) => {
      const exists = items.some((i) => i.productId === product.id);
      if (exists) {
        setItems((prev) => prev.filter((i) => i.productId !== product.id));
        showToast(`Removed ${product.name} from Wishlist.`, 'info');
      } else {
        setItems((prev) => [toWishlistItem(product), ...prev]);
        showToast(`Saved ${product.name} to your Wishlist.`, 'wishlist');
      }
    },
    [items, showToast]
  );

  const clearWishlist = useCallback(() => {
    setItems([]);
  }, []);

  return (
    <WishlistContext.Provider
      value={{
        items,
        addToWishlist,
        removeFromWishlist,
        isWishlisted,
        toggleWishlist,
        clearWishlist,
        totalItems: items.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist(): WishlistContextType {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}

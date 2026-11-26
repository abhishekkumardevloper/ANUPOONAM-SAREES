import type { WishlistItem } from '../types';
import { readStorage, writeStorage } from './storage';

// =====================================================
// Wishlist Service (Mock implementation)
// Future integration: Sync with Supabase `wishlists` table
// =====================================================

const WISHLIST_KEY = 'anupoonam_wishlist_v1';

export const WishlistService = {
  loadWishlist(): WishlistItem[] {
    return readStorage<WishlistItem[]>(WISHLIST_KEY, []);
  },

  saveWishlist(items: WishlistItem[]): void {
    writeStorage(WISHLIST_KEY, items);
  },
};

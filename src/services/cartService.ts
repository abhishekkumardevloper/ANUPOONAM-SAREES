import type { CartState, Coupon } from '../types';
import { INITIAL_COUPONS } from '../data/coupons';
import { readStorage, writeStorage } from './storage';

// =====================================================
// Cart & Coupon Service (Mock implementation)
// Future integration: Sync with Supabase user cart & promo engine
// =====================================================

const CART_KEY = 'anupoonam_cart_v1';
const COUPONS_KEY = 'anupoonam_coupons_v1';

export const DEFAULT_CART: CartState = {
  items: [],
  couponCode: null,
  couponDiscount: 0,
};

export const CartService = {
  loadCart(): CartState {
    return readStorage<CartState>(CART_KEY, DEFAULT_CART);
  },

  saveCart(state: CartState): void {
    writeStorage(CART_KEY, state);
  },

  getCoupons(includeInactive = false): Coupon[] {
    const stored = readStorage<Coupon[]>(COUPONS_KEY, INITIAL_COUPONS);
    return includeInactive ? stored : stored.filter((c) => c.isActive);
  },

  saveCoupons(coupons: Coupon[]): void {
    writeStorage(COUPONS_KEY, coupons);
  },

  validateCoupon(
    code: string,
    subtotal: number
  ): { success: boolean; message: string; discount: number; coupon?: Coupon } {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      return { success: false, message: 'Please enter a coupon code.', discount: 0 };
    }

    const coupon = this.getCoupons(true).find((c) => c.code.toUpperCase() === normalized);
    if (!coupon) {
      return { success: false, message: 'Invalid coupon code.', discount: 0 };
    }
    if (!coupon.isActive) {
      return { success: false, message: 'This coupon is currently inactive.', discount: 0 };
    }

    const now = new Date();
    if (now < new Date(coupon.validFrom) || now > new Date(coupon.validUntil + 'T23:59:59')) {
      return { success: false, message: 'This coupon has expired or is not yet active.', discount: 0 };
    }

    if (subtotal < coupon.minOrderAmount) {
      return {
        success: false,
        message: `Minimum order value of ₹${coupon.minOrderAmount.toLocaleString('en-IN')} required.`,
        discount: 0,
      };
    }

    let discount =
      coupon.type === 'percentage'
        ? Math.round((subtotal * coupon.value) / 100)
        : coupon.value;

    if (coupon.maxDiscount && discount > coupon.maxDiscount) {
      discount = coupon.maxDiscount;
    }

    discount = Math.min(discount, subtotal);

    return {
      success: true,
      message: `Sample coupon ${coupon.code} applied! You save ₹${discount.toLocaleString('en-IN')}.`,
      discount,
      coupon,
    };
  },
};

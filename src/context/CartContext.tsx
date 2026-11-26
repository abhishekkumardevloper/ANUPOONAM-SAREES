import React, { createContext, useContext, useReducer, useEffect, useCallback, useState } from 'react';
import type { CartItem, CartState, Product, ProductColor } from '../types';
import { CartService, DEFAULT_CART } from '../services/cartService';
import { ShippingService } from '../services/shippingService';
import { useApp } from './AppContext';

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'APPLY_COUPON'; payload: { code: string; discount: number } }
  | { type: 'REMOVE_COUPON' }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: CartState };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id
              ? { ...i, quantity: Math.min(i.quantity + action.payload.quantity, i.stock || 99) }
              : i
          ),
        };
      }
      return { ...state, items: [...state.items, action.payload] };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return { ...state, items: state.items.filter((i) => i.id !== action.payload.id) };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload.id
            ? { ...i, quantity: Math.min(action.payload.quantity, i.stock || 99) }
            : i
        ),
      };
    }
    case 'APPLY_COUPON':
      return {
        ...state,
        couponCode: action.payload.code,
        couponDiscount: action.payload.discount,
      };
    case 'REMOVE_COUPON':
      return { ...state, couponCode: null, couponDiscount: 0 };
    case 'CLEAR_CART':
      return DEFAULT_CART;
    case 'LOAD_CART':
      return action.payload;
    default:
      return state;
  }
}

interface CartContextValue extends CartState {
  addProductToCart: (product: Product, color?: ProductColor, quantity?: number, openDrawer?: boolean) => void;
  addToCart: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  applyCoupon: (code: string) => { success: boolean; message: string; discount: number };
  removeCoupon: () => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  mrpTotal: number;
  shipping: number;
  shippingNote: string;
  total: number;
  isInCart: (productId: string) => boolean;
  cartDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { showToast } = useApp();
  const [state, dispatch] = useReducer(cartReducer, DEFAULT_CART, () => CartService.loadCart());
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  useEffect(() => {
    CartService.saveCart(state);
  }, [state]);

  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const mrpTotal = state.items.reduce((sum, i) => sum + i.mrp * i.quantity, 0);
  const shippingQuote = ShippingService.calculateSampleShipping(subtotal);
  const shipping = shippingQuote.fee;

  // Re-validate active coupon discount proportionally if cart changes
  const effectiveCouponDiscount = state.couponCode
    ? Math.min(state.couponDiscount, subtotal)
    : 0;

  const total = Math.max(0, subtotal + shipping - effectiveCouponDiscount);
  const cartCount = state.items.reduce((sum, i) => sum + i.quantity, 0);

  const addToCart = useCallback(
    (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
      dispatch({
        type: 'ADD_ITEM',
        payload: { ...item, quantity: item.quantity ?? 1 },
      });
      setCartDrawerOpen(true);
    },
    []
  );

  const addProductToCart = useCallback(
    (product: Product, color?: ProductColor, quantity = 1, openDrawer = true) => {
      const selectedColor = color ?? product.colors[0] ?? { name: 'Classic', hex: '#991B24' };
      const itemId = `${product.id}_${selectedColor.name}`;
      dispatch({
        type: 'ADD_ITEM',
        payload: {
          id: itemId,
          productId: product.id,
          name: product.name,
          price: product.price,
          mrp: product.mrp,
          image: product.images[0] || '',
          color: selectedColor,
          quantity,
          fabric: product.fabric,
          category: product.category,
          stock: product.stock || 10,
        },
      });
      showToast(`${product.name} added to your shopping bag.`, 'success');
      if (openDrawer) {
        setCartDrawerOpen(true);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  }, []);

  const applyCoupon = useCallback(
    (code: string) => {
      const res = CartService.validateCoupon(code, subtotal);
      if (res.success) {
        dispatch({
          type: 'APPLY_COUPON',
          payload: { code: code.trim().toUpperCase(), discount: res.discount },
        });
      }
      return { success: res.success, message: res.message, discount: res.discount };
    },
    [subtotal]
  );

  const removeCoupon = useCallback(() => {
    dispatch({ type: 'REMOVE_COUPON' });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const isInCart = useCallback(
    (productId: string) => state.items.some((i) => i.productId === productId),
    [state.items]
  );

  const openCartDrawer = useCallback(() => setCartDrawerOpen(true), []);
  const closeCartDrawer = useCallback(() => setCartDrawerOpen(false), []);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        couponCode: state.couponCode,
        couponDiscount: effectiveCouponDiscount,
        addProductToCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        applyCoupon,
        removeCoupon,
        clearCart,
        cartCount,
        subtotal,
        mrpTotal,
        shipping,
        shippingNote: shippingQuote.policyNote,
        total,
        isInCart,
        cartDrawerOpen,
        openCartDrawer,
        closeCartDrawer,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

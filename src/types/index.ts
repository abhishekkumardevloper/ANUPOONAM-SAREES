// =====================================================
// ANUPOONAM SAREES — Unified TypeScript Type Definitions
// =====================================================

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category: string;
  categorySlug: string;
  fabric: string;
  description: string;
  shortDescription: string;
  price: number;
  mrp: number;
  discount: number;
  images: string[];
  colors: ProductColor[];
  occasion: string[];
  sareeLength: string;
  blouseDetails: string;
  careInstructions: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isActive: boolean;
  tags: string[];
  weight: string;
  origin: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  subtitle: string;
  image: string;
  displayOrder: number;
  isActive: boolean;
  isFeatured: boolean;
}

export interface CartItem {
  id: string; // productId + colorHex
  productId: string;
  name: string;
  price: number;
  mrp: number;
  image: string;
  color: ProductColor;
  quantity: number;
  fabric: string;
  category: string;
  stock: number;
}

export interface CartState {
  items: CartItem[];
  couponCode: string | null;
  couponDiscount: number;
}

export interface WishlistItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  mrp: number;
  image: string;
  category: string;
  fabric: string;
  addedAt: string;
}

export interface Address {
  flat: string;
  street: string;
  city: string;
  state: string;
  pinCode: string;
  landmark?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: Address;
  orderCount: number;
  totalValue: number;
  lastOrderDate: string;
  createdAt: string;
  isActive: boolean;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'returned';

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export type PaymentMethod = 'upi' | 'card' | 'cod';

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  color: ProductColor;
  quantity: number;
  price: number;
  mrp: number;
  fabric: string;
}

export interface StatusHistory {
  status: OrderStatus;
  timestamp: string;
  note?: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  shippingAddress: Address;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  couponCode?: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  trackingNumber?: string;
  shippingPartner?: string;
  notes?: string;
  statusHistory: StatusHistory[];
  createdAt: string;
  updatedAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrderAmount: number;
  maxDiscount?: number;
  validFrom: string;
  validUntil: string;
  usageLimit: number;
  usedCount: number;
  isActive: boolean;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  review: string;
  product: string;
  date: string;
  isSample: boolean;
}

export interface Announcement {
  id: string;
  text: string;
  link?: string;
  isActive: boolean;
}

export interface HeroBanner {
  eyebrow: string;
  heading: string;
  subheading: string;
  cta1Text: string;
  cta1Link: string;
  cta2Text: string;
  cta2Link: string;
  image: string;
}

export interface PromotionalBanner {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  isActive: boolean;
}

export interface BusinessContactSettings {
  brandName: string;
  tagline: string;
  supportEmail: string;
  supportPhone: string;
  boutiqueAddress: string;
  workingHours: string;
}

export interface SiteContent {
  announcements: Announcement[];
  hero: HeroBanner;
  featuredCollectionSlugs: string[];
  promotionalSection: PromotionalBanner;
  brandStoryHeading: string;
  brandStoryText: string;
  brandStorySecondaryText: string;
  brandStoryImage: string;
  testimonials: Testimonial[];
  newsletterHeading: string;
  newsletterSubheading: string;
  contactSettings: BusinessContactSettings;
}

export interface ProductFilterParams {
  categories?: string[];
  fabrics?: string[];
  occasions?: string[];
  colors?: string[];
  sareeTypes?: string[];
  priceRange?: [number, number];
  availability?: 'all' | 'in_stock' | 'out_of_stock';
  searchQuery?: string;
  sortBy?: 'featured' | 'price_asc' | 'price_desc' | 'newest' | 'bestseller';
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'wishlist';
  message: string;
  duration?: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager';
}

export interface ActivityLog {
  id: string;
  action: string;
  detail: string;
  timestamp: string;
  type: 'order' | 'product' | 'content' | 'coupon';
}

export interface DashboardStats {
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  pendingOrders: number;
  deliveredOrders: number;
  lowStockProducts: number;
  revenueByMonth: { month: string; revenue: number; orders: number }[];
}

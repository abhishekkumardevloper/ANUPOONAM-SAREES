import type { Product, ProductFilterParams } from '../types';
import { PRODUCTS } from '../data/products';
import { readStorage, writeStorage } from './storage';

// =====================================================
// Product Service (Mock implementation)
// Future integration: Replace with Supabase `products` table
// & Supabase Storage for high-resolution image assets.
// =====================================================

const PRODUCTS_KEY = 'anupoonam_products_v4';

export const ProductService = {
  getAll(includeInactive = false): Product[] {
    const stored = readStorage<Product[]>(PRODUCTS_KEY, PRODUCTS);
    return includeInactive ? stored : stored.filter((p) => p.isActive);
  },

  saveAll(products: Product[]): void {
    writeStorage(PRODUCTS_KEY, products);
  },

  getById(id: string): Product | undefined {
    return this.getAll(true).find((p) => p.id === id);
  },

  getBySlug(slug: string): Product | undefined {
    return this.getAll(true).find((p) => p.slug === slug);
  },

  getBestSellers(limit = 8): Product[] {
    return this.getAll()
      .filter((p) => p.isBestSeller)
      .slice(0, limit);
  },

  getFeatured(limit = 8): Product[] {
    return this.getAll()
      .filter((p) => p.isFeatured)
      .slice(0, limit);
  },

  getNewArrivals(limit = 8): Product[] {
    return this.getAll()
      .filter((p) => p.isNewArrival)
      .slice(0, limit);
  },

  getRelated(productId: string, limit = 4): Product[] {
    const all = this.getAll();
    const current = all.find((p) => p.id === productId);
    if (!current) return all.slice(0, limit);

    const sameCategory = all.filter(
      (p) => p.id !== productId && p.categorySlug === current.categorySlug
    );
    if (sameCategory.length >= limit) return sameCategory.slice(0, limit);

    const others = all.filter(
      (p) => p.id !== productId && p.categorySlug !== current.categorySlug
    );
    return [...sameCategory, ...others].slice(0, limit);
  },

  filterAndSort(params: ProductFilterParams): Product[] {
    let results = [...this.getAll()];

    if (params.categories && params.categories.length > 0) {
      results = results.filter(
        (p) =>
          params.categories!.includes(p.category) ||
          params.categories!.includes(p.categorySlug)
      );
    }

    if (params.sareeTypes && params.sareeTypes.length > 0) {
      results = results.filter((p) =>
        params.sareeTypes!.some(
          (t) =>
            p.category.toLowerCase().includes(t.toLowerCase()) ||
            p.tags.some((tag) => tag.toLowerCase().includes(t.toLowerCase()))
        )
      );
    }

    if (params.fabrics && params.fabrics.length > 0) {
      results = results.filter((p) => params.fabrics!.includes(p.fabric));
    }

    if (params.occasions && params.occasions.length > 0) {
      results = results.filter((p) =>
        p.occasion.some((occ) =>
          params.occasions!.some(
            (target) => occ.toLowerCase() === target.toLowerCase()
          )
        )
      );
    }

    if (params.colors && params.colors.length > 0) {
      results = results.filter((p) =>
        p.colors.some((c) =>
          params.colors!.some(
            (target) => c.name.toLowerCase().includes(target.toLowerCase())
          )
        )
      );
    }

    if (params.priceRange) {
      const [min, max] = params.priceRange;
      results = results.filter((p) => p.price >= min && p.price <= max);
    }

    if (params.availability === 'in_stock') {
      results = results.filter((p) => p.stock > 0);
    } else if (params.availability === 'out_of_stock') {
      results = results.filter((p) => p.stock === 0);
    }

    if (params.searchQuery && params.searchQuery.trim()) {
      const q = params.searchQuery.trim().toLowerCase();
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    switch (params.sortBy) {
      case 'price_asc':
        results.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        results.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        results.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case 'bestseller':
        results.sort((a, b) => {
          if (a.isBestSeller !== b.isBestSeller) return a.isBestSeller ? -1 : 1;
          return b.reviewCount - a.reviewCount;
        });
        break;
      case 'featured':
      default:
        results.sort((a, b) => {
          if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
          return b.rating - a.rating;
        });
        break;
    }

    return results;
  },

  create(product: Product): Product[] {
    const all = this.getAll(true);
    const updated = [product, ...all];
    this.saveAll(updated);
    return updated;
  },

  update(id: string, updates: Partial<Product>): Product[] {
    const all = this.getAll(true);
    const updated = all.map((p) => (p.id === id ? { ...p, ...updates } : p));
    this.saveAll(updated);
    return updated;
  },

  delete(id: string): Product[] {
    const all = this.getAll(true);
    const updated = all.filter((p) => p.id !== id);
    this.saveAll(updated);
    return updated;
  },

  resetToDefault(): Product[] {
    this.saveAll(PRODUCTS);
    return PRODUCTS;
  },
};

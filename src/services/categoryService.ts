import type { Category } from '../types';
import { INITIAL_CATEGORIES } from '../data/categories';
import { readStorage, writeStorage } from './storage';

// =====================================================
// Category Service (Mock implementation)
// Future integration: Replace with Supabase `categories` table
// =====================================================

const CATEGORIES_KEY = 'anupoonam_categories_v3';

export const CategoryService = {
  getAll(includeInactive = false): Category[] {
    const stored = readStorage<Category[]>(CATEGORIES_KEY, INITIAL_CATEGORIES);
    const sorted = [...stored].sort((a, b) => a.displayOrder - b.displayOrder);
    return includeInactive ? sorted : sorted.filter((c) => c.isActive);
  },

  saveAll(categories: Category[]): void {
    writeStorage(CATEGORIES_KEY, categories);
  },

  getBySlug(slug: string): Category | undefined {
    return this.getAll(true).find((c) => c.slug === slug);
  },

  create(category: Category): Category[] {
    const all = this.getAll(true);
    const updated = [...all, category].sort((a, b) => a.displayOrder - b.displayOrder);
    this.saveAll(updated);
    return updated;
  },

  update(id: string, updates: Partial<Category>): Category[] {
    const all = this.getAll(true);
    const updated = all
      .map((c) => (c.id === id ? { ...c, ...updates } : c))
      .sort((a, b) => a.displayOrder - b.displayOrder);
    this.saveAll(updated);
    return updated;
  },

  delete(id: string): Category[] {
    const all = this.getAll(true);
    const updated = all.filter((c) => c.id !== id);
    this.saveAll(updated);
    return updated;
  },
};

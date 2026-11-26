import type { SiteContent } from '../types';
import { INITIAL_SITE_CONTENT } from '../data/siteContent';
import { readStorage, writeStorage } from './storage';

// =====================================================
// Content Service (CMS Mock Implementation)
// Persists editable storefront content to localStorage.
// Future integration: Supabase `site_content` JSONB / CMS tables
// =====================================================

const CONTENT_KEY = 'anupoonam_site_content_v2';

export const ContentService = {
  load(): SiteContent {
    return readStorage<SiteContent>(CONTENT_KEY, INITIAL_SITE_CONTENT);
  },

  save(content: SiteContent): void {
    writeStorage(CONTENT_KEY, content);
  },

  reset(): SiteContent {
    this.save(INITIAL_SITE_CONTENT);
    return INITIAL_SITE_CONTENT;
  },
};

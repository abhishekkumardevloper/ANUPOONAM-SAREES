import type { SiteContent } from '../types';

export const INITIAL_SITE_CONTENT: SiteContent = {
  announcements: [
    {
      id: 'ann-1',
      text: 'Discover Timeless Indian Elegance — Handloom Heritage Edit',
      link: '/shop',
      isActive: true,
    },
    {
      id: 'ann-2',
      text: 'Complimentary Shipping on Selected Orders (Promotional Preview)',
      link: '/shop',
      isActive: true,
    },
    {
      id: 'ann-3',
      text: 'Explore Our New Collection — Banarasi & Kanjivaram Silks',
      link: '/shop/banarasi-sarees',
      isActive: true,
    },
  ],
  hero: {
    eyebrow: 'ANUPOONAM SAREES · HERITAGE HOUSE',
    heading: 'THE ART OF TIMELESS ELEGANCE',
    subheading: 'Discover Sarees That Celebrate Every Story.',
    cta1Text: 'EXPLORE COLLECTION',
    cta1Link: '/shop',
    cta2Text: 'DISCOVER OUR STORY',
    cta2Link: '/about',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1800&q=85',
  },
  featuredCollectionSlugs: [
    'banarasi-sarees',
    'kanjivaram-collection',
    'wedding-collection',
    'festive-collection',
    'georgette-sarees',
    'designer-sarees',
  ],
  promotionalSection: {
    id: 'promo-1',
    title: 'THE BRIDAL & TROUSSEAU ATELIER',
    subtitle: 'Heirloom weaves curated for sacred vows, sangeet soirées, and timeless family celebrations.',
    ctaText: 'Explore Bridal Collection',
    ctaLink: '/shop/wedding-collection',
    isActive: true,
  },
  brandStoryHeading: 'MORE THAN A SAREE. A LEGACY OF ELEGANCE.',
  brandStoryText:
    'Every saree carries a story of tradition, artistry and timeless beauty. At Anupoonam Sarees, we celebrate the richness of Indian craftsmanship and the elegance of every woman who wears it.',
  brandStorySecondaryText:
    'From the rhythmic clatter of Varanasi handlooms to the luminous temple borders of Kanchipuram, each drape is thoughtfully curated to honour ancestral weaving lineages while embracing modern sophistication.',
  brandStoryImage: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=1200&q=85',
  testimonials: [
    {
      id: 'test-1',
      name: 'Priya Sharma',
      location: 'New Delhi',
      rating: 5,
      review:
        'The Royal Red Banarasi Silk Saree felt extraordinary from the moment I unboxed it. The zari luster and fall are worthy of a true heirloom.',
      product: 'Royal Red Banarasi Silk Saree',
      date: 'November 2026',
      isSample: true,
    },
    {
      id: 'test-2',
      name: 'Meenakshi Sundaram',
      location: 'Chennai',
      rating: 5,
      review:
        'Wore the Heritage Gold Kanjivaram for my sister’s wedding reception. Everyone admired the traditional temple border and fine mulberry silk.',
      product: 'Heritage Gold Kanjivaram Saree',
      date: 'October 2026',
      isSample: true,
    },
    {
      id: 'test-3',
      name: 'Aaradhya Kapoor',
      location: 'Mumbai',
      rating: 5,
      review:
        'So refreshing to find contemporary organza and ivory chikankari sarees finished with such refined restraint. Effortless to drape.',
      product: 'Ivory Embroidered Designer Saree',
      date: 'October 2026',
      isSample: true,
    },
    {
      id: 'test-4',
      name: 'Devika Sen',
      location: 'Kolkata',
      rating: 5,
      review:
        'Impeccable presentation, authentic craftsmanship, and rich colours that photograph beautifully in warm natural light.',
      product: 'Classic Maroon Wedding Saree',
      date: 'September 2026',
      isSample: true,
    },
  ],
  newsletterHeading: 'BE THE FIRST TO DISCOVER',
  newsletterSubheading:
    'Get inspired by timeless collections, new arrivals and exclusive updates.',
  contactSettings: {
    brandName: 'ANUPOONAM SAREES',
    tagline: 'Elegance Woven in Tradition',
    supportEmail: 'concierge@anupoonamsarees.example (Demo Contact)',
    supportPhone: '+91 00000 00000 (Sample Storefront Number)',
    boutiqueAddress: 'Heritage Atelier, Sample Flagship Boulevard, India (Editable Demo Setting)',
    workingHours: 'Monday – Saturday, 10:30 AM – 7:30 PM IST',
  },
};

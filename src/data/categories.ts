import type { Category } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-001',
    name: 'Banarasi Sarees',
    slug: 'banarasi-sarees',
    subtitle: 'Woven Gold of Varanasi',
    description:
      'Handwoven heirloom silk sarees crafted with intricate zari brocade, kadwa motifs, and centuries-old Varanasi artistry.',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=80',
    displayOrder: 1,
    isActive: true,
    isFeatured: true,
  },
  {
    id: 'cat-002',
    name: 'Kanjivaram Collection',
    slug: 'kanjivaram-collection',
    subtitle: 'Heritage of Kanchipuram',
    description:
      'Pure mulberry silk sarees celebrated for lush temple borders, korvai contrast weaves, and luminous gold zari.',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900&q=80',
    displayOrder: 2,
    isActive: true,
    isFeatured: true,
  },
  {
    id: 'cat-003',
    name: 'Wedding Collection',
    slug: 'wedding-collection',
    subtitle: 'Bridal & Trousseau Couture',
    description:
      'Regal bridal drapes featuring zardozi, resham, and heritage zari meant to mark life’s grandest vows.',
    image: 'https://images.pexels.com/photos/36120203/pexels-photo-36120203/free-photo-of-traditional-bride-in-red-and-gold-saree-outdoors.jpeg?auto=compress&cs=tinysrgb&w=900',
    displayOrder: 3,
    isActive: true,
    isFeatured: true,
  },
  {
    id: 'cat-004',
    name: 'Festive Collection',
    slug: 'festive-collection',
    subtitle: 'Radiant Festive Weaves',
    description:
      'Luminous tissue silks, Chanderi weaves, and zari-bordered drapes crafted for auspicious gatherings and celebrations.',
    image: 'https://images.pexels.com/photos/27575174/pexels-photo-27575174/free-photo-of-saree-traditional-wear.jpeg?auto=compress&cs=tinysrgb&w=900',
    displayOrder: 4,
    isActive: true,
    isFeatured: true,
  },
  {
    id: 'cat-005',
    name: 'Georgette Sarees',
    slug: 'georgette-sarees',
    subtitle: 'Fluid Grace & Modern Poise',
    description:
      'Featherlight pure georgette drapes with delicate tonal borders, cutdana accents, and effortless evening silhouettes.',
    image: 'https://plus.unsplash.com/premium_photo-1664303775888-6bc50a8d13a6?auto=format&fit=crop&w=900&q=80',
    displayOrder: 5,
    isActive: true,
    isFeatured: true,
  },
  {
    id: 'cat-006',
    name: 'Designer Sarees',
    slug: 'designer-sarees',
    subtitle: 'Contemporary Heritage Editions',
    description:
      'Modern Indian couture in sheer organza, hand-embroidered raw silk, and artisanal prints for timeless elegance.',
    image: 'https://images.pexels.com/photos/33368821/pexels-photo-33368821/free-photo-of-elegant-woman-in-yellow-sari-in-tranquil-garden.jpeg?auto=compress&cs=tinysrgb&w=900',
    displayOrder: 6,
    isActive: true,
    isFeatured: true,
  },
  {
    id: 'cat-007',
    name: 'Silk Sarees',
    slug: 'silk-sarees',
    subtitle: 'Pure Mulberry & Mysore Silks',
    description:
      'A curated treasury of pure Indian silks including Mysore crepe, Paithani, Tussar, and handloom silk classics.',
    image: 'https://plus.unsplash.com/premium_photo-1669977749819-d8737b4408f7?auto=format&fit=crop&w=900&q=80',
    displayOrder: 7,
    isActive: true,
    isFeatured: false,
  },
];

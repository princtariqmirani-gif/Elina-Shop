
import type { Product, Category } from './types';

export const HERO_SLIDES = [
  {
    id: 1,
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop',
    title: 'Discover The Latest Gadgets',
    subtitle: 'High-quality accessories for your lifestyle.',
    ctaText: 'Shop Now',
  },
  {
    id: 2,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop',
    title: 'Immersive Sound Experience',
    subtitle: 'Explore our new collection of headphones.',
    ctaText: 'Explore Headphones',
  },
  {
    id: 3,
    imageUrl: 'https://images.unsplash.com/photo-1552056124-b5ab53b3c338?q=80&w=2070&auto=format&fit=crop',
    title: 'Limited Time Offers',
    subtitle: 'Get up to 30% off on select items this week.',
    ctaText: 'View Deals',
  },
];

export const CATEGORIES: Category[] = [
  {
    id: 1,
    name: 'Mobile Accessories',
    imageUrl: 'https://picsum.photos/seed/mobileacc/300/300'
  },
  {
    id: 2,
    name: 'Headphones',
    imageUrl: 'https://picsum.photos/seed/headphones/300/300'
  },
  {
    id: 3,
    name: 'Beauty & Skincare',
    imageUrl: 'https://picsum.photos/seed/skincare/300/300'
  },
  {
    id: 4,
    name: 'Kitchen Essentials',
    imageUrl: 'https://picsum.photos/seed/kitchen/300/300'
  },
  {
    id: 5,
    name: 'Chargers & Adapters',
    imageUrl: 'https://picsum.photos/seed/chargers/300/300'
  },
    {
    id: 6,
    name: 'Cables',
    imageUrl: 'https://picsum.photos/seed/cables/300/300'
  },
]

export const PRODUCTS_DATA: Product[] = [
  {
    id: 1,
    name: 'Wireless Power Bank 10000mAh',
    price: 189.00,
    imageUrl: 'https://picsum.photos/seed/powerbank/600/600',
    description: 'Charge your devices on the go with this sleek and powerful wireless power bank.',
    category: 'Mobile Accessories',
    rating: 4.8,
    reviewCount: 254,
  },
  {
    id: 2,
    name: 'Noise-Cancelling Over-Ear Headphones',
    price: 699.00,
    imageUrl: 'https://picsum.photos/seed/headphonepro/600/600',
    description: 'Immerse yourself in music with these premium noise-cancelling headphones.',
    category: 'Headphones',
    rating: 4.9,
    reviewCount: 430,
  },
  {
    id: 3,
    name: 'Vitamin C Radiance Serum',
    price: 125.50,
    imageUrl: 'https://picsum.photos/seed/serum/600/600',
    description: 'Brighten and rejuvenate your skin with this powerful Vitamin C serum.',
    category: 'Beauty & Skincare',
    rating: 4.7,
    reviewCount: 188,
  },
  {
    id: 4,
    name: 'Smart Electric Kettle',
    price: 249.99,
    imageUrl: 'https://picsum.photos/seed/kettle/600/600',
    description: 'Boil water to the perfect temperature with this smart electric kettle, controlled via your phone.',
    category: 'Kitchen Essentials',
    rating: 4.6,
    reviewCount: 98,
  },
  {
    id: 5,
    name: 'GaN 65W Fast Charger',
    price: 159.00,
    imageUrl: 'https://picsum.photos/seed/gancharger/600/600',
    description: 'Super-fast charging for your laptop, phone, and tablet with this compact GaN charger.',
    category: 'Chargers & Adapters',
    rating: 4.9,
    reviewCount: 312,
  },
  {
    id: 6,
    name: 'Braided USB-C to Lightning Cable',
    price: 79.00,
    imageUrl: 'https://picsum.photos/seed/usbcable/600/600',
    description: 'A durable and stylish braided cable for fast charging and data transfer.',
    category: 'Cables',
    rating: 4.8,
    reviewCount: 540,
  },
  {
    id: 7,
    name: 'Hydrating Hyaluronic Acid Moisturizer',
    price: 155.00,
    imageUrl: 'https://picsum.photos/seed/moisturizer/600/600',
    description: 'Lock in moisture for a plump, youthful glow with this lightweight daily moisturizer.',
    category: 'Beauty & Skincare',
    rating: 4.8,
    reviewCount: 231,
  },
  {
    id: 8,
    name: 'Air Fryer 5.5L',
    price: 450.00,
    imageUrl: 'https://picsum.photos/seed/airfryer/600/600',
    description: 'Enjoy healthier meals with this large-capacity air fryer, perfect for the whole family.',
    category: 'Kitchen Essentials',
    rating: 4.7,
    reviewCount: 199,
  },
];

import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'm1',
    name: 'Royal Midnight Velvet Blazer',
    category: 'Men',
    subCategory: 'Blazers',
    price: 450,
    description: 'Exquisitely tailored velvet blazer featuring a peak lapel and silk lining. Perfect for gala events and premium evening wear.',
    images: ['https://picsum.photos/id/101/800/1000', 'https://picsum.photos/id/102/800/1000'],
    sizes: ['S', 'M', 'L', 'XL'],
    isFeatured: true,
    isNewArrival: true
  },
  {
    id: 'w1',
    name: 'Golden Silk Ethnic Ensembles',
    category: 'Women',
    subCategory: 'Ethnic Wear',
    price: 580,
    description: 'Hand-woven pure silk ensemble with intricate gold thread embroidery. A masterpiece of traditional craftsmanship.',
    images: ['https://picsum.photos/id/103/800/1000', 'https://picsum.photos/id/104/800/1000'],
    sizes: ['XS', 'S', 'M', 'L'],
    isFeatured: true
  },
  {
    id: 'a1',
    name: 'Heritage Chronograph Watch',
    category: 'Accessories',
    subCategory: 'Watches',
    price: 1200,
    description: 'Precision-engineered automatic chronograph with a genuine leather strap and sapphire crystal face.',
    images: ['https://picsum.photos/id/106/800/1000'],
    sizes: ['One Size'],
    isNewArrival: true
  },
  {
    id: 'm2',
    name: 'Executive Tailored Suit',
    category: 'Men',
    subCategory: 'Suits',
    price: 850,
    description: 'Full three-piece suit crafted from Italian wool. Sleek charcoal finish for the modern professional.',
    images: ['https://picsum.photos/id/107/800/1000'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    isFeatured: true
  },
  {
    id: 'w2',
    name: 'Satin Evening Gown',
    category: 'Women',
    subCategory: 'Premium Dresses',
    price: 720,
    description: 'Flowing floor-length satin gown with a cinched waist and elegant drape. Available in Champagne Gold.',
    images: ['https://picsum.photos/id/108/800/1000'],
    sizes: ['S', 'M', 'L'],
    isNewArrival: true
  },
  {
    id: 'a2',
    name: 'Pure Leather Tote',
    category: 'Accessories',
    subCategory: 'Handbags',
    price: 350,
    description: 'Spacious everyday tote made from top-grain calfskin leather with gold-tone hardware.',
    images: ['https://picsum.photos/id/109/800/1000'],
    sizes: ['One Size']
  }
];

export const CATEGORIES = ['Men', 'Women', 'Accessories'];
export const SUB_CATEGORIES = {
  Men: ['Suits', 'Blazers', 'Shirts', 'Panjabi'],
  Women: ['Premium Dresses', 'Ethnic Wear', 'Formal Outfits'],
  Accessories: ['Watches', 'Wallets', 'Handbags', 'Belts', 'Footwear']
};


export type Category = 'Men' | 'Women' | 'Accessories';

export type SubCategory = 
  | 'Suits' | 'Blazers' | 'Shirts' | 'Panjabi' 
  | 'Premium Dresses' | 'Ethnic Wear' | 'Formal Outfits'
  | 'Watches' | 'Wallets' | 'Handbags' | 'Belts' | 'Footwear';

export interface Product {
  id: string;
  name: string;
  category: Category;
  subCategory: SubCategory;
  price: number;
  description: string;
  images: string[];
  sizes: string[];
  isNewArrival?: boolean;
  isFeatured?: boolean;
}

export interface CartItem extends Product {
  selectedSize: string;
  quantity: number;
}

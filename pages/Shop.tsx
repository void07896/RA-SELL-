
import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { Product } from '../types';
import { CATEGORIES, SUB_CATEGORIES } from '../constants';

interface ShopProps {
  products: Product[];
}

const Shop: React.FC<ShopProps> = ({ products }) => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('cat');
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<number>(2000);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (selectedSubCategory && p.subCategory !== selectedSubCategory) return false;
      if (p.price > priceRange) return false;
      return true;
    });
  }, [products, selectedCategory, selectedSubCategory, priceRange]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-serif mb-4">The Collection</h1>
          <p className="text-gray-500 uppercase text-xs tracking-[0.2em]">Showing {filteredProducts.length} unique pieces</p>
        </div>
        <div className="flex items-center space-x-4 w-full md:w-auto overflow-x-auto pb-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat === selectedCategory ? null : cat);
                setSelectedSubCategory(null);
              }}
              className={`px-6 py-2 border rounded-full text-xs uppercase tracking-widest transition-all ${
                selectedCategory === cat 
                  ? 'bg-charcoal text-white border-charcoal' 
                  : 'bg-transparent text-charcoal border-gray-200 hover:border-charcoal'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-10">
          <div>
            <h4 className="uppercase text-xs font-bold tracking-widest mb-6 flex items-center">
              <SlidersHorizontal size={14} className="mr-2" />
              Refine Search
            </h4>
            
            {/* Subcategories Filter */}
            {selectedCategory && (
              <div className="mb-8">
                <p className="text-sm font-serif mb-4">Category</p>
                <div className="space-y-2">
                  {(SUB_CATEGORIES as any)[selectedCategory].map((sub: string) => (
                    <label key={sub} className="flex items-center space-x-3 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="subcat" 
                        checked={selectedSubCategory === sub}
                        onChange={() => setSelectedSubCategory(sub)}
                        className="w-4 h-4 accent-gold"
                      />
                      <span className={`text-sm tracking-wide ${selectedSubCategory === sub ? 'text-charcoal font-medium' : 'text-gray-500 group-hover:text-charcoal'}`}>{sub}</span>
                    </label>
                  ))}
                  <button 
                    onClick={() => setSelectedSubCategory(null)}
                    className="text-[10px] uppercase text-gold font-bold mt-2 hover:underline"
                  >
                    Clear Filter
                  </button>
                </div>
              </div>
            )}

            {/* Price Filter */}
            <div className="mb-8">
              <p className="text-sm font-serif mb-4">Price Range (up to ${priceRange})</p>
              <input 
                type="range" 
                min="0" 
                max="2000" 
                step="100"
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full accent-gold h-1 bg-gray-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-2 uppercase">
                <span>$0</span>
                <span>$2,000+</span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-charcoal text-white rounded-lg">
            <h5 className="font-serif text-lg mb-2">Bespoke Service</h5>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">Book a private fitting with our master tailors for a truly customized experience.</p>
            <button className="text-[10px] uppercase tracking-widest text-gold font-bold hover:text-white transition-colors">Book Now</button>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-grow">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map(product => (
                <ProductGridItem key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center border-2 border-dashed border-gray-100 rounded-3xl">
              <p className="text-gray-400 font-serif text-xl">No pieces matching your selection.</p>
              <button 
                onClick={() => { setSelectedCategory(null); setSelectedSubCategory(null); setPriceRange(2000); }}
                className="mt-4 text-gold uppercase text-xs tracking-widest font-bold"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ProductGridItem: React.FC<{ product: Product }> = ({ product }) => (
  <Link to={`/product/${product.id}`} className="group block space-y-4">
    <div className="relative aspect-[4/5] overflow-hidden bg-gray-50 border border-gray-100">
      <img 
        src={product.images[0]} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
        <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold text-charcoal">Quick View</span>
        <button className="bg-charcoal text-white p-2 rounded-full hover:bg-gold transition-colors">
          <ChevronDown size={14} />
        </button>
      </div>
    </div>
    <div className="space-y-1">
      <h3 className="text-lg font-serif group-hover:text-gold transition-colors">{product.name}</h3>
      <p className="text-sm text-gray-500">{product.subCategory}</p>
      <p className="text-charcoal font-medium pt-1">${product.price.toLocaleString()}</p>
    </div>
  </Link>
);

export default Shop;

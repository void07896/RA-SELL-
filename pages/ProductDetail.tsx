
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Plus, 
  Minus, 
  ShoppingBag, 
  Heart, 
  Share2, 
  CheckCircle2, 
  Info,
  Ruler
} from 'lucide-react';
import { Product } from '../types';

interface ProductDetailProps {
  products: Product[];
  addToCart: (product: Product, size: string) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ products, addToCart }) => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-serif">Product Not Found</h2>
        <Link to="/shop" className="text-gold mt-4 inline-block underline">Return to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addToCart(product, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-gray-400 mb-8">
        <Link to="/" className="hover:text-charcoal">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-charcoal">Collections</Link>
        <span>/</span>
        <span className="text-charcoal">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-[4/5] overflow-hidden bg-gray-50 border border-gray-100 rounded-lg">
            <img 
              src={product.images[activeImage]} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`aspect-square rounded-md overflow-hidden border-2 transition-all ${idx === activeImage ? 'border-gold' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={img} alt={`${product.name} thumbnail ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-10">
          <div className="space-y-4">
            <span className="text-gold uppercase text-xs tracking-widest font-bold">{product.subCategory}</span>
            <h1 className="text-4xl md:text-5xl font-serif leading-tight">{product.name}</h1>
            <p className="text-2xl text-charcoal font-medium">${product.price.toLocaleString()}</p>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium uppercase tracking-widest">Select Size</span>
              <button className="flex items-center text-[10px] text-gray-500 uppercase tracking-widest font-bold hover:text-gold transition-colors">
                <Ruler size={14} className="mr-2" />
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-14 h-14 flex items-center justify-center rounded-full border text-sm transition-all ${
                    selectedSize === size 
                      ? 'bg-charcoal text-white border-charcoal' 
                      : 'border-gray-200 hover:border-charcoal'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className={`flex-grow py-5 uppercase text-xs tracking-[0.2em] font-bold flex items-center justify-center space-x-4 transition-all ${
                !selectedSize 
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed' 
                  : isAdded 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gold text-white hover:bg-charcoal'
              }`}
            >
              {isAdded ? (
                <>
                  <CheckCircle2 size={18} />
                  <span>Added to Cart</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={18} />
                  <span>{selectedSize ? 'Add to Boutique Bag' : 'Select a Size'}</span>
                </>
              )}
            </button>
            <button className="w-full sm:w-16 h-16 border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <Heart size={20} className="text-gray-400 hover:text-red-500 transition-colors" />
            </button>
          </div>

          <div className="border-t border-gray-100 pt-10 space-y-6">
            <div>
              <h4 className="font-serif text-lg mb-4 flex items-center">
                <Info size={18} className="mr-2 text-gold" />
                Product Details
              </h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                {product.description}
              </p>
            </div>
            <ul className="grid grid-cols-2 gap-y-4 text-xs uppercase tracking-widest text-gray-500">
              <li className="flex items-center"><span className="w-2 h-2 bg-gold rounded-full mr-3"></span> Premium Fabric</li>
              <li className="flex items-center"><span className="w-2 h-2 bg-gold rounded-full mr-3"></span> Handcrafted</li>
              <li className="flex items-center"><span className="w-2 h-2 bg-gold rounded-full mr-3"></span> Limited Edition</li>
              <li className="flex items-center"><span className="w-2 h-2 bg-gold rounded-full mr-3"></span> Sustainable</li>
            </ul>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-gray-100">
            <div className="flex items-center space-x-4">
              <span className="text-[10px] uppercase text-gray-400 tracking-widest font-bold">Share</span>
              <button className="text-gray-400 hover:text-charcoal"><Share2 size={16} /></button>
            </div>
            <div className="text-[10px] uppercase text-gray-400 tracking-widest font-bold flex items-center">
              SKU: RAS-{product.id.toUpperCase()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

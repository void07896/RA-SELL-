
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { Product } from '../types';

interface HomeProps {
  products: Product[];
}

const Home: React.FC<HomeProps> = ({ products }) => {
  const featured = products.filter(p => p.isFeatured).slice(0, 3);
  const arrivals = products.filter(p => p.isNewArrival).slice(0, 4);

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/id/445/1920/1080" 
            alt="Luxury Fashion Hero" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center text-center p-4">
          <div className="max-w-4xl space-y-6 animate-in fade-in zoom-in duration-1000">
            <span className="text-gold uppercase tracking-[0.4em] text-sm font-bold block">Exclusive Collections 2024</span>
            <h1 className="text-5xl md:text-8xl text-white font-serif leading-tight">
              Timeless Elegance. <br /> Unparalleled Luxury.
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Experience the pinnacle of fashion craftsmanship. From bespoke suits to heritage dresses, RA SELL defines the modern standard of high-end style.
            </p>
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/shop" 
                className="bg-gold text-white px-10 py-4 uppercase text-xs tracking-[0.2em] font-bold hover:bg-white hover:text-charcoal transition-all duration-300"
              >
                Explore Men's
              </Link>
              <Link 
                to="/shop" 
                className="border-2 border-white text-white px-10 py-4 uppercase text-xs tracking-[0.2em] font-bold hover:bg-white hover:text-charcoal transition-all duration-300"
              >
                Explore Women's
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <CategoryCard 
            title="The Gentlemen's Club" 
            category="Men" 
            image="https://picsum.photos/id/64/800/1000" 
            desc="Suits, Blazers & Panjabis"
          />
          <CategoryCard 
            title="Grace & Poise" 
            category="Women" 
            image="https://picsum.photos/id/353/800/1000" 
            desc="Dresses & Ethnic Couture"
          />
          <CategoryCard 
            title="The Finishing Touch" 
            category="Accessories" 
            image="https://picsum.photos/id/526/800/1000" 
            desc="Timepieces, Leather & More"
          />
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-gold text-xs uppercase tracking-widest font-bold">Curated Picks</span>
              <h2 className="text-4xl font-serif mt-2">Featured Showroom</h2>
            </div>
            <Link to="/shop" className="text-charcoal hover:text-gold transition-colors flex items-center space-x-2 text-sm uppercase tracking-widest font-bold">
              <span>View All</span>
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* High-Converting Banner */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-charcoal p-12 md:p-24 relative overflow-hidden text-center text-white">
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-5xl font-serif">A Legacy of Craftsmanship</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Every stitch at RA SELL tells a story of tradition blended with modern sophistication. We don't just sell clothes; we provide a canvas for your persona.
            </p>
            <Link to="/about" className="inline-block border-b-2 border-gold pb-2 text-gold uppercase text-xs tracking-widest font-bold hover:text-white hover:border-white transition-colors">
              Our Boutique Story
            </Link>
          </div>
          <div className="absolute top-0 right-0 p-8 text-white/5 opacity-50">
            <Star size={200} />
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 pb-24">
        <div className="text-center mb-16">
          <span className="text-gold text-xs uppercase tracking-widest font-bold">Just In</span>
          <h2 className="text-4xl font-serif mt-2">The New Arrivals</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {arrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

const CategoryCard: React.FC<{ title: string; category: string; image: string; desc: string }> = ({ title, category, image, desc }) => (
  <Link to={`/shop?cat=${category}`} className="group relative aspect-[3/4] overflow-hidden bg-gray-200">
    <img 
      src={image} 
      alt={title} 
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[50%] group-hover:grayscale-0"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-60"></div>
    <div className="absolute bottom-0 left-0 p-8 w-full text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
      <h3 className="text-2xl font-serif mb-2">{title}</h3>
      <p className="text-sm text-gray-300 font-light mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">{desc}</p>
      <div className="flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-bold text-gold">
        <span>Shop Now</span>
        <ArrowRight size={14} />
      </div>
    </div>
  </Link>
);

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <Link to={`/product/${product.id}`} className="group space-y-4">
    <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
      <img 
        src={product.images[0]} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {product.isNewArrival && (
        <span className="absolute top-4 left-4 bg-charcoal text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1">New</span>
      )}
      <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <span className="bg-white text-charcoal text-[10px] uppercase font-bold tracking-widest px-6 py-3 shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform">Quick View</span>
      </div>
    </div>
    <div className="text-center">
      <p className="text-[10px] text-gray-400 uppercase tracking-widest">{product.category} / {product.subCategory}</p>
      <h3 className="text-lg font-serif mt-1 group-hover:text-gold transition-colors">{product.name}</h3>
      <p className="text-gold font-medium mt-1">${product.price.toLocaleString()}</p>
    </div>
  </Link>
);

export default Home;

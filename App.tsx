
import React, { useState, useMemo, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  Twitter, 
  ChevronRight,
  ArrowRight,
  User,
  Heart
} from 'lucide-react';
import { Product, CartItem } from './types';
import { PRODUCTS } from './constants';

// --- Pages ---
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import About from './pages/About';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const addToCart = (product: Product, size: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.selectedSize === size) 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, selectedSize: size, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string, size: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedSize === size)));
  };

  const updateQuantity = (id: string, size: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id && item.selectedSize === size) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header 
          cartCount={cartCount} 
          isMenuOpen={isMenuOpen} 
          setIsMenuOpen={setIsMenuOpen} 
          setIsSearchOpen={setIsSearchOpen}
        />
        
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home products={PRODUCTS} />} />
            <Route path="/shop" element={<Shop products={PRODUCTS} />} />
            <Route path="/product/:id" element={<ProductDetail products={PRODUCTS} addToCart={addToCart} />} />
            <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <Footer />

        {/* Search Overlay */}
        {isSearchOpen && (
          <div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4">
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-8 right-8 text-white hover:text-gold transition-colors"
            >
              <X size={32} />
            </button>
            <div className="w-full max-w-2xl">
              <input 
                autoFocus
                type="text" 
                placeholder="Search RA SELL Collections..." 
                className="w-full bg-transparent border-b-2 border-gold py-4 text-3xl font-serif text-white outline-none placeholder:text-gray-600"
              />
              <p className="text-gray-400 mt-4 text-sm">Press ESC to close</p>
            </div>
          </div>
        )}
      </div>
    </Router>
  );
};

// --- Sub-components ---

const Header: React.FC<{ 
  cartCount: number; 
  isMenuOpen: boolean; 
  setIsMenuOpen: (o: boolean) => void;
  setIsSearchOpen: (o: boolean) => void;
}> = ({ cartCount, isMenuOpen, setIsMenuOpen, setIsSearchOpen }) => {
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location, setIsMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Left: Menu Mobile Toggle */}
        <button onClick={() => setIsMenuOpen(true)} className="lg:hidden p-2 text-charcoal">
          <Menu size={24} />
        </button>

        {/* Left: Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium tracking-widest uppercase">
          <Link to="/shop" className="hover:text-gold transition-colors">Shop All</Link>
          <Link to="/shop?cat=Men" className="hover:text-gold transition-colors">Men</Link>
          <Link to="/shop?cat=Women" className="hover:text-gold transition-colors">Women</Link>
        </nav>

        {/* Center: Logo */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2 text-3xl font-serif font-bold tracking-tighter text-charcoal flex flex-col items-center">
          <span className="leading-none">RA SELL</span>
          <span className="text-[10px] uppercase font-sans font-light tracking-[0.3em] mt-1">Showroom</span>
        </Link>

        {/* Right: Actions */}
        <div className="flex items-center space-x-2 md:space-x-5">
          <button onClick={() => setIsSearchOpen(true)} className="p-2 text-charcoal hover:text-gold transition-colors">
            <Search size={20} />
          </button>
          <Link to="/cart" className="p-2 text-charcoal hover:text-gold transition-colors relative">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>
          <Link to="/about" className="hidden md:block p-2 text-charcoal hover:text-gold transition-colors">
            <User size={20} />
          </Link>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-[60] lg:hidden">
          <div className="w-80 h-full bg-white shadow-2xl p-8 flex flex-col animate-in slide-in-from-left duration-300">
            <div className="flex justify-between items-center mb-12">
              <span className="font-serif text-2xl font-bold">RA SELL</span>
              <button onClick={() => setIsMenuOpen(false)}><X size={24} /></button>
            </div>
            <nav className="flex flex-col space-y-6 text-xl font-medium">
              <Link to="/">Home</Link>
              <Link to="/shop">Collections</Link>
              <Link to="/shop?cat=Men">Men's Fashion</Link>
              <Link to="/shop?cat=Women">Women's Fashion</Link>
              <Link to="/shop?cat=Accessories">Accessories</Link>
              <Link to="/about">Our Story</Link>
            </nav>
            <div className="mt-auto pt-8 border-t border-gray-100">
              <p className="text-sm text-gray-500 mb-4">Connect with us</p>
              <div className="flex space-x-4">
                <Instagram size={20} />
                <Facebook size={20} />
                <Twitter size={20} />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-charcoal text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
      <div>
        <h3 className="text-2xl font-serif font-bold mb-6 text-gold">RA SELL</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          The pinnacle of luxury showroom experiences. Crafting timeless elegance for the modern individual through superior craftsmanship and premium fabrics.
        </p>
      </div>
      <div>
        <h4 className="uppercase text-xs font-bold tracking-[0.2em] mb-6 text-white">Collections</h4>
        <ul className="space-y-4 text-sm text-gray-400">
          <li><Link to="/shop?cat=Men" className="hover:text-gold transition-colors">Men's Haute Couture</Link></li>
          <li><Link to="/shop?cat=Women" className="hover:text-gold transition-colors">Women's Premium Wear</Link></li>
          <li><Link to="/shop?cat=Accessories" className="hover:text-gold transition-colors">Signature Accessories</Link></li>
          <li><Link to="/shop" className="hover:text-gold transition-colors">New Arrivals</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="uppercase text-xs font-bold tracking-[0.2em] mb-6 text-white">Service</h4>
        <ul className="space-y-4 text-sm text-gray-400">
          <li><Link to="/about" className="hover:text-gold transition-colors">Our Story</Link></li>
          <li><Link to="/contact" className="hover:text-gold transition-colors">Contact Boutique</Link></li>
          <li><Link to="/shipping" className="hover:text-gold transition-colors">Shipping & Returns</Link></li>
          <li><Link to="/faq" className="hover:text-gold transition-colors">Private Appointment</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="uppercase text-xs font-bold tracking-[0.2em] mb-6 text-white">Newsletter</h4>
        <p className="text-gray-400 text-sm mb-4">Join the inner circle for exclusive previews.</p>
        <div className="flex">
          <input 
            type="email" 
            placeholder="Your Email" 
            className="bg-white/5 border border-white/10 px-4 py-2 flex-grow focus:outline-none focus:border-gold"
          />
          <button className="bg-gold px-4 py-2 hover:bg-gold/80 transition-colors">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 uppercase tracking-widest">
      <p>&copy; 2024 RA SELL. All Rights Reserved.</p>
      <div className="flex space-x-8 mt-4 md:mt-0">
        <span>Terms of Use</span>
        <span>Privacy Policy</span>
        <span>Accessibility</span>
      </div>
    </div>
  </footer>
);

export default App;

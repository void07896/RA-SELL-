
import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  cart: CartItem[];
  removeFromCart: (id: string, size: string) => void;
  updateQuantity: (id: string, size: string, delta: number) => void;
}

const Cart: React.FC<CartProps> = ({ cart, removeFromCart, updateQuantity }) => {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 1000 ? 0 : 50;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-8">
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center text-gray-200">
            <ShoppingBag size={48} />
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-4xl font-serif">Your Bag is Empty</h2>
          <p className="text-gray-500 uppercase text-xs tracking-widest">Start adding luxury pieces to your collection.</p>
        </div>
        <Link 
          to="/shop" 
          className="inline-block bg-charcoal text-white px-10 py-4 uppercase text-xs tracking-widest font-bold hover:bg-gold transition-colors"
        >
          Browse Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-serif mb-12">Shopping Bag</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item, idx) => (
            <div key={`${item.id}-${item.selectedSize}`} className="flex flex-col sm:flex-row gap-6 pb-8 border-b border-gray-100 last:border-0">
              <div className="w-full sm:w-32 aspect-[4/5] bg-gray-50 overflow-hidden rounded">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow flex flex-col justify-between py-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-serif mb-1">{item.name}</h3>
                    <p className="text-xs uppercase tracking-widest text-gray-500">
                      Size: {item.selectedSize} | {item.subCategory}
                    </p>
                  </div>
                  <p className="text-lg font-medium text-charcoal">${item.price.toLocaleString()}</p>
                </div>
                
                <div className="flex justify-between items-center mt-6">
                  <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                    <button 
                      onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                      className="p-2 hover:bg-gray-50 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-4 text-sm font-medium">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                      className="p-2 hover:bg-gray-50 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id, item.selectedSize)}
                    className="text-xs uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors flex items-center"
                  >
                    <Trash2 size={14} className="mr-2" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
            <div className="flex items-center p-6 bg-gray-50 rounded-xl space-x-4">
              <Truck size={24} className="text-gold" />
              <div>
                <h5 className="text-xs font-bold uppercase tracking-widest">Free Shipping</h5>
                <p className="text-xs text-gray-500">On all orders over $1,000</p>
              </div>
            </div>
            <div className="flex items-center p-6 bg-gray-50 rounded-xl space-x-4">
              <ShieldCheck size={24} className="text-gold" />
              <div>
                <h5 className="text-xs font-bold uppercase tracking-widest">Secure Checkout</h5>
                <p className="text-xs text-gray-500">256-bit encrypted payments</p>
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <aside className="space-y-8">
          <div className="bg-charcoal text-white p-8 rounded-2xl shadow-2xl space-y-8">
            <h3 className="text-2xl font-serif">Order Summary</h3>
            <div className="space-y-4 text-sm tracking-wide">
              <div className="flex justify-between">
                <span className="text-gray-400">Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Shipping</span>
                <span>{shipping === 0 ? 'Complimentary' : `$${shipping}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Estimated Tax</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between text-lg font-serif">
                <span className="text-gold">Total</span>
                <span className="text-gold">${total.toLocaleString()}</span>
              </div>
            </div>
            <button className="w-full bg-gold hover:bg-white hover:text-charcoal transition-all text-white py-4 uppercase text-xs tracking-[0.2em] font-bold flex items-center justify-center group">
              <span>Checkout Now</span>
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-[10px] text-gray-500 text-center uppercase tracking-[0.2em]">
              Includes complimentary premium packaging
            </p>
          </div>

          <div className="border border-gray-100 p-6 rounded-2xl space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest">Promo Code</h4>
            <div className="flex">
              <input 
                type="text" 
                placeholder="Enter code" 
                className="bg-transparent border-b border-gray-200 flex-grow py-2 text-sm focus:outline-none focus:border-gold"
              />
              <button className="text-xs uppercase font-bold text-gold ml-4">Apply</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
